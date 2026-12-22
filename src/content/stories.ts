import type { Localized } from "@/i18n/localized";
import { memberBySlug, type Member } from "@/content/members";
import { projectBySlug } from "@/content/projects";
import {
  byOrder,
  flag,
  listContentDirs,
  loadMarkdownDirOptional,
  loadMarkdownFile,
  localized,
  optional,
  optionalLocalized,
  required,
} from "@/lib/markdown";

/**
 * Longer photo-and-text pieces, one folder per story in `editorial/stories`:
 * - reportage: a report from the workshop or an event (shown on the news page)
 * - portrait: a volunteer introduces themselves (shown on "For members")
 * Each story is built like a project page: `index.md` plus `sections/*.md`.
 */
export type StoryKind = "reportage" | "portrait";

export type StorySection = {
  id: string;
  title: Localized<string>;
  body: Localized<string>;
  image?: string;
  imageAlt?: Localized<string>;
};

export type Story = {
  slug: string;
  kind: StoryKind;
  /** ISO date, used for sorting and for the <time> element. */
  date: string;
  title: Localized<string>;
  /** One or two sentences for cards and the page intro. */
  intro: Localized<string>;
  cover: string;
  coverAlt: Localized<string>;
  sections: readonly StorySection[];
  /** For portraits: the volunteer, taken from editorial/members. */
  member?: Member;
  /** Slug of a related project; the story page links there. */
  project?: string;
};

const kinds: readonly StoryKind[] = ["reportage", "portrait"];

function isKind(value: string): value is StoryKind {
  return (kinds as readonly string[]).includes(value);
}

/** Drafts (`draft: true`) appear in `npm run dev` only, never on the live site. */
const showDrafts = process.env.NODE_ENV === "development";

function loadStories(): Story[] {
  return listContentDirs("editorial/stories")
    .map((slug) => {
      const { file, data } = loadMarkdownFile(`editorial/stories/${slug}/index.md`);
      if (flag(data, "draft") && !showDrafts) return null;

      const kind = required(data, "kind", file);
      if (!isKind(kind)) {
        throw new Error(`${file}: kind must be one of ${kinds.join(", ")}.`);
      }

      const sections = byOrder(
        loadMarkdownDirOptional(`editorial/stories/${slug}/sections`),
      ).map((item) => {
        const image = optional(item.data, "image");
        const imageAlt = optionalLocalized(item.data, "image_alt", item.file);
        if (image && !imageAlt) {
          throw new Error(
            `${item.file}: set image_alt_de and image_alt_en when image is set.`,
          );
        }
        return {
          id: item.slug,
          title: localized(item.data, "title", item.file),
          body: localized(item.data, "body", item.file),
          image,
          imageAlt,
        };
      });

      const story: Story = {
        slug,
        kind,
        date: required(data, "date", file),
        title: localized(data, "title", file),
        intro: localized(data, "intro", file),
        cover: required(data, "cover", file),
        coverAlt: localized(data, "cover_alt", file),
        sections,
      };

      const memberSlug = optional(data, "member");
      if (memberSlug) {
        story.member = memberBySlug(memberSlug);
        if (!story.member) {
          throw new Error(`${file}: member "${memberSlug}" has no file in editorial/members.`);
        }
      } else if (kind === "portrait") {
        throw new Error(`${file}: a portrait needs member: <slug from editorial/members>.`);
      }

      const project = optional(data, "project");
      if (project) {
        if (!projectBySlug(project)) {
          throw new Error(`${file}: project "${project}" has no folder in editorial/projects.`);
        }
        story.project = project;
      }

      return story;
    })
    .filter((story): story is Story => story !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const stories: readonly Story[] = loadStories();

export function storyBySlug(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug);
}

export const reportages = stories.filter((story) => story.kind === "reportage");

export const portraits = stories.filter((story) => story.kind === "portrait");
