import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Briefcase, CheckCircle2, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import { ScorePill } from '@/components/ScoreBadge';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import { calculateProfileCompleteness, computeMatch } from '@/utils/matching';

export default function DashboardPage() {
  const { user, profile, hasProfile, savedIds, applications } = useApp();

  useEffect(() => {
    document.title = 'Dashboard · InternMatch';
  }, []);

  const firstName = (user?.name || 'there').trim().split(/\s+/)[0];

  const ranked = useMemo(() => {
    if (!hasProfile) return [];
    return INTERNSHIPS.map((item) => ({
      internship: item,
      match: computeMatch(profile, item),
    })).sort((a, b) => {
      if (b.match.total !== a.match.total) return b.match.total - a.match.total;
      return b.match.tieBreaker - a.match.tieBreaker;
    });
  }, [hasProfile, profile]);

  const topMatches = ranked.slice(0, 5);
  const strongCount = ranked.filter((r) => r.match.total >= 70).length;
  const completeness = calculateProfileCompleteness(profile);

  const recentApps = useMemo(() => {
    return applications.slice(0, 4).map((app) => ({
      ...app,
      internship: INTERNSHIPS.find((i) => i.id === app.internshipId),
    }));
  }, [applications]);

  return (
    <Layout>
      <PageHeader
        title={`Welcome, ${firstName}`}
        subtitle={
          hasProfile
            ? 'Your live match overview across every available internship.'
            : 'Your dashboard fills up as soon as we can compare you with internships.'
        }
        action={
          hasProfile ? (
            <Link
              to="/internships"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Browse internships
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null
        }
      />

      {!hasProfile ? (
        <EmptyState
          title="Start with your profile"
          description="Add your skills, education, interests and preferred location. Every internship is then scored against them, with a clear reason for each score."
          actionLabel="Create your profile"
          actionTo="/profile"
        />
      ) : (
        <div className="space-y-10">
          {/* KPI Summary Row */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="surface p-6">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm font-medium">Strong matches</span>
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-3 font-heading text-3xl font-semibold tabular-nums text-primary">
                {strongCount}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Scoring 70% or higher
              </p>
            </div>

            <div className="surface p-6">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm font-medium">Applications</span>
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-3 font-heading text-3xl font-semibold tabular-nums text-primary">
                {applications.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Tracked in your history
              </p>
            </div>

            <div className="surface p-6">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm font-medium">Saved roles</span>
                <Bookmark className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-3 font-heading text-3xl font-semibold tabular-nums text-primary">
                {savedIds.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Bookmarked for later
              </p>
            </div>

            <div className="surface p-6">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm font-medium">Profile strength</span>
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-3 font-heading text-3xl font-semibold tabular-nums text-primary">
                {completeness}%
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-signal transition-all"
                  style={{ width: `${completeness}%` }}
                />
              </div>
            </div>
          </section>

          {/* Main 2-column grid */}
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <section className="overflow-hidden rounded-3xl border bg-card shadow-soft">
              <div className="flex items-center justify-between border-b px-6 py-5 sm:px-8">
                <div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight">
                    Top matches
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Highest scoring internships based on your profile
                  </p>
                </div>
                <Link
                  to="/matches"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View all
                </Link>
              </div>
              <ul className="divide-y">
                {topMatches.map(({ internship, match }) => (
                  <li key={internship.id}>
                    <Link
                      to={`/internships/${internship.id}`}
                      className="flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-accent/60 sm:px-8"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-heading text-lg font-semibold">
                          {internship.title}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {internship.company} · {internship.location} · {internship.domain}
                        </p>
                      </div>
                      <ScorePill score={match.total} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="overflow-hidden rounded-3xl border bg-card shadow-soft">
              <div className="flex items-center justify-between border-b px-6 py-5">
                <h2 className="font-heading text-xl font-semibold tracking-tight">
                  Recent applications
                </h2>
                <Link
                  to="/applications"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Tracker
                </Link>
              </div>

              {recentApps.length === 0 ? (
                <div className="px-6 py-10">
                  <p className="text-sm text-muted-foreground">
                    You haven&apos;t applied to any internships yet. Open a listing and press
                    Apply to record it here.
                  </p>
                  <Link
                    to="/internships"
                    className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
                  >
                    Explore internships →
                  </Link>
                </div>
              ) : (
                <ul className="divide-y">
                  {recentApps.map((app) =>
                    app.internship ? (
                      <li key={app.id} className="px-6 py-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              to={`/internships/${app.internship.id}`}
                              className="truncate font-heading text-base font-semibold hover:underline"
                            >
                              {app.internship.title}
                            </Link>
                            <p className="truncate text-xs text-muted-foreground">
                              {app.internship.company}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                            {app.status}
                          </span>
                        </div>
                      </li>
                    ) : null
                  )}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}
    </Layout>
  );
}
