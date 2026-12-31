import React from 'react';

export function ScorePill({ score }) {
  const tone =
    score >= 80
      ? 'bg-signal/40 text-primary'
      : score >= 60
      ? 'bg-accent text-accent-foreground'
      : score >= 40
      ? 'bg-secondary text-secondary-foreground'
      : 'bg-muted text-muted-foreground';

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 font-heading text-sm font-semibold tabular-nums ${tone}`}
    >
      {score}% match
    </span>
  );
}

export function MatchBreakdown({ match }) {
  if (!match) return null;

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Match score
          </p>
          <p className="mt-1 font-heading text-4xl font-semibold tabular-nums tracking-tight text-primary">
            {match.total}%
          </p>
        </div>
        <span className="rounded-full bg-signal/40 px-3 py-1 text-xs font-semibold text-primary">
          {match.label}
        </span>
      </div>

      <ul className="space-y-4">
        {match.factors.map((factor) => {
          const pct = factor.max > 0 ? Math.round((factor.score / factor.max) * 100) : 0;
          return (
            <li key={factor.key} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-foreground">
                  {factor.label}{' '}
                  <span className="font-normal text-muted-foreground">
                    ({factor.weight}%)
                  </span>
                </span>
                <span className="font-heading font-semibold tabular-nums text-primary">
                  {factor.score}/{factor.max}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {factor.detail}
              </p>
            </li>
          );
        })}
      </ul>

      {(match.matchedSkills.length > 0 || match.missingSkills.length > 0) && (
        <div className="space-y-3 border-t pt-4">
          {match.matchedSkills.length > 0 && (
            <div>
              <p className="mb-1.5 text-xs font-medium text-foreground">
                Matched skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {match.matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {match.missingSkills.length > 0 && (
            <div>
              <p className="mb-1.5 text-xs font-medium text-gap">Skills to build</p>
              <div className="flex flex-wrap gap-1.5">
                {match.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-gap/10 px-2.5 py-0.5 text-xs font-medium text-gap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
