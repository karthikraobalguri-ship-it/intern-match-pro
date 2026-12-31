import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, FileText, Plus, Trash2, Upload, X } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import TagInput from '@/components/TagInput';
import { useApp } from '@/context/AppContext';
import {
  DOMAINS,
  EDUCATION_LEVELS,
  SOFT_SKILL_OPTIONS,
  TECHNICAL_SKILL_OPTIONS,
} from '@/data/profileOptions';

function FieldsetSection({ title, subtitle, children }) {
  return (
    <fieldset className="grid min-w-0 gap-6 border-t py-10 lg:grid-cols-[16rem_1fr]">
      <div className="space-y-1">
        <legend className="font-heading text-xl font-semibold tracking-tight text-foreground">
          {title}
        </legend>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="grid min-w-0 items-start gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function ProfilePage() {
  const { user, profile, saveProfile } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(profile?.name || user?.name || '');
  const [email, setEmail] = useState(profile?.email || user?.email || '');
  const [educationLevel, setEducationLevel] = useState(profile?.education_level || '');
  const [course, setCourse] = useState(profile?.course || '');
  const [college, setCollege] = useState(profile?.college || '');
  const [technicalSkills, setTechnicalSkills] = useState(profile?.technical_skills || []);
  const [softSkills, setSoftSkills] = useState(profile?.soft_skills || []);
  const [preferredDomain, setPreferredDomain] = useState(profile?.preferred_domain || '');
  const [interests, setInterests] = useState(profile?.interests || []);
  const [preferredLocation, setPreferredLocation] = useState(
    profile?.preferred_location || ''
  );
  const [experience, setExperience] = useState(profile?.experience || '');
  const [projects, setProjects] = useState(profile?.projects || []);
  const [certifications, setCertifications] = useState(profile?.certifications || []);
  const [resume, setResume] = useState(profile?.resume || null);

  useEffect(() => {
    document.title = 'Your profile · InternMatch';
  }, []);

  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      { id: 'proj-' + Date.now(), title: '', description: '', url: '' },
    ]);
  };

  const updateProject = (id, key, value) => {
    setProjects((prev) =>
      prev.map((proj) => (proj.id === id ? { ...proj, [key]: value } : proj))
    );
  };

  const removeProject = (id) => {
    setProjects((prev) => prev.filter((proj) => proj.id !== id));
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResume({
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveProfile({
      name: name.trim(),
      email: email.trim(),
      education_level: educationLevel,
      course: course.trim(),
      college: college.trim(),
      technical_skills: technicalSkills,
      soft_skills: softSkills,
      preferred_domain: preferredDomain,
      interests,
      preferred_location: preferredLocation.trim(),
      experience: experience.trim(),
      projects: projects.filter((p) => p.title.trim() || p.description.trim()),
      certifications,
      resume,
    });
    navigate('/matches');
  };

  return (
    <Layout>
      <PageHeader
        title="Your profile"
        subtitle="The more you fill in, the more accurate your matches are."
      />

      <form onSubmit={handleSubmit}>
        <FieldsetSection title="About you">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              pattern=".*\S.*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </FieldsetSection>

        <FieldsetSection title="Education" subtitle="20% of your score">
          <div className="space-y-2">
            <label htmlFor="education_level" className="block text-sm font-medium">
              Qualification
            </label>
            <div className="relative">
              <select
                id="education_level"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="h-12 w-full appearance-none rounded-md border border-input bg-card pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Choose a level</option>
                {EDUCATION_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="course" className="block text-sm font-medium">
              Course or field of study
            </label>
            <input
              id="course"
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Computer Science"
              className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="college" className="block text-sm font-medium">
              College
            </label>
            <input
              id="college"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </FieldsetSection>

        <FieldsetSection title="Skills" subtitle="50% of your score">
          <TagInput
            id="technical_skills"
            label="Technical skills"
            values={technicalSkills}
            onChange={setTechnicalSkills}
            options={TECHNICAL_SKILL_OPTIONS}
            placeholder="Python, SQL, Figma"
            helperText="Press Enter after each skill."
          />

          <TagInput
            id="soft_skills"
            label="Soft skills"
            values={softSkills}
            onChange={setSoftSkills}
            options={SOFT_SKILL_OPTIONS}
            placeholder="Communication, Teamwork"
            helperText="Press Enter after each skill."
          />
        </FieldsetSection>

        <FieldsetSection title="Interests" subtitle="20% of your score">
          <div className="space-y-2">
            <label htmlFor="preferred_domain" className="block text-sm font-medium">
              Preferred internship domain
            </label>
            <div className="relative">
              <select
                id="preferred_domain"
                value={preferredDomain}
                onChange={(e) => setPreferredDomain(e.target.value)}
                className="h-12 w-full appearance-none rounded-md border border-input bg-card pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Choose a domain</option>
                {DOMAINS.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <TagInput
            id="interests"
            label="Areas of interest"
            values={interests}
            onChange={setInterests}
            options={DOMAINS}
            placeholder="Data Science, Cybersecurity"
            helperText="Press Enter after each one."
          />
        </FieldsetSection>

        <FieldsetSection title="Location" subtitle="10% of your score">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="preferred_location" className="block text-sm font-medium">
              Preferred location
            </label>
            <input
              id="preferred_location"
              type="text"
              value={preferredLocation}
              onChange={(e) => setPreferredLocation(e.target.value)}
              placeholder="Hyderabad"
              className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground">
              A city, several separated by commas, or Anywhere.
            </p>
          </div>
        </FieldsetSection>

        <FieldsetSection title="Experience">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="experience" className="block text-sm font-medium">
              Internships, freelance work or projects you have done
            </label>
            <textarea
              id="experience"
              rows={4}
              maxLength={2000}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground">
              Optional. It never changes the weights — it breaks ties between equally scored
              internships.
            </p>
          </div>
        </FieldsetSection>

        <FieldsetSection title="Projects">
          <div className="space-y-4 sm:col-span-2">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="space-y-3 rounded-2xl border bg-card p-5 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">
                    Project {index + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeProject(project.id)}
                    aria-label={`Remove project ${index + 1}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={project.title}
                  onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                  placeholder="Project title"
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <textarea
                  rows={2}
                  value={project.description}
                  onChange={(e) =>
                    updateProject(project.id, 'description', e.target.value)
                  }
                  placeholder="Short description of what you built and the tools used"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="url"
                  value={project.url}
                  onChange={(e) => updateProject(project.id, 'url', e.target.value)}
                  placeholder="https://github.com/username/project (optional)"
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            ))}

            <button
              type="button"
              onClick={addProject}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-input bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              Add a project
            </button>
          </div>
        </FieldsetSection>

        <FieldsetSection title="Certifications">
          <div className="sm:col-span-2">
            <TagInput
              id="certifications"
              label="Certifications"
              values={certifications}
              onChange={setCertifications}
              options={[]}
              placeholder="Google Data Analytics"
              helperText="Press Enter after each one."
            />
          </div>
        </FieldsetSection>

        <FieldsetSection title="Resume">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="resume-upload" className="block text-sm font-medium">
              Resume
            </label>
            <input
              ref={fileInputRef}
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeChange}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-input bg-card px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Upload className="h-4 w-4" strokeWidth={2} />
                Upload resume
              </button>

              {resume && (
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                  <FileText className="h-4 w-4" />
                  <span className="max-w-[220px] truncate font-medium">
                    {resume.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setResume(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    aria-label="Remove resume"
                    className="rounded-full p-0.5 text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              A PDF or Word document, stored privately. Only you can open it.
            </p>
          </div>
        </FieldsetSection>

        <div className="border-t pt-8">
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Save and see matches
          </button>
        </div>
      </form>
    </Layout>
  );
}
