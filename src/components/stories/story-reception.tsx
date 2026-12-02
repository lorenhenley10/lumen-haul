import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import type { StoryReception as Reception } from "@/content/types";

/**
 * How a story did once it was posted: the number, and the post itself.
 *
 * Sits after the films and before any behind-the-scenes material. The films
 * are the work; this is the proof the work landed, and it reads best straight
 * after them, while the visitor still has the film in mind.
 *
 * The figure carries the heading step at display size, because the number is
 * the point of the section. The screenshot is capped narrow so a phone-shaped
 * capture stays at roughly phone size instead of stretching to fill a column.
 *
 * A server component: text and one image, nothing interactive.
 */
export function StoryReception({ reception }: { reception?: Reception }) {
  if (!reception) return null;

  const { label, figure, body, image } = reception;

  return (
    <section className="container pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="text-caption text-muted-foreground uppercase">
            {label}
          </p>
          <h2 className="text-display mt-6 font-medium">{figure}</h2>
          <p className="mt-6 max-w-prose text-pretty text-muted-foreground">
            {body}
          </p>
        </Reveal>

        <Reveal y={16} className="w-full max-w-md justify-self-center lg:justify-self-end">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            // One file, served as-is. The image loader only cuts widths for
            // stills, so there is nothing for it to choose between here.
            unoptimized
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="h-auto w-full rounded-[var(--radius)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
