import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import { ScorePill } from '@/components/ScoreBadge';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import { computeMatch } from '@/utils/matching';

export default function SavedPage() {
  const { profile, hasProfile, savedIds, toggleSaved } = useApp();

  useEffect(() => {
    document.title = 'Saved internships · InternMatch';
  }, []);

  const savedItems = useMemo(() => {
    return savedIds
      .map((id) => INTERNSHIPS.find((item) => item.id === id))
      .filter(Boolean)
      .map((internship) => ({
        internship,
        match: hasProfile ? computeMatch(profile, internship) : null,
      }));
  }, [savedIds, hasProfile, profile]);

  return (
    <Layout>
      <PageHeader
        eyebrow="SAVED"
        title="Internships you bookmarked"
        subtitle="Keep the roles you want to come back to. Save anything from a listing or its detail page."
      />

      {savedItems.length === 0 ? (
        <EmptyState
          title="Nothing saved yet"
          description="Press the bookmark on any internship and it appears here, ready when you are."
          actionLabel="Find internships"
          actionTo="/internships"
        />
      ) : (
        <ul className="divide-y overflow-hidden rounded-3xl border bg-card shadow-soft">
          {savedItems.map(({ internship, match }) => (
            <li
              key={internship.id}
              className="flex items-center gap-2 pr-3 sm:gap-4 sm:pr-5"
            >
              <Link
                to={`/internships/${internship.id}`}
                className="grid flex-1 grid-cols-[1fr_auto] items-center gap-4 rounded-2xl px-5 py-6 transition-colors hover:bg-accent/60 sm:gap-6 sm:px-8"
              >
                <div className="min-w-0 space-y-1.5">
                  <h2 className="font-heading text-lg font-semibold tracking-tight sm:text-xl">
                    {internship.title}
                  </h2>
                  <p className="text-sm text-muted-foreground sm:text-base">
                    {internship.company} · {internship.location} · {internship.domain}
                  </p>
                  <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {internship.type}
                  </span>
                </div>
                {match && <ScorePill score={match.total} />}
              </Link>

              <button
                type="button"
                onClick={() => toggleSaved(internship.id)}
                aria-pressed="true"
                aria-label={`Remove ${internship.title} from saved`}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-accent"
              >
                <Bookmark className="h-4 w-4" strokeWidth={2} fill="currentColor" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
