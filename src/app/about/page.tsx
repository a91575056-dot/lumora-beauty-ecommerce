import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import SectionReveal from "@/components/ui/section-reveal";
import { brandStory, brandValues, founder } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn the story and values behind LUMORA Beauty.",
};

const milestones = [
  { year: "2021", detail: "LUMORA launched with 4 skincare essentials and sold out in 3 weeks." },
  { year: "2023", detail: "Introduced complexion-first makeup with 40-shade Soft Focus Foundation." },
  { year: "2025", detail: "Expanded into 12 countries with a growing community of glow enthusiasts." },
];

export default function AboutPage() {
  return (
    <div className="section-padding space-y-8">
      <SectionReveal className="mx-auto w-full max-w-[1240px] rounded-[2rem] border border-lumora-brown/10 bg-white/88 p-6 sm:p-9">
        <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">About LUMORA</p>
        <h1 className="mt-2 font-display text-5xl leading-tight sm:text-6xl">Where Science Meets Soft Glam</h1>
      </SectionReveal>

      <div className="mx-auto grid w-full max-w-[1240px] gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <SectionReveal className="soft-card space-y-4 rounded-[1.6rem] p-5 sm:p-7">
          {brandStory.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-lumora-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </SectionReveal>

        <SectionReveal delay={0.1} className="soft-card overflow-hidden rounded-[1.6rem]">
          <div className="relative h-80 sm:h-96">
            <Image
              src={founder.image}
              alt={founder.name}
              fill
              className="object-cover object-[50%_18%] sm:object-[50%_16%]"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <div className="space-y-2 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-lumora-muted">Founder</p>
            <p className="font-display text-2xl">{founder.name}</p>
            <p className="text-sm text-lumora-muted">{founder.title}</p>
            <p className="text-sm text-lumora-brown">“{founder.quote}”</p>
          </div>
        </SectionReveal>
      </div>

      <SectionReveal className="mx-auto w-full max-w-[1240px] space-y-4">
        <h2 className="font-display text-4xl">Our Values</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {brandValues.map((value) => (
            <article key={value.title} className="soft-card rounded-[1.4rem] p-5">
              <span className="inline-flex rounded-full bg-lumora-rose/25 p-2 text-lumora-brown">
                <CheckCircle2 size={17} />
              </span>
              <h3 className="mt-3 font-display text-2xl">{value.title}</h3>
              <p className="mt-2 text-sm text-lumora-muted">{value.detail}</p>
            </article>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="mx-auto w-full max-w-[1240px] rounded-[1.8rem] border border-lumora-brown/10 bg-white/88 p-5 sm:p-7">
        <h2 className="font-display text-4xl">Journey</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {milestones.map((milestone) => (
            <article key={milestone.year} className="rounded-2xl border border-lumora-brown/10 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-lumora-muted">{milestone.year}</p>
              <p className="mt-2 text-sm text-lumora-brown">{milestone.detail}</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </div>
  );
}
