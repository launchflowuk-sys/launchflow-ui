import { FormEvent, useState } from "react";
import { Spinner, SuccessCheck } from "./Loaders";
import { OtpInput } from "./OtpInput";
import { ripple } from "./lib";

type Props = {
  title?: string;
  /** Send the code. Throw to show an error. */
  onEmail?: (email: string) => Promise<void> | void;
  /** Check the code. Return false to reject it. */
  onVerify?: (code: string) => Promise<boolean | void> | boolean | void;
  className?: string;
};

/** Passwordless sign-in in three animated steps: email, one-time code, success. You supply the two callbacks. */
export function SignInFlow({ title = "Sign in", onEmail, onVerify, className = "" }: Props) {
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const run = async (work: () => Promise<void>, fallback: string) => {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : fallback);
    } finally {
      setBusy(false);
    }
  };
  const sendCode = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await onEmail?.(email);
      setStep("code");
    }, "We couldn't send the code. Try again.");
  };
  const verify = (code: string) =>
    void run(async () => {
      if ((await onVerify?.(code)) === false) {
        setAttempt((n) => n + 1);
        throw new Error("That code didn't match. Try again.");
      }
      setStep("done");
    }, "We couldn't check the code. Try again.");

  return (
    <div className={`lf-signin ${className}`}>
      <div className="lf-step" key={step}>
        {step === "email" && (
          <form onSubmit={sendCode}>
            <h3>{title}</h3>
            <p>Enter your email and we'll send you a 6-digit code.</p>
            <label className="lf-field">
              <input type="email" required placeholder=" " autoComplete="email" value={email} disabled={busy} onChange={(e) => setEmail(e.target.value)} />
              <span>Email address</span>
            </label>
            <button className="lf-signin-btn" disabled={busy} onPointerDown={ripple}>
              {busy ? <Spinner size={20} label="Sending code" /> : "Continue"}
            </button>
          </form>
        )}
        {step === "code" && (
          <div>
            <h3>Check your email</h3>
            <p>We sent a 6-digit code to <b>{email}</b>.</p>
            <OtpInput key={attempt} autoFocus onComplete={verify} disabled={busy} invalid={!!error} />
            <div className="lf-signin-row">
              {busy ? <Spinner variant="dots" size={24} label="Checking code" /> : (
                <button type="button" className="lf-signin-link" onClick={() => { setError(""); setStep("email"); }}>
                  Use a different email
                </button>
              )}
            </div>
          </div>
        )}
        {step === "done" && (
          <div className="lf-signin-done">
            <SuccessCheck />
            <h3>You're in.</h3>
            <p>Signed in as <b>{email}</b>.</p>
          </div>
        )}
      </div>
      <p className="lf-signin-error" role="alert">{error}</p>
    </div>
  );
}
