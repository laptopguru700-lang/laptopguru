"use client";

import { FormEvent, useId, useState } from "react";
import { apiRequest } from "@/lib/api";

export function CustomerFeedbackForm() {
  const id = useId();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating || isSending) return;

    setIsSending(true);
    setStatusMessage("");
    try {
      const result = await apiRequest<{ message: string }>("/api/feedback", {
        method: "POST",
        body: JSON.stringify({ rating, comment: comment.trim() }),
      });
      setRating(0);
      setComment("");
      setStatusMessage(result.message);
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Feedback send nahi ho paaya.",
      );
      setStatusIsError(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="customer-feedback-form" onSubmit={submitFeedback}>
      <div className="customer-feedback-stars" role="group" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            className={value <= rating ? "is-selected" : ""}
            key={value}
            type="button"
            aria-label={`${value} out of 5 stars`}
            aria-pressed={rating === value}
            disabled={isSending}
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
        disabled={isSending}
        onChange={(event) => setComment(event.target.value)}
      />
      <button
        className={`customer-feedback-send${rating ? "" : " is-disabled"}`}
        type="submit"
        disabled={!rating || isSending}
      >
        {isSending ? "Sending..." : "Submit feedback"}
      </button>
      {statusMessage ? (
        <small
          className={`customer-feedback-note${statusIsError ? " is-error" : ""}`}
          role={statusIsError ? "alert" : "status"}
        >
          {statusMessage}
        </small>
      ) : (
        <small className="customer-feedback-note">
          Feedback is saved for the Laptop Guru team.
        </small>
      )}
    </form>
  );
}
