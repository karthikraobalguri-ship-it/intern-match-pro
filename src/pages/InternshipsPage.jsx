import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronDown, Search } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { ScorePill } from '@/components/ScoreBadge';
import { useApp } from '@/context/AppContext';
import { INTERNSHIPS } from '@/data/internships';
import {
  DOMAINS,
  FILTER_SKILLS,
  INTERNSHIP_TYPES,
  LOCATIONS,
} from '@/data/profileOptions';
import { computeMatch } from '@/utils/matching';

function SelectField({ ariaLabel, value, onChange, children }) {
  return (
    <div className="relative">
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full appearance-none rounded-md border border-input bg-card pl-3 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}

export default function InternshipsPage() {
  const { profile, hasProfile, savedIds, toggleSaved } = useApp();

  const [queryInput, setQueryInput] = useState('');
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState('');
  const [location, setLocation] = useState('');
  const [skill, setSkill] = useState('');
  const [type, setType] = useState('');
  const [sortBy, setSortBy] = useState('best');

  useEffect(() => {
    document.title = 'All internships · InternMatch';
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const rows = INTERNSHIPS.filter((item) => {
      if (q) {
        const hay = `${item.title} ${item.company} ${item.domain}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (domain && item.domain !== domain) return false;
      if (location && item.location !== location) return false;
      if (type && item.type !== type) return false;
      if (
        skill &&
        !(item.required_skills || []).some(
          (s) => s.toLowerCase() === skill.toLowerCase()
        )
      ) {
        return false;
      }
      return true;
    }).map((item) => ({
      internship: item,
      match: hasProfile ? computeMatch(profile, item) : null,
    }));

    rows.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.internship.createdAt) - new Date(a.internship.createdAt);
      }
      if (sortBy === 'highest' || sortBy === 'best') {
        if (hasProfile && a.match && b.match) {
          if (b.match.total !== a.match.total) return b.match.total - a.match.total;
          return b.match.tieBreaker - a.match.tieBreaker;
        }
        return a.internship.order - b.internship.order;
      }
      return 0;
    });

    return rows;
  }, [query, domain, location, skill, type, sortBy, hasProfile, profile]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery(queryInput);
  };

  const resetFilters = () => {
    setQueryInput('');
    setQuery('');
    setDomain('');
    setLocation('');
    setSkill('');
    setType('');
    setSortBy('best');
  };

  return (
    <Layout>
      <PageHeader
        eyebrow="EXPLORE"
        title="All internships"
        subtitle={`${filtered.length} ${
          filtered.length === 1 ? 'listing' : 'listings'
        } found — search and filter, whatever your score.`}
      />

      <div className="mb-8 space-y-3">
        <form role="search" onSubmit={handleSearchSubmit} className="flex gap-2">
          <input
            type="search"
            maxLength={100}
            value={queryInput}
            onChange={(e) => {
              setQueryInput(e.target.value);
              setQuery(e.target.value);
            }}
            placeholder="Search by title or company"
            className="h-12 flex-1 rounded-md border border-input bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            aria-label="Search"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
          </button>
        </form>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <SelectField ariaLabel="Domain" value={domain} onChange={setDomain}>
            <option value="">All domains</option>
            {DOMAINS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </SelectField>

          <SelectField ariaLabel="Location" value={location} onChange={setLocation}>
            <option value="">All locations</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </SelectField>

          <SelectField ariaLabel="Skill" value={skill} onChange={setSkill}>
            <option value="">Any skill</option>
            {FILTER_SKILLS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </SelectField>

          <SelectField ariaLabel="Internship type" value={type} onChange={setType}>
            <option value="">Any type</option>
            {INTERNSHIP_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </SelectField>

          <SelectField ariaLabel="Sort by" value={sortBy} onChange={setSortBy}>
            <option value="best">Best match</option>
            <option value="newest">Newest</option>
            <option value="highest">Highest match</option>
          </SelectField>
        </div>
      </div>

      {filtered.length === 0 ? (
        <section className="rounded-3xl border bg-card px-6 py-14 shadow-soft sm:px-12">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            No internships match those filters
          </h2>
          <p className="mb-6 mt-2 max-w-[60ch] text-muted-foreground">
            Try clearing one or more filters or broadening your search query.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Clear filters
          </button>
        </section>
      ) : (
        <ul className="divide-y overflow-hidden rounded-3xl border bg-card shadow-soft">
          {filtered.map(({ internship, match }) => {
            const isSaved = savedIds.includes(internship.id);
            return (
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
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                        {internship.type}
                      </span>
                    </div>
                  </div>
                  {match && <ScorePill score={match.total} />}
                </Link>

                <button
                  type="button"
                  onClick={() => toggleSaved(internship.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `Remove ${internship.title} from saved` : `Save ${internship.title}`}
                  className={[
                    'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-accent',
                    isSaved ? 'text-primary' : 'text-muted-foreground',
                  ].join(' ')}
                >
                  <Bookmark
                    className="h-4 w-4"
                    strokeWidth={2}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Layout>
  );
}
