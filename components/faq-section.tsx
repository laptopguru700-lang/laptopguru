import { faqs } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function FaqSection() {
  return (
    <section className="faq-section section-pad" id="faqs">
      <Reveal className="container faq-inner">
        <div className="faq-intro">
          <p className="eyebrow"><span /> GOOD TO KNOW</p>
          <h2>
            A few things
            <br />
            you might <span>wonder.</span>
          </h2>
          <p>
            Check listed prices and opening hours, or call or WhatsApp the shop
            with your laptop model and repair question.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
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
