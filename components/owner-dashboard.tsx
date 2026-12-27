"use client";

import { FormEvent, useState } from "react";
import { apiRequest, encodeBasicCredentials } from "@/lib/api";

type Submission = {
  id: number;
  kind: "enquiry" | "feedback";
  name: string | null;
  phone: string | null;
  laptop_model: string | null;
  message: string | null;
  rating: number | null;
  created_at: string;
  account_name: string | null;
  account_phone: string | null;
  account_email: string | null;
};

type SubmissionResponse = { submissions: Submission[] };

export function OwnerDashboard() {
  const [authorization, setAuthorization] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusIsError, setStatusIsError] = useState(false);

  async function signInOwner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;
    const nextAuthorization = encodeBasicCredentials(username, password);
    setIsLoading(true);
    setStatusMessage("");
    try {
      const result = await apiRequest<SubmissionResponse>(
        "/api/admin/submissions?limit=100",
        { headers: { Authorization: nextAuthorization } },
      );
      setSubmissions(result.submissions);
      setAuthorization(nextAuthorization);
      setUsername("");
      setPassword("");
      setStatusMessage(
        `${result.submissions.length} recent submission${result.submissions.length === 1 ? "" : "s"} loaded.`,
      );
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Owner access nahi ho paaya.",
      );
      setStatusIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  async function refreshSubmissions() {
    setIsLoading(true);
    setStatusMessage("");
    try {
      const result = await apiRequest<SubmissionResponse>(
        "/api/admin/submissions?limit=100",
        { headers: { Authorization: authorization } },
      );
      setSubmissions(result.submissions);
      setStatusMessage("Submissions refreshed.");
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Submissions load nahi huye.",
      );
      setStatusIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  function signOutOwner() {
    setAuthorization("");
    setSubmissions([]);
    setStatusMessage("");
  }

  return (
    <section className="owner-dashboard">
      <div className="owner-dashboard-heading">
        <p className="eyebrow"><span /> PRIVATE SHOP ACCESS</p>
        <h2>Owner dashboard</h2>
        <p>Sign in to review customer enquiries and shop feedback.</p>
      </div>
      {authorization ? (
        <>
          <div className="owner-dashboard-actions">
            <span>{submissions.length} recent submissions</span>
            <button type="button" onClick={refreshSubmissions} disabled={isLoading}>
              {isLoading ? "Loading..." : "Refresh"}
            </button>
            <button type="button" onClick={signOutOwner}>Sign out</button>
          </div>
          {submissions.length ? (
            <div className="owner-submissions">
              {submissions.map((submission) => (
                <article className="owner-submission" key={submission.id}>
                  <div className="owner-submission-topline">
                    <span className={`owner-submission-kind is-${submission.kind}`}>
                      {submission.kind === "enquiry" ? "Repair enquiry" : "Shop feedback"}
                    </span>
                    <time dateTime={submission.created_at}>
                      {new Date(submission.created_at).toLocaleString()}
                    </time>
                  </div>
                  {submission.name && <h3>{submission.name}</h3>}
                  {submission.phone && <p>Phone: {submission.phone}</p>}
                  {submission.laptop_model && <p>Model: {submission.laptop_model}</p>}
                  {submission.rating && <p>Rating: {"★".repeat(submission.rating)}</p>}
                  {submission.message && <p className="owner-submission-message">{submission.message}</p>}
                  {submission.account_name && (
                    <small>
                      Account: {submission.account_name}
                      {submission.account_phone ? ` · ${submission.account_phone}` : ""}
                      {submission.account_email ? ` · ${submission.account_email}` : ""}
                    </small>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="owner-empty-state">No enquiries or feedback have been submitted yet.</p>
          )}
        </>
      ) : (
        <form className="account-form owner-login-form" onSubmit={signInOwner}>
          <label>
            Owner username
            <input
              autoComplete="username"
              name="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </label>
          <label>
            Owner password
            <input
              autoComplete="current-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="account-submit" type="submit" disabled={isLoading}>
            {isLoading ? "Checking..." : "Sign in to dashboard"}
          </button>
        </form>
      )}
      {statusMessage && (
        <p
          className={`account-status${statusIsError ? " is-error" : ""}`}
          role={statusIsError ? "alert" : "status"}
        >
          {statusMessage}
        </p>
      )}
      <p className="account-privacy-note">
        Customer contact details are visible only after owner authentication.
      </p>
    </section>
  );
}
