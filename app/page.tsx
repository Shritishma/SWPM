"use client";

import { FormEvent, useState } from "react";
import posthog from "posthog-js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SignupResult =
  | { status: "created"; position: number | null }
  | { status: "duplicate" };

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SignupResult | null>(null);

  function scrollToSignup() {
    const el = document.getElementById("signup");
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY,
        behavior: "smooth",
      });
    }
  }

  function handleCtaClick() {
    posthog.capture("waitlist_cta_clicked");
    scrollToSignup();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data as SignupResult);
      posthog.capture("waitlist_signup_completed", { status: data.status });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1 className="brand">QuadKitchen</h1>
          <p className="sub">
            QuadKitchen coordinates the cook your quad already shares. We
            coordinate menus and meal changes among the group, taking into
            account everyone&apos;s preferences — so no one person has to
            manage it alone.
          </p>
          <div className="row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCtaClick}
            >
              Join the waitlist
            </button>
          </div>
        </div>
      </section>

      <hr className="rule2" />

      <section className="benefits">
        <div className="wrap">
          <span className="kicker">Why quads use it</span>
          <div className="benefit">
            <p className="b-num">01</p>
            <div>
              <h2 className="b-title">Everyone gets a say</h2>
              <p className="b-copy">
                The whole menu goes to the whole group — no one person stuck
                chasing four people for approval.
              </p>
            </div>
          </div>
          <div className="benefit">
            <p className="b-num">02</p>
            <div>
              <h2 className="b-title">The cook always knows</h2>
              <p className="b-copy">
                What to make, and for how many. No missed messages, no
                guesswork, no last-minute surprises.
              </p>
            </div>
          </div>
          <div className="benefit">
            <p className="b-num">03</p>
            <div>
              <h2 className="b-title">Skip a meal in one tap</h2>
              <p className="b-copy">
                The cook finds out before they start cooking, not after — no
                wasted food, no wasted effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule2" />

      <section className="signup" id="signup">
        <div className="wrap">
          <span className="kicker">Get in</span>
          <h2 className="signup-title">
            Be first to run your quad on QuadKitchen.
          </h2>
          <p className="signup-note">
            Join the waitlist — we&apos;ll email you when your quad can sign
            up.
          </p>

          {result ? (
            <p className="signup-status">
              {result.status === "duplicate"
                ? "You're already on the list."
                : result.position !== null
                  ? `You're on the list. You are number ${result.position}.`
                  : "You're on the list."}
            </p>
          ) : (
            <form className="signup-form" onSubmit={handleSubmit} noValidate>
              <input
                className="input"
                type="email"
                placeholder="you@isb.edu"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Joining…" : "Join the waitlist"}
              </button>
              {error && (
                <p className="signup-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      <hr className="rule2" />

      <footer>
        <div className="wrap foot-row">
          <span>Built in Software Product Management, ISB</span>
          <span>Team Quad</span>
        </div>
      </footer>
    </>
  );
}
