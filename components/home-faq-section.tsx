import Link from "next/link";
import { faqs } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function HomeFaqSection() {
  return (
    <section className="home-faq-section section-pad">
      <Reveal className="container home-faq-inner">
        <div className="home-faq-heading">
          <p className="eyebrow"><span /> BEFORE YOU VISIT</p>
          <h2>
            A few useful
            <br />
            <span>answers.</span>
          </h2>
          <Link className="home-section-link" href="/faqs">
            Browse all FAQs <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="faq-list">
          {faqs.slice(0, 3).map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary>
                <span>{faq.question}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
