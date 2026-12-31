import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Trash2 } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import { APPLICATION_STATUSES } from '@/data/profileOptions';

export default function ApplicationsPage() {
  const {
    applications,
    updateApplicationStatus,
    updateApplicationNotes,
    removeApplication,
  } = useApp();

  useEffect(() => {
    document.title = 'Your applications · InternMatch';
  }, []);

  const rows = applications
    .map((app) => ({
      ...app,
      internship: INTERNSHIPS.find((item) => item.id === app.internshipId),
    }))
    .filter((row) => Boolean(row.internship));

  return (
    <Layout>
      <PageHeader
        eyebrow="APPLICATIONS"
        title="Your application history"
        subtitle="Every listing you apply to is tracked here. Keep the status current so you always know where each one stands."
      />

      {rows.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Open any listing and press Apply — the posting opens in a new tab and the application is recorded here."
          actionLabel="Browse internships"
          actionTo="/internships"
        />
      ) : (
        <ul className="divide-y overflow-hidden rounded-3xl border bg-card shadow-soft">
          {rows.map(({ id, internshipId, status, appliedAt, notes, internship }) => (
            <li key={id} className="space-y-4 px-5 py-6 sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <Link
                    to={`/internships/${internshipId}`}
                    className="font-heading text-lg font-semibold tracking-tight hover:underline sm:text-xl"
                  >
                    {internship.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {internship.company} · {internship.location} · Applied{' '}
                    {new Date(appliedAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <select
                      aria-label={`Status for ${internship.title}`}
                      value={status}
                      onChange={(e) =>
                        updateApplicationStatus(internshipId, e.target.value)
                      }
                      className="h-10 appearance-none rounded-full border border-input bg-secondary pl-4 pr-9 text-sm font-medium text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {APPLICATION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>

                  <a
                    href={internship.apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    aria-label={`Open ${internship.title} application link`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => removeApplication(internshipId)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    aria-label={`Remove ${internship.title} from history`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={notes || ''}
                onChange={(e) => updateApplicationNotes(internshipId, e.target.value)}
                placeholder="Add notes (e.g. interview date, recruiter contact, follow-up)"
                aria-label={`Notes for ${internship.title}`}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
