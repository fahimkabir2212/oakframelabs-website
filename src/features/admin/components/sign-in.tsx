"use client";

import { useState } from "react";
import { CheckedForm } from "@/shared/components/checked-form";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { callApi } from "../call-api";
import { SendButton } from "./admin-form";
import { InputField, PasswordField } from "./fields";

type Step = "login" | "change" | "verify" | "forgot" | "reset";

const steps: Record<Step, { title: string; text?: string; button: string; path: string }> = {
  login: { title: "Sign in", button: "Sign in", path: "/api/auth/login" },
  change: {
    title: "Choose your own password",
    text: "It replaces the one from our email.",
    button: "Save and sign in",
    path: "/api/auth/change-password",
  },
  verify: {
    title: "Confirm your email",
    text: "Enter the code with 6 digits that we sent you.",
    button: "Confirm",
    path: "/api/auth/verify-email",
  },
  forgot: {
    title: "Forgot your password?",
    text: "Enter your email address. We’ll send you a code to set a new one.",
    button: "Send code",
    path: "/api/auth/forgot-password",
  },
  reset: {
    title: "Set a new password",
    text: "Enter the code with 6 digits from our email. It works for 10 minutes.",
    button: "Save password",
    path: "/api/auth/reset-password",
  },
};

const noAccess = "This account has no access to the admin panel.";

/** The page to open after signing in: only one of the panel. */
function nextPage() {
  const next = new URLSearchParams(window.location.search).get("next") ?? "";
  return /^\/admin(\/[\w/-]*)?$/.test(next) ? next : "/admin";
}

/** Client component: signing in, confirming the email address and setting a new password. */
export function SignIn() {
  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  /** The generated password, while they choose another. */
  const [tempPassword, setTempPassword] = useState("");
  const { title, text, button, path } = steps[step];
  const hasCode = step === "verify" || step === "reset";
  const isNewPassword = step === "change" || step === "reset";
  const newPasswordName = step === "change" ? "newPassword" : "password";

  async function handleSend(form: HTMLFormElement) {
    const fields = Object.fromEntries(new FormData(form));
    const body = { ...fields, email };
    const answer = await callApi(
      path,
      "POST",
      step === "change" ? { ...body, password: tempPassword } : body,
    );
    if (answer.user?.role === "ADMIN") {
      // A full page load, so that nothing from before signing in is left
      window.location.assign(nextPage());
      return;
    }
    if (answer.user) await callApi("/api/auth/logout", "POST");
    if (answer.user) return { error: noAccess };
    if (answer.code === "EMAIL_NOT_VERIFIED") {
      showToast(answer.error ?? "");
      setStep("verify");
      return;
    }
    if (answer.code === "NEW_PASSWORD_NEEDED") {
      setTempPassword(String(fields.password));
      setStep("change");
      return;
    }
    if (!answer.ok) return answer;
    showToast(answer.message ?? "");
    setStep(step === "forgot" ? "reset" : "login");
  }

  async function resend() {
    const path = step === "verify" ? "/api/auth/resend-code" : "/api/auth/forgot-password";
    const { ok, message, error } = await callApi(path, "POST", { email });
    showToast((ok ? message : error) ?? "", { failed: !ok });
  }

  return (
    <Card className="text-base [--card-spacing:--spacing(7)] **:data-[slot=input]:h-12 **:data-[slot=input]:px-3.5 **:data-[slot=input]:text-base **:data-[slot=input-group]:h-12 **:data-[slot=input-group-control]:h-full **:data-[slot=input-group-control]:px-3.5 **:data-[slot=input-group-control]:text-base">
      <CardHeader>
        <CardTitle className="text-2xl tracking-tight">
          <h1>{title}</h1>
        </CardTitle>
        {text && <CardDescription>{text}</CardDescription>}
      </CardHeader>
      <CardContent>
        {/* A new key empties the fields of the step before */}
        <CheckedForm key={step} className="grid gap-5" method="post" onSend={handleSend}>
          <InputField
            id="sign-in-email"
            label="Email"
            name="email"
            type="email"
            autoComplete="username"
            value={email}
            readOnly={hasCode || step === "change"}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          {hasCode && (
            <InputField
              id="sign-in-code"
              label="Code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              title="Enter the 6 digits from our email."
              maxLength={6}
              autoFocus
              required
            />
          )}
          {step === "login" && (
            <PasswordField
              id="sign-in-password"
              label="Password"
              name="password"
              autoComplete="current-password"
              required
            />
          )}
          {isNewPassword && (
            <>
              <PasswordField
                id="sign-in-new-password"
                label="New password, at least 10 characters"
                name={newPasswordName}
                autoComplete="new-password"
                minLength={10}
                maxLength={200}
                autoFocus={step === "change"}
                required
              />
              {/* Without a name, because only the browser compares it */}
              <PasswordField
                id="sign-in-confirm-password"
                label="Confirm password"
                data-repeats={newPasswordName}
                autoComplete="new-password"
                required
              />
            </>
          )}
          <SendButton className="h-12 w-full text-base">{button}</SendButton>
        </CheckedForm>
      </CardContent>
      <CardFooter className="justify-between">
        {step === "login" ? (
          <Button className="px-0" variant="link" onClick={() => setStep("forgot")}>
            Forgot password?
          </Button>
        ) : (
          <Button className="px-0" variant="link" onClick={() => setStep("login")}>
            Back to sign in
          </Button>
        )}
        {hasCode && (
          <Button className="px-0" variant="link" onClick={resend}>
            Send a new code
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
