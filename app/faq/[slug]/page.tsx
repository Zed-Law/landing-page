import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogCta } from "@/components/BlogCta";
import { AuthorByline } from "@/components/AuthorByline";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  FAQ_AUTHOR_SLUG,
  faqTopics,
  getFaqTopic,
  getSiblingTopics,
} from "@/data/faqs";
import { getAuthor } from "@/sanity";

// Every topic lives in data/faqs.ts, so the full set is known at build time.
// Anything else is a 404 rather than an on-demand render.
export const dynamicParams = false;

const SITE_URL = "https://zed.law";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return faqTopics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const topic = getFaqTopic(slug);
  if (!topic) return {};
  return {
    title: `${topic.title} FAQs | Zed Law`,
    description: topic.intro,
    alternates: { canonical: `/faq/${slug}` },
  };
}

export default async function FaqPage({ params }: Params) {
  const { slug } = await params;
  const topic = getFaqTopic(slug);
  if (!topic) notFound();

  const siblings = getSiblingTopics(topic);
  const author = await getAuthor(FAQ_AUTHOR_SLUG);

  // FAQPage structured data. Google no longer shows FAQ rich results, so this
  // is here for parsers and AI answer engines rather than search snippets.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    name: `${topic.title} FAQs`,
    description: topic.intro,
    url: `${SITE_URL}/faq/${slug}`,
    mainEntity: topic.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
    publisher: { "@type": "Organization", name: "Zed Law", url: SITE_URL },
  };

  return (
    <>
      <Navbar forceSolid offHome />
      <main className="flex-1 px-5 pb-24 pt-10 sm:pt-14">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-muted">
              <li>
                <Link href="/#services" className="transition-colors hover:text-ink">
                  ← Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>{topic.category}</li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {topic.title}
              </li>
            </ol>
          </nav>

          <header className="mt-6">
            <p className="text-xs font-medium uppercase tracking-wider text-gold-deep">
              {topic.category}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {topic.title}
            </h1>
            <p className="mt-5 text-[1.0625rem] leading-8 text-body">{topic.intro}</p>
          </header>

          <FaqAccordion faqs={topic.faqs} />

          {siblings.length > 0 ? (
            <section className="mt-14">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                More on {topic.category}
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-[1.0625rem] leading-8 text-body marker:text-gold-deep">
                {siblings.map((s) => (
                  <li key={s.slug} className="pl-1">
                    <Link
                      href={`/faq/${s.slug}`}
                      className="font-medium text-gold-deep underline decoration-gold/40 underline-offset-2 transition-colors hover:text-ink"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <AuthorByline author={author} />

          <BlogCta />

          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            This page is general information, not legal advice. It does not take
            into account your circumstances and you should not act on it without
            speaking to a lawyer. The law changes, and while we keep these pages
            current, rules and figures can move before we update them. For advice
            on your situation, book a call.
          </p>

          {/* JSON-LD is data, not executable code, so a native <script> is right
              here (next/script is for loading JS). */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
