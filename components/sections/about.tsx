"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Brain, Layers, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { AnimatedCounter } from "@/components/animated-counter";
import { SITE, STATS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const FOCUS = [
  {
    icon: Brain,
    title: "The AI Layer",
    body: "RAG assistants over documents and business data, LLM integration, and the plumbing that makes a model's answers dependable.",
  },
  {
    icon: Layers,
    title: "Full-Stack Delivery",
    body: "Production features across web and mobile, from backend architecture and APIs down to considered, fast interfaces.",
  },
  {
    icon: Rocket,
    title: "Built Carefully",
    body: "Access control, grounded answers, graceful failure states: the details that separate a prototype from a usable product.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-36">
      {/* Ambient cinematic glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{ background: "color-mix(in oklch, var(--brand-blue), transparent 90%)" }}
      />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="ABOUT"
          title="I build the AI layer, then wrap it in a product people enjoy using."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I&apos;m an applied AI engineer with a full-stack background: RAG assistants, LLM
                integration, and AI-powered SaaS applications. My final year team project was a
                multimodal RAG assistant handling document, voice, and image queries, and I&apos;ve
                since built, on my own, an AI WhatsApp assistant, a restaurant chat concierge, a
                marketplace with an AI listing helper, and a resume-analysis tool.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Professionally, I have 1.5 years of building software for real clients. At NexTek I
                own the backend architecture and database design of a multi-tenant CRM with 100+
                permissions and five user roles, and I implemented a GPT-4o assistant that answers
                questions about live business data within each user&apos;s permissions. Before that,
                at Evolisyss, I shipped 30+ screens across web and mobile for a service
                marketplace. Based in Karachi, Pakistan, and a CS graduate of Bahria University, I
                work with teams and founders worldwide, on-site or remote.
              </p>
            </Reveal>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={0.1 + i * 0.08}>
                  <div className="rounded-2xl border border-border/70 bg-muted/20 px-3 py-5 text-center transition-colors hover:border-primary/30">
                    <div className="flex h-8 items-center justify-center sm:h-10">
                      <div
                        className={cn(
                          "font-display font-semibold text-primary",
                          stat.isText ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
                        )}
                      >
                        {stat.isText ? stat.isText : <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Clean portrait — back in its original spot */}
          <Reveal delay={0.2} className="mx-auto w-full max-w-sm lg:-mt-8">
            <TiltCard className="rounded-3xl border border-border/70 bg-muted/20 p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[linear-gradient(160deg,color-mix(in_oklch,var(--brand-teal),transparent_85%),color-mix(in_oklch,var(--brand-blue),transparent_90%))]">
                <Image
                  src="/profile.png"
                  alt={`${SITE.name}, ${SITE.role}`}
                  fill
                  sizes="(min-width: 1024px) 384px, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Focus-area cards */}
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {FOCUS.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="group relative flex gap-4 overflow-hidden rounded-2xl border border-border/60 bg-muted/15 p-5 transition-colors hover:border-primary/35"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <f.icon className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-base font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
