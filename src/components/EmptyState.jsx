import React from 'react';
import { Link } from 'react-router-dom';

export default function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <section className="rounded-3xl border bg-card px-6 py-14 shadow-soft sm:px-12">
      <h2 className="font-heading text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mb-6 mt-2 max-w-[60ch] text-muted-foreground">{description}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          {actionLabel}
        </Link>
      )}
    </section>
  );
}
