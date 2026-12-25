"use client";

import { useState } from "react";
import { showToast } from "@/shared/components/toasts";
import { callApi } from "../call-api";
import { ActionButton } from "./action-button";

/** Client component: for when an invitation got lost. */
export function InviteAgain({ id }: { id: string }) {
  const [busy, setBusy] = useState(false);

  async function invite() {
    setBusy(true);
    const { ok, message, error } = await callApi(`/api/admin/team/${id}/invitation`, "POST");
    setBusy(false);
    showToast((ok ? message : error) ?? "", { failed: !ok });
  }

  return (
    <ActionButton tone="quiet" onClick={invite} disabled={busy}>
      {busy ? "Sending…" : "Invite again"}
    </ActionButton>
  );
}
