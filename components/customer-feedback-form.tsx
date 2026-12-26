"use client";

import { useId, useState } from "react";
import { site } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";

export function CustomerFeedbackForm({
  subject,
}: {
  subject: "shop" | "chat";
}) {
  const id = useId();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const subjectText =
    subject === "shop" ? "my experience at Laptop Guru" : "the Laptop Guru website chat";
  const message = [
    `Hello Laptop Guru, I’d like to share feedback about ${subjectText}.`,
    `Rating: ${rating}/5 stars`,
    comment.trim() ? `Feedback: ${comment.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const whatsappBase = site.whatsapp.href.split("?")[0];
  const feedbackUrl =
    rating > 0
      ? `${whatsappBase}?text=${encodeURIComponent(message)}`
      : undefined;

  return (
    <div className="customer-feedback-form">
      <div className="customer-feedback-stars" role="group" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            className={value <= rating ? "is-selected" : ""}
            key={value}
            type="button"
            aria-label={`${value} out of 5 stars`}
            aria-pressed={rating === value}
            onClick={() => setRating(value)}
          >
            ★
          </button>
        ))}
      </div>
      <label htmlFor={`${id}-comment`}>Comment (optional)</label>
      <textarea
        id={`${id}-comment`}
        maxLength={400}
        placeholder="Tell us about your experience"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
      />
      <a
        className={`customer-feedback-send${rating ? "" : " is-disabled"}`}
        href={feedbackUrl}
        target="_blank"
        rel="noreferrer"
        aria-disabled={!rating}
        onClick={(event) => {
          if (!rating) event.preventDefault();
        }}
      >
        <WhatsAppIcon />
        Continue on WhatsApp
      </a>
      <small className="customer-feedback-note">
        WhatsApp will open with your rating. Press Send there to share it.
      </small>
    </div>
  );
}
