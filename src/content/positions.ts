import type { Localized } from "@/i18n/localized";
import { memberBySlug, type Member } from "@/content/members";
import {
  byOrder,
  loadMarkdownDir,
  localized,
  optional,
  optionalLocalized,
  required,
} from "@/lib/markdown";

export type PositionKind = "thesis" | "internship" | "both" | "volunteer";

export type Position = {
  id: string;
  kind: PositionKind;
  title: Localized<string>;
  field: Localized<string>;
  /** What the work is. */
  task: Localized<string>;
  /** What the applicant gets out of it. */
  learn: Localized<string>;
  /** Hours per week, for example. Shown as "by arrangement" when unset. */
  effort?: Localized<string>;
  /** Start and duration. Shown as "by arrangement" when unset. */
  period?: Localized<string>;
  /** What someone should already know. Hidden when unset. */
  skills?: Localized<string>;
  /** Contact person, taken from `editorial/members/<slug>.md`. */
  contact?: Member;
};

const kinds: readonly PositionKind[] = [
  "thesis",
  "internship",
  "both",
  "volunteer",
];

function isKind(value: string): value is PositionKind {
  return (kinds as readonly string[]).includes(value);
}

function loadPositions(): Position[] {
  return byOrder(loadMarkdownDir("editorial/positions")).map(({ slug, file, data }) => {
    const kind = required(data, "kind", file);
    if (!isKind(kind)) {
      throw new Error(`${file}: kind must be one of ${kinds.join(", ")}.`);
    }

    const contactSlug = optional(data, "contact");
    const contact = contactSlug ? memberBySlug(contactSlug) : undefined;
    if (contactSlug && !contact) {
      throw new Error(
        `${file}: contact "${contactSlug}" has no file in editorial/members.`,
      );
    }

    return {
      id: slug,
      kind,
      title: localized(data, "title", file),
      field: localized(data, "field", file),
      task: localized(data, "task", file),
      learn: localized(data, "learn", file),
      effort: optionalLocalized(data, "effort", file),
      period: optionalLocalized(data, "period", file),
      skills: optionalLocalized(data, "skills", file),
      contact,
    };
  });
}

export const positions: readonly Position[] = loadPositions();

export function positionById(id: string): Position | undefined {
  return positions.find((position) => position.id === id);
}

/** Attached to the thesis positions page as a downloadable example. */
export const thesisProposal = "/downloads/bus_buddy_thesis_proposal.pdf";
