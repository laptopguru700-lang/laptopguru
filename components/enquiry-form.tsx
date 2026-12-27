"use client";

import { FormEvent, useState } from "react";
import { apiRequest } from "@/lib/api";

type EnquiryResponse = { message: string };

export function EnquiryForm() {
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      laptop_model: String(formData.get("laptop_model") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    setIsSending(true);
    setStatusMessage("");
    try {
      const result = await apiRequest<EnquiryResponse>("/api/enquiries", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      form.reset();
      setStatusMessage(result.message);
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Enquiry send nahi ho paayi.",
      );
      setStatusIsError(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={submitEnquiry}>
      <div className="enquiry-form-fields">
        <label>
          Your name
          <input
            autoComplete="name"
            maxLength={100}
            minLength={2}
            name="name"
            placeholder="Enter your name"
            required
          />
        </label>
        <label>
          Phone number
          <input
            autoComplete="tel"
            inputMode="tel"
            maxLength={24}
            minLength={7}
            name="phone"
            placeholder="Your contact number"
            required
          />
        </label>
        <label className="enquiry-model-field">
          Laptop model <span>(optional)</span>
          <input
            maxLength={120}
            name="laptop_model"
            placeholder="e.g. HP Pavilion 15"
          />
        </label>
        <label className="enquiry-message-field">
          How can we help?
          <textarea
            maxLength={2000}
            minLength={5}
            name="message"
            placeholder="Briefly describe the laptop issue"
            required
            rows={4}
          />
        </label>
      </div>
      <button className="enquiry-submit" type="submit" disabled={isSending}>
        {isSending ? "Sending..." : "Send repair enquiry"}
      </button>
      <small className="enquiry-privacy-note">
        Your contact details are saved so the shop can follow up about this enquiry.
      </small>
      {statusMessage && (
        <p
          className={`enquiry-status${statusIsError ? " is-error" : ""}`}
          role={statusIsError ? "alert" : "status"}
        >
          {statusMessage}
        </p>
      )}
    </form>
  );
}
