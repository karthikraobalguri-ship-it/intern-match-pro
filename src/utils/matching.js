const EDUCATION_RANK = {
  'High school': 1,
  Diploma: 2,
  "Bachelor's": 3,
  "Master's": 4,
  PhD: 5,
};

function normalize(value) {
  return String(value || '')
    .trim()
    .toLowerCase();
}

function parseList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Computes a deterministic, explainable match score (0–100) using the four
 * weighted factors defined in InternMatch:
 *  - Skills:    50%
 *  - Education: 20%
 *  - Interests: 20%
 *  - Location:  10%
 * Experience, projects, and certifications never change the weights;
 * they act purely as a tie-breaker between equally scored internships.
 */
export function computeMatch(profile, internship) {
  if (!profile) return null;

  const userSkills = [
    ...parseList(profile.technical_skills),
    ...parseList(profile.soft_skills),
  ];
  const userSkillsNorm = new Set(userSkills.map(normalize));

  const requiredSkills = internship.required_skills || [];
  const matchedSkills = [];
  const missingSkills = [];

  for (const skill of requiredSkills) {
    const key = normalize(skill);
    const hasMatch =
      userSkillsNorm.has(key) ||
      Array.from(userSkillsNorm).some(
        (u) => u && (u.includes(key) || key.includes(u))
      );
    if (hasMatch) matchedSkills.push(skill);
    else missingSkills.push(skill);
  }

  const skillRatio =
    requiredSkills.length > 0 ? matchedSkills.length / requiredSkills.length : 1;
  const skillsScore = Math.round(skillRatio * 50);

  // Education (20 points): 12 pts for level, 8 pts for field of study alignment
  const userRank = EDUCATION_RANK[profile.education_level] || 0;
  const isAnyLevel = normalize(internship.preferred_education) === 'any level';
  const reqRank = isAnyLevel ? 0 : EDUCATION_RANK[internship.preferred_education] || 0;
  let eduPoints = 0;
  let educationReason = '';

  if (isAnyLevel) {
    eduPoints += 12;
    educationReason = 'Open to any qualification level';
  } else if (userRank === 0) {
    educationReason = 'Add your qualification to score education alignment.';
  } else if (reqRank === 0 || userRank >= reqRank) {
    eduPoints += 12;
    educationReason = `Meets ${internship.preferred_education || 'preferred'} education level`;
  } else {
    eduPoints += Math.max(4, Math.round((userRank / reqRank) * 10));
    educationReason = `Below preferred ${internship.preferred_education} level`;
  }

  const courseNorm = normalize(profile.course);
  const isAnyField = normalize(internship.preferred_field) === 'any field';
  const preferredFields = isAnyField
    ? []
    : parseList(internship.preferred_field).map(normalize);
  const fieldMatch =
    !isAnyField &&
    courseNorm &&
    preferredFields.some(
      (field) =>
        field.includes(courseNorm) ||
        courseNorm.includes(field) ||
        field
          .split(/[\s,]+/)
          .filter((w) => w.length > 3 && w !== 'or')
          .some((word) => courseNorm.includes(word))
    );

  if (isAnyField) {
    eduPoints += 8;
    educationReason += ' and open to any field of study.';
  } else if (fieldMatch) {
    eduPoints += 8;
    educationReason += ` and aligns with ${internship.preferred_field}.`;
  } else if (courseNorm && preferredFields.length > 0) {
    eduPoints += 2;
    educationReason += `; preferred field is ${internship.preferred_field}.`;
  } else if (preferredFields.length === 0) {
    eduPoints += 8;
  }
  const educationScore = Math.min(20, eduPoints);

  // Interests (20 points): preferred domain + areas of interest
  const preferredDomainNorm = normalize(profile.preferred_domain);
  const internshipDomainNorm = normalize(internship.domain);
  const interestsNorm = parseList(profile.interests).map(normalize);

  let interestsScore = 0;
  let interestsReason = '';

  const domainExact =
    preferredDomainNorm && preferredDomainNorm === internshipDomainNorm;
  const interestHit = interestsNorm.some(
    (item) =>
      item === internshipDomainNorm ||
      internshipDomainNorm.includes(item) ||
      item.includes(internshipDomainNorm)
  );

  if (domainExact && interestHit) {
    interestsScore = 20;
    interestsReason = `Matches both your preferred domain and interests (${internship.domain}).`;
  } else if (domainExact) {
    interestsScore = 17;
    interestsReason = `Matches your preferred domain (${internship.domain}).`;
  } else if (interestHit) {
    interestsScore = 14;
    interestsReason = `Matches one of your listed interests (${internship.domain}).`;
  } else if (!preferredDomainNorm && interestsNorm.length === 0) {
    interestsReason = 'Add your preferred domain or interests to score this factor.';
  } else {
    interestsScore = 4;
    interestsReason = `Different from your preferred domain (${profile.preferred_domain || 'unset'}).`;
  }

  // Location (10 points)
  const prefLocations = parseList(profile.preferred_location).map(normalize);
  const internshipLocationNorm = normalize(internship.location);
  const isRemote =
    internshipLocationNorm === 'remote' || normalize(internship.type) === 'remote';
  const wantsAnywhere = prefLocations.some((l) =>
    ['anywhere', 'any', 'all'].includes(l)
  );
  const locationHit = prefLocations.some(
    (l) => l === internshipLocationNorm || internshipLocationNorm.includes(l)
  );

  let locationScore = 0;
  let locationReason = '';

  if (prefLocations.length === 0) {
    locationScore = isRemote ? 8 : 5;
    locationReason = isRemote
      ? 'Remote role — accessible from anywhere.'
      : 'Add a preferred location to refine this score.';
  } else if (wantsAnywhere || locationHit) {
    locationScore = 10;
    locationReason = wantsAnywhere
      ? 'Matches your "Anywhere" location preference.'
      : `Matches your preferred location (${internship.location}).`;
  } else if (isRemote) {
    locationScore = 10;
    locationReason = 'Remote role — no relocation required.';
  } else if (normalize(internship.type) === 'hybrid') {
    locationScore = 4;
    locationReason = `Hybrid role in ${internship.location}, outside your preferred city.`;
  } else {
    locationScore = 2;
    locationReason = `On-site in ${internship.location}, outside your preferred city.`;
  }

  const total = Math.min(100, skillsScore + educationScore + interestsScore + locationScore);

  // Tie-breaker score (never changes displayed total weights)
  const tieBreaker =
    (String(profile.experience || '').trim().length > 0 ? 2 : 0) +
    (Array.isArray(profile.projects) ? Math.min(3, profile.projects.length) : 0) +
    Math.min(2, parseList(profile.certifications).length);

  const label =
    total >= 80
      ? 'Strong match'
      : total >= 60
      ? 'Good match'
      : total >= 40
      ? 'Partial match'
      : 'Low match';

  return {
    total,
    tieBreaker,
    label,
    matchedSkills,
    missingSkills,
    factors: [
      {
        key: 'skills',
        label: 'Skills',
        weight: 50,
        score: skillsScore,
        max: 50,
        detail:
          requiredSkills.length === 0
            ? 'No specific skills required.'
            : `${matchedSkills.length} of ${requiredSkills.length} required skills matched${
                matchedSkills.length ? `: ${matchedSkills.join(', ')}` : ''
              }.`,
      },
      {
        key: 'education',
        label: 'Education',
        weight: 20,
        score: educationScore,
        max: 20,
        detail: educationReason,
      },
      {
        key: 'interests',
        label: 'Interests',
        weight: 20,
        score: interestsScore,
        max: 20,
        detail: interestsReason,
      },
      {
        key: 'location',
        label: 'Location',
        weight: 10,
        score: locationScore,
        max: 10,
        detail: locationReason,
      },
    ],
  };
}

export function isProfileCreated(profile) {
  if (!profile) return false;
  return Boolean(
    profile.completed ||
      (profile.education_level && profile.education_level.trim()) ||
      (Array.isArray(profile.technical_skills) && profile.technical_skills.length > 0) ||
      (Array.isArray(profile.soft_skills) && profile.soft_skills.length > 0) ||
      (profile.preferred_domain && profile.preferred_domain.trim()) ||
      (Array.isArray(profile.interests) && profile.interests.length > 0) ||
      (profile.preferred_location && profile.preferred_location.trim())
  );
}

export function calculateProfileCompleteness(profile) {
  if (!profile) return 0;
  const checks = [
    Boolean(profile.name?.trim()),
    Boolean(profile.email?.trim()),
    Boolean(profile.education_level?.trim()),
    Boolean(profile.course?.trim()),
    Array.isArray(profile.technical_skills) && profile.technical_skills.length > 0,
    Array.isArray(profile.soft_skills) && profile.soft_skills.length > 0,
    Boolean(profile.preferred_domain?.trim()),
    Array.isArray(profile.interests) && profile.interests.length > 0,
    Boolean(profile.preferred_location?.trim()),
    Boolean(profile.resume?.name),
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
}
