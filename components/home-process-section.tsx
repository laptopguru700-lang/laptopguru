import Link from "next/link";
import { repairSteps } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function HomeProcessSection() {
  return (
    <section className="home-process-section section-pad">
      <div className="container">
        <Reveal className="process-heading">
          <p className="eyebrow"><span /> WHAT TO EXPECT</p>
          <h2>
            A simple place
            <br />
            <span>to start.</span>
          </h2>
          <p>
            No online booking needed. Start by telling the shop what is
            happening with your laptop.
          </p>
        </Reveal>
        <Reveal className="process-grid" delay={80}>
          {repairSteps.map((step) => (
            <article className="process-card" key={step.number}>
              <span className="process-number">{step.number}</span>
              <div className="process-rule" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </Reveal>
        <Link className="home-section-link" href="/how-it-works">
          See how it works <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
