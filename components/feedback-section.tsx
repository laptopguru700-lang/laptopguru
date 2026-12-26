import { CustomerFeedbackForm } from "./customer-feedback-form";
import { Reveal } from "./reveal";

export function FeedbackSection() {
  return (
    <section className="customer-feedback-section section-pad" id="feedback">
      <Reveal className="container customer-feedback-inner">
        <div className="customer-feedback-copy">
          <p className="eyebrow"><span /> CUSTOMER FEEDBACK</p>
          <h2>
            How was your
            <br />
            <span>experience?</span>
          </h2>
          <p>
            Visited Laptop Guru? Rate your experience at the shop and share a
            comment directly with our team.
          </p>
        </div>
        <div className="customer-feedback-card">
          <h3>Rate your visit</h3>
          <p>Your feedback helps us improve.</p>
          <CustomerFeedbackForm subject="shop" />
        </div>
      </Reveal>
    </section>
  );
}
