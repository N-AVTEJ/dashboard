"use client";

import { useState, useCallback } from "react";
import type { SettingsSection, SettingsField } from "@/types";
import { Check } from "lucide-react";

interface SettingsFormProps {
  initialSections: SettingsSection[];
}

/** Controlled settings form with editable inputs, toggles, selects, and save feedback. */
export function SettingsForm({ initialSections }: SettingsFormProps) {
  const [sections, setSections] = useState<SettingsSection[]>(initialSections);
  const [savedId, setSavedId] = useState<string | null>(null);

  /** Update a single field value within a section. */
  const updateField = useCallback(
    (sectionId: string, fieldId: string, newValue: string) => {
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                fields: section.fields.map((field) =>
                  field.id === fieldId ? { ...field, value: newValue } : field
                ),
              }
            : section
        )
      );
    },
    []
  );

  /** Simulate saving a section (shows feedback for 2 seconds). */
  const handleSave = (sectionId: string) => {
    setSavedId(sectionId);
    setTimeout(() => setSavedId(null), 2000);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {sections.map((section) => (
        <div
          key={section.id}
          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="border-b border-[var(--color-border)] px-5 py-4">
            <h2 className="font-display text-lg font-semibold">{section.title}</h2>
            <p className="mt-1 text-xs text-[var(--color-muted)]">{section.description}</p>
          </div>

          <div className="divide-y divide-[var(--color-border)] px-5">
            {section.fields.map((field) => (
              <FieldInput
                key={field.id}
                field={field}
                onChange={(value) => updateField(section.id, field.id, value)}
              />
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[var(--color-border)] px-5 py-3">
            {savedId === section.id && (
              <span className="flex items-center gap-1 text-xs text-[var(--color-positive)]">
                <Check size={12} /> Saved
              </span>
            )}
            <button
              type="button"
              onClick={() => handleSave(section.id)}
              className="rounded bg-[var(--color-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--color-canvas)] transition-opacity duration-150 hover:opacity-90"
            >
              Save changes
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Renders the appropriate input control based on field type. */
function FieldInput({
  field,
  onChange,
}: {
  field: SettingsField;
  onChange: (value: string) => void;
}) {
  if (field.type === "toggle") {
    const isEnabled = field.value === "Enabled";
    return (
      <div className="flex items-center justify-between py-3">
        <label htmlFor={field.id} className="text-sm text-[var(--color-ink)]">
          {field.label}
        </label>
        <button
          id={field.id}
          type="button"
          role="switch"
          aria-checked={isEnabled}
          onClick={() => onChange(isEnabled ? "Disabled" : "Enabled")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onChange(isEnabled ? "Disabled" : "Enabled");
            }
          }}
          className={`flex h-5 w-9 items-center rounded-full px-0.5 transition-colors duration-150 ${
            isEnabled ? "bg-[var(--color-positive)]" : "bg-[var(--color-border)]"
          }`}
        >
          <div
            className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
              isEnabled ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    );
  }

  if (field.type === "select" && field.options) {
    return (
      <div className="flex items-center justify-between py-3">
        <label htmlFor={field.id} className="text-sm text-[var(--color-ink)]">
          {field.label}
        </label>
        <select
          id={field.id}
          value={field.value}
          onChange={(e) => onChange(e.target.value)}
          className="rounded border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-2 py-1 font-tabular text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        >
          {field.options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between py-3">
      <label htmlFor={field.id} className="text-sm text-[var(--color-ink)]">
        {field.label}
      </label>
      <input
        id={field.id}
        type={field.type}
        value={field.value}
        onChange={(e) => onChange(e.target.value)}
        className="w-48 rounded border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-2 py-1 text-right font-tabular text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
      />
    </div>
  );
}
