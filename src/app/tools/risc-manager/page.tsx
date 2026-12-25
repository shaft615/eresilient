import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaButton } from "@/components/cta-button";
import { RiscWordmark, RiscText } from "@/components/risc-wordmark";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "riscManager.com™ — 90-second overview",
  description:
    "Watch the 90-second riscManager overview. One workspace for the whole resilience program: risk assessment, business impact analysis, equipment mapping, continuity plans, threat monitoring, incident response, and exercises.",
  alternates: { canonical: `${SITE.url}/tools/risc-manager` },
};

const OVERVIEW_VIDEO = "/videos/riscmanager-overview.mp4";

// The narration, word for word. Doubles as the text alternative for the video,
// which carries no captions — keep it in step with the recording.
const transcript = [
  "Most resilience programs live in spreadsheets, binders, and someone's inbox. riscManager brings the whole program into one workspace.",
  "Open it, and you see exactly where you stand, site by site, and what to do next.",
  "Score the threats that matter at each location, and see your exposure at a glance.",
  "Business impact analysis captures what every department needs to recover, and how fast.",
  "Map critical equipment right on your site drawing, with replacement values and lead times.",
  "Continuity plans are generated from that analysis, not written from a blank page.",
  "Live threat monitoring checks weather and hazard alerts against every site, around the clock.",
  "When something happens, activate the plan and run the response from one console.",
  "Then prove it works, with guided tabletop exercises and after-action reports.",
  "Start simple, and grow as your program matures. riscManager meets your team where it is. See it at riscmanager.com.",
];

const supplyChain = [
  "Product-level recovery category (Can / Could / Cannot)",
  "Supply chain mapping: raw materials and semi-finished inputs to source",
  "Sole-source risk watch with mandatory mitigation plans",
  "Multi-tenant: each client gets an isolated workspace",
];

export default function RiscManagerPage() {
  return (
    <>
      {/* Hero + video */}
      <section className="relative overflow-hidden bg-brand-maroon text-brand-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(251,92,1,0.22) 0%, transparent 70%)",
          }}
        />
        <Container width="wide" className="relative py-20 sm:py-24">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange hover:underline"
          >
            <span aria-hidden>←</span> Tools
          </Link>

          <h1 className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            <RiscWordmark name="riscManager.com™" onDark />
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-taupe">
            One workspace for the whole resilience program. See it in 90
            seconds.
          </p>

          <video
            className="mt-10 aspect-video w-full max-w-5xl rounded-2xl border border-brand-paper/15 bg-black"
            controls
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            aria-label="riscManager 90-second overview"
          >
            <source src={OVERVIEW_VIDEO} type="video/mp4" />
            <a href={OVERVIEW_VIDEO}>Download the riscManager overview video</a>
          </video>

          <details className="mt-5 max-w-3xl">
            <summary className="cursor-pointer text-sm font-semibold text-brand-orange hover:underline">
              Read the transcript
            </summary>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-taupe">
              {transcript.map((line) => (
                <p key={line}>
                  <RiscText onDark>{line}</RiscText>
                </p>
              ))}
            </div>
          </details>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <CtaButton href={SITE.calendly} external>
              Join the waitlist
            </CtaButton>
            <CtaButton
              href="https://riscmanager.com"
              variant="ghost-on-dark"
              external
            >
              Visit riscmanager.com
            </CtaButton>
          </div>
        </Container>
      </section>

      {/* Supply chain */}
      <section className="section-warm py-20 sm:py-24">
        <Container width="narrow">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
            Risk Intelligent Supply Chain
          </p>
          <h2 className="mt-3 font-display text-3xl text-brand-maroon sm:text-4xl">
            Down to the raw material.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink-mid">
            Inventory every product by recovery posture, map suppliers down to
            raw materials, and surface sole-source dependencies with mitigation
            plans attached.
          </p>
          <ul className="mt-8 space-y-4">
            {supplyChain.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-xs font-bold text-brand-orange"
                >
                  ✓
                </span>
                <span className="text-base leading-relaxed text-brand-ink-mid">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
