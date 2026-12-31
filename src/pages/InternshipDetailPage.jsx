import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Building2,
  Check,
  Clock3,
  MapPin,
} from 'lucide-react';
import Layout from '@/components/Layout';
import { MatchBreakdown } from '@/components/ScoreBadge';
import EmptyState from '@/components/EmptyState';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import { computeMatch } from '@/utils/matching';

export default function InternshipDetailPage() {
  const { id } = useParams();
  const { profile, hasProfile, savedIds, toggleSaved, applications, recordApplication } =
    useApp();

  const internship = useMemo(() => INTERNSHIPS.find((item) => item.id === id), [id]);

  useEffect(() => {
    document.title = 'Internship details · InternMatch';
  }, []);

  if (!internship) {
    return (
      <Layout>
        <EmptyState
          title="Internship not found"
          description="This listing may have been removed or the link may be invalid."
          actionLabel="All internships"
          actionTo="/internships"
        />
      </Layout>
    );
  }

  const isSaved = savedIds.includes(internship.id);
  const existingApp = applications.find((a) => a.internshipId === internship.id);
  const match = hasProfile ? computeMatch(profile, internship) : null;

  const handleApplyClick = () => {
    recordApplication(internship);
  };

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          to="/internships"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          All internships
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved(internship.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${internship.title} from saved` : `Save ${internship.title}`}
          className={[
            'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent',
            isSaved ? 'bg-accent text-primary' : 'bg-card text-muted-foreground',
          ].join(' ')}
        >
          <Bookmark
            className="h-4 w-4"
            strokeWidth={2}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_24rem]">
        <article>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground">
            <Building2 className="h-4 w-4" strokeWidth={2} />
            {internship.company}
          </span>

          <h1 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {internship.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-sm sm:text-base">
              <MapPin className="h-4 w-4" strokeWidth={2} />
              {internship.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm sm:text-base">
              <Clock3 className="h-4 w-4" strokeWidth={2} />
              {internship.type}
            </span>
          </div>

          <dl className="my-8 grid gap-x-8 gap-y-5 border-y py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Domain
              </dt>
              <dd className="mt-1 font-medium text-foreground">{internship.domain}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Preferred education
              </dt>
              <dd className="mt-1 font-medium text-foreground">
                {internship.preferred_education}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Preferred field
              </dt>
              <dd className="mt-1 font-medium text-foreground">
                {internship.preferred_field}
              </dd>
            </div>
          </dl>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-semibold tracking-tight">
              About the role
            </h2>
            <p className="max-w-[65ch] text-lg leading-relaxed text-foreground/90">
              {internship.description}
            </p>
          </section>

          <section className="mt-8 space-y-3">
            <h2 className="font-heading text-xl font-semibold tracking-tight">
              Required skills
            </h2>
            <ul className="flex flex-wrap gap-2">
              {internship.required_skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Ready to apply?
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm text-white/75">
              The application opens on the employer&apos;s page in a new tab, and it is added
              to your tracker so you can follow its status.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={internship.apply_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleApplyClick}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-signal px-8 text-sm font-medium text-primary shadow transition-colors hover:bg-signal/90"
              >
                Apply
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>

              {existingApp && (
                <span className="inline-flex items-center gap-1.5 text-sm text-white/85">
                  <Check className="h-4 w-4 text-signal" />
                  Tracked in Applications ({existingApp.status})
                </span>
              )}
            </div>
          </section>
        </article>

        <aside className="surface p-6 sm:p-8 lg:sticky lg:top-28">
          {!hasProfile ? (
            <>
              <h2 className="font-heading text-xl font-semibold tracking-tight">
                See how you match
              </h2>
              <p className="mb-6 mt-2 text-sm text-muted-foreground">
                Create your profile to get a score for this internship.
              </p>
              <Link
                to="/profile"
                className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
              >
                Create your profile
              </Link>
            </>
          ) : (
            <MatchBreakdown match={match} />
          )}
        </aside>
      </div>
    </Layout>
  );
}
