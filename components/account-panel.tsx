"use client";

import { FormEvent, useEffect, useState } from "react";
import { ApiError, apiRequest } from "@/lib/api";

type Account = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  created_at: string;
};

type AccountResponse = { user: Account };
type AccountMode = "login" | "register";

export function AccountPanel() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [account, setAccount] = useState<Account | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);

  useEffect(() => {
    let isActive = true;
    apiRequest<AccountResponse>("/api/auth/me")
      .then((result) => {
        if (isActive) setAccount(result.user);
      })
      .catch((error: unknown) => {
        if (!isActive) return;
        if (error instanceof ApiError && error.status === 401) {
          setAccount(null);
          return;
        }
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Account details load nahi ho paaye.",
        );
        setStatusIsError(true);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  async function submitAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const registerPayload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };
    const loginPayload = {
      identifier: String(formData.get("identifier") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    setIsSubmitting(true);
    setStatusMessage("");
    try {
      const result = await apiRequest<AccountResponse>(
        mode === "register" ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          body: JSON.stringify(mode === "register" ? registerPayload : loginPayload),
        },
      );
      setAccount(result.user);
      setStatusMessage(
        mode === "register" ? "Account successfully created." : "Welcome back.",
      );
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Account request nahi ho paayi.",
      );
      setStatusIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function signOut() {
    setStatusMessage("");
    try {
      await apiRequest<{ message: string }>("/api/auth/logout", {
        method: "POST",
      });
      setAccount(null);
      setMode("login");
      setStatusMessage("You have been signed out.");
      setStatusIsError(false);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Sign out nahi ho paaya.",
      );
      setStatusIsError(true);
    }
  }

  return (
    <section className="account-panel">
      {isLoading ? (
        <p className="account-loading" role="status">Loading your account...</p>
      ) : account ? (
        <div className="account-profile">
          <span className="account-profile-mark" aria-hidden="true">LG</span>
          <p className="eyebrow"><span /> CUSTOMER ACCOUNT</p>
          <h2>Welcome, {account.name}</h2>
          <p className="account-profile-copy">
            Your Laptop Guru account is ready. Use the shop contact page for
            repair enquiries or call the team for help.
          </p>
          <dl>
            <div><dt>Phone</dt><dd>{account.phone}</dd></div>
            {account.email && (
              <div><dt>Email</dt><dd>{account.email}</dd></div>
            )}
          </dl>
          <button className="account-secondary-button" type="button" onClick={signOut}>
            Sign out
          </button>
        </div>
      ) : (
        <>
          <div className="account-panel-heading">
            <p className="eyebrow"><span /> LAPTOP GURU ACCOUNT</p>
            <h2>{mode === "login" ? "Welcome back." : "Create your account."}</h2>
            <p>
              {mode === "login"
                ? "Sign in with your phone number or registered email."
                : "Create a profile to sign in to Laptop Guru."}
            </p>
          </div>
          <div className="account-mode-switch" role="group" aria-label="Account action">
            <button
              className={mode === "login" ? "is-active" : ""}
              type="button"
              onClick={() => {
                setMode("login");
                setStatusMessage("");
              }}
            >
              Log in
            </button>
            <button
              className={mode === "register" ? "is-active" : ""}
              type="button"
              onClick={() => {
                setMode("register");
                setStatusMessage("");
              }}
            >
              Register
            </button>
          </div>
          <form className="account-form" onSubmit={submitAccount}>
            {mode === "register" ? (
              <>
                <label>
                  Full name
                  <input
                    autoComplete="name"
                    maxLength={100}
                    minLength={2}
                    name="name"
                    placeholder="Your name"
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
                    placeholder="Your phone number"
                    required
                  />
                </label>
                <label>
                  Email <span>(optional; also works for login)</span>
                  <input
                    autoComplete="email"
                    maxLength={254}
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </>
            ) : (
              <label>
                Phone number or email
                <input
                  autoComplete="username"
                  maxLength={254}
                  name="identifier"
                  placeholder="Phone number or registered email"
                  required
                />
              </label>
            )}
            <label>
              Password
              <input
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                minLength={mode === "register" ? 8 : 1}
                name="password"
                placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
                required
                type="password"
              />
            </label>
            <button className="account-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Please wait..."
                : mode === "login"
                  ? "Log in"
                  : "Create account"}
            </button>
          </form>
          {statusMessage && (
            <p
              className={`account-status${statusIsError ? " is-error" : ""}`}
              role={statusIsError ? "alert" : "status"}
            >
              {statusMessage}
            </p>
          )}
          <p className="account-privacy-note">
            Passwords are securely hashed. Email is optional and is not verified.
          </p>
        </>
      )}
      {account && statusMessage && (
        <p
          className={`account-status${statusIsError ? " is-error" : ""}`}
          role={statusIsError ? "alert" : "status"}
        >
          {statusMessage}
        </p>
      )}
    </section>
  );
}
