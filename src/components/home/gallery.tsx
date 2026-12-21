import { Container, SectionHeader } from "@/components/ui/section";
import { ContinuousCarousel } from "@/components/ui/continuous-carousel";
import type { Slide } from "@/components/ui/carousel";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries/de";

// The descriptions are in the dictionaries under `gallery.photos`.
const slides = [
  { src: "/images/team-group.jpg", photo: "teamCathedral" },
  { src: "/images/media/wheelchair-event.jpg", photo: "outdoorEvent" },
  { src: "/images/team-workshop.jpg", photo: "workshop" },
  { src: "/images/media/event-lasertag.jpg", photo: "lasertag" },
  { src: "/images/media/booth-indoor.jpg", photo: "booth" },
  { src: "/images/media/demo-street.jpg", photo: "cityStand" },
  { src: "/images/media/group-outdoor.jpg", photo: "teamOutdoors" },
] as const;

export function Gallery({ dictionary }: { dictionary: Dictionary }) {
  const { gallery, a11y } = dictionary;

  const items: Slide[] = slides.map((slide) => ({
    src: slide.src,
    alt: gallery.photos[slide.photo],
    caption: gallery.photos[slide.photo],
  }));

  return (
    <section className="border-y border-ink-200 bg-ink-50 py-14 sm:py-20 lg:py-28">
      <Container>
        <SectionHeader
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          intro={gallery.subtitle}
        />
      </Container>

      <Reveal className="mt-12 min-w-0">
        <ContinuousCarousel
          slides={items}
          labels={{
            region: a11y.carousel,
            previous: a11y.previousSlide,
            next: a11y.nextSlide,
            slide: a11y.slide,
            pause: a11y.pauseGallery,
            play: a11y.playGallery,
          }}
        />
      </Reveal>
    </section>
  );
}
