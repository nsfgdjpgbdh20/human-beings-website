import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT_HREF } from "@/lib/site";
import { MagneticWrap, RevealBlock } from "@/components/motion-primitives";

export function CtaBand({
  title = "まずは、一つの業務から。",
  body = "いまの作業、使っているツール、困っていることを伺い、AIに任せられる範囲と、人が確認すべき点を一緒に整理します。まだ何を任せるか決まっていない段階でもご相談いただけます。",
  primaryLabel = "相談内容を送る",
  href = CONTACT_HREF,
  secondaryLabel,
  secondaryHref,
}: {
  title?: string;
  body?: string;
  primaryLabel?: string;
  href?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-ink text-white">
      {/* 繊細な背景グロー */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ai/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[#38c4f0]/10 blur-3xl"
      />
      <RevealBlock className="wrap relative z-10 grid gap-8 py-20 md:grid-cols-[1.25fr_1fr] md:items-end md:py-24">
        <div className="space-y-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-[#7fd8f5]">
            Get in Touch
          </p>
          <h2 id="cta-title" className="text-[1.85rem] font-bold leading-[1.4] sm:text-[2.45rem]">
            {title}
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.9] text-[#c9d2da] sm:text-base">{body}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <MagneticWrap className="w-full sm:w-auto">
              <Link href={href} className="btn-on-dark group w-full sm:w-auto">
                {primaryLabel}
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </MagneticWrap>
            {secondaryLabel && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-white/30 px-6 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white sm:w-auto"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
          <p className="text-[13px] text-[#9aa6b1]">通常1〜2営業日以内にメールでご返信します</p>
        </div>
      </RevealBlock>
    </section>
  );
}
