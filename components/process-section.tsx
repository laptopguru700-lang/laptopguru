import { repairSteps } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function ProcessSection() {
  return (
    <section className="process-section section-pad" id="how-it-works">
      <div className="container">
        <Reveal className="process-heading">
          <p className="eyebrow"><span /> A SIMPLE WAY TO GET STARTED</p>
          <h2>From “what’s wrong?” to <span>what’s next.</span></h2>
          <p>
            Start with a quick conversation. We’ll help you find the right way
            to discuss your laptop repair.
          </p>
        </Reveal>
        <Reveal className="process-grid" delay={100}>
          {repairSteps.map((step) => (
            <article className="process-card" key={step.number}>
              <span className="process-number">{step.number}</span>
              <div className="process-rule" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
