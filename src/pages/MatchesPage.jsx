import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronDown } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import { ScorePill } from '@/components/ScoreBadge';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import { computeMatch } from '@/utils/matching';

export default function MatchesPage() {
  const { profile, hasProfile, savedIds, toggleSaved } = useApp();
  const [minScore, setMinScore] = useState(0);

  useEffect(() => {
    document.title = 'Your matches · InternMatch';
  }, []);

  const matches = useMemo(() => {
    if (!hasProfile) return [];
    return INTERNSHIPS.map((internship) => ({
      internship,
      match: computeMatch(profile, internship),
    }))
      .filter((row) => row.match.total >= minScore)
      .sort((a, b) => {
        if (b.match.total !== a.match.total) return b.match.total - a.match.total;
        return b.match.tieBreaker - a.match.tieBreaker;
      });
  }, [hasProfile, profile, minScore]);

  return (
    <Layout>
      <PageHeader
        eyebrow="MATCHES"
        title="Internships that fit you"
        subtitle="Every score is the same four weighted factors: skills, education, interests and location."
        action={
          hasProfile ? (
            <div className="relative w-48">
              <select
                aria-label="Minimum match score"
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value))}
                className="h-11 w-full appearance-none rounded-full border border-input bg-card pl-4 pr-10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value={0}>All scores</option>
                <option value={40}>40% and above</option>
                <option value={60}>60% and above</option>
                <option value={80}>80% and above</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          ) : null
        }
      />

      {!hasProfile ? (
        <EmptyState
          title="Start with your profile"
          description="Add your skills, education and interests, and we will score every internship against them."
          actionLabel="Create your profile"
          actionTo="/profile"
        />
      ) : matches.length === 0 ? (
        <section className="rounded-3xl border bg-card px-6 py-14 shadow-soft sm:px-12">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            No matches above {minScore}%
          </h2>
          <p className="mb-6 mt-2 max-w-[60ch] text-muted-foreground">
            Lower the minimum score filter or add more skills to your profile.
          </p>
          <button
            type="button"
            onClick={() => setMinScore(0)}
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Show all scores
          </button>
        </section>
      ) : (
        <ul className="space-y-4">
          {matches.map(({ internship, match }) => {
            const isSaved = savedIds.includes(internship.id);
            return (
              <li key={internship.id} className="surface surface-hover p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <Link
                      to={`/internships/${internship.id}`}
                      className="font-heading text-xl font-semibold tracking-tight hover:underline sm:text-2xl"
                    >
                      {internship.title}
                    </Link>
                    <p className="text-sm text-muted-foreground sm:text-base">
                      {internship.company} · {internship.location} · {internship.type} ·{' '}
                      {internship.domain}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <ScorePill score={match.total} />
                    <button
                      type="button"
                      onClick={() => toggleSaved(internship.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${internship.title}` : `Save ${internship.title}`}
                      className={[
                        'inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent',
                        isSaved ? 'bg-accent text-primary' : 'text-muted-foreground',
                      ].join(' ')}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        strokeWidth={2}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </div>

                {/* 4-factor horizontal mini grid */}
                <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2 lg:grid-cols-4">
                  {match.factors.map((factor) => {
                    const pct =
                      factor.max > 0 ? Math.round((factor.score / factor.max) * 100) : 0;
                    return (
                      <div key={factor.key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">
                            {factor.label} ({factor.weight}%)
                          </span>
                          <span className="font-heading font-semibold tabular-nums text-primary">
                            {factor.score}/{factor.max}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {match.matchedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                    {match.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-gap/10 px-2.5 py-0.5 text-xs font-medium text-gap"
                      >
                        Missing: {skill}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/internships/${internship.id}`}
                    className="inline-flex h-9 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    View details
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Layout>
  );
}
