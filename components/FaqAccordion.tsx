"use client";

import * as React from "react";
import type { Faq } from "@/data/faqs";

// FAQ list for /faq/[slug]. Borrows the homepage ServicesSchedule treatment:
// ruled rows, hover tint, plus that rotates to a cross, and a grid-rows
// collapse. Each question opens independently. Answers stay in the DOM when
// collapsed so the full text is in the server-rendered HTML.
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mt-10 border-b border-line">
      {faqs.map((faq, i) => (
        <FaqItem key={faq.question} faq={faq} id={`faq-answer-${i}`} />
      ))}
    </div>
  );
}

function FaqItem({ faq, id }: { faq: Faq; id: string }) {
  const [isOpen, setOpen] = React.useState(false);

  return (
    <div className="group border-t border-line transition-colors duration-200 hover:border-ink/40">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setOpen(!isOpen)}
          className="flex w-full cursor-pointer items-baseline gap-4 py-4 text-left sm:py-5"
        >
          <span className="text-lg font-bold text-ink transition-colors duration-200 group-hover:text-accent-deep sm:text-xl">
            {faq.question}
          </span>
          <span
            className={`ml-auto shrink-0 self-center text-muted transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? "rotate-45" : ""
            }`}
            aria-hidden
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <line x1="7" y1="1.5" x2="7" y2="12.5" />
              <line x1="1.5" y1="7" x2="12.5" y2="7" />
            </svg>
          </span>
        </button>
      </h3>

      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-[1.0625rem] leading-8 text-body">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}
