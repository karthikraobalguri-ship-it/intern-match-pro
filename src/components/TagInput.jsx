import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function TagInput({
  id,
  label,
  values = [],
  onChange,
  options = [],
  placeholder,
  helperText,
}) {
  const [draft, setDraft] = useState('');

  const addTag = (raw) => {
    const cleaned = String(raw || '').trim();
    if (!cleaned) return;
    const exists = values.some((v) => v.toLowerCase() === cleaned.toLowerCase());
    if (!exists) {
      onChange([...values, cleaned]);
    }
    setDraft('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && !draft && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  };

  const removeTag = (target) => {
    onChange(values.filter((v) => v !== target));
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type="text"
        list={`${id}-options`}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (draft.trim()) addTag(draft);
        }}
        placeholder={placeholder}
        className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <datalist id={`${id}-options`}>
        {options.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>

      {values.length > 0 && (
        <ul className="flex flex-wrap gap-2 pt-1">
          {values.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
    </div>
  );
}
