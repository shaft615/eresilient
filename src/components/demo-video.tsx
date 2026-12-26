import Link from "next/link";
import { Container } from "@/components/container";
import { RiscText } from "@/components/risc-wordmark";
import type { Demo } from "@/content/demos";

type PlayerProps = Pick<Demo, "src" | "poster" | "label" | "transcript"> & {
  onDark?: boolean;
  className?: string;
};

export function DemoPlayer({
  src,
  poster,
  label,
  transcript,
  onDark = false,
  className = "",
}: PlayerProps) {
  return (
    <div className={className}>
      <video
        className={`aspect-video w-full rounded-2xl border bg-black ${
          onDark ? "border-brand-paper/15" : "border-brand-taupe-mid"
        }`}
        controls
        playsInline
        // The poster already fills the frame, so the file can wait until play.
        preload={poster ? "none" : "metadata"}
        poster={poster}
        width={1920}
        height={1080}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
        <a href={src}>Download the video</a>
      </video>

      <details className="mt-5 max-w-3xl">
        <summary className="cursor-pointer text-sm font-semibold text-brand-orange hover:underline">
          Read the transcript
        </summary>
        <div
          className={`mt-4 space-y-3 text-sm leading-relaxed ${
            onDark ? "text-brand-taupe" : "text-brand-ink-mid"
          }`}
        >
          {transcript.map((line) => (
            <p key={line}>
              <RiscText onDark={onDark}>{line}</RiscText>
            </p>
          ))}
        </div>
      </details>
    </div>
  );
}

export function DemoSection({ demo }: { demo: Demo }) {
  return (
    <section id="demo" className="scroll-mt-24 bg-brand-cream py-20">
      <Container width="wide">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
            See It in Action
          </p>
          <h2 className="mt-3 font-display text-3xl text-brand-maroon sm:text-4xl">
            {demo.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-ink-mid">
            <RiscText>{demo.intro}</RiscText>
          </p>
          <DemoPlayer {...demo} className="mt-10" />
          <Link
            href="/tools/risc-manager"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-maroon hover:underline"
          >
            <RiscText>More about riscManager</RiscText>{" "}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
