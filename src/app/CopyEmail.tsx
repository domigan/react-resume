"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy failed. Select the address instead.");
    }
  };

  return (
    <>
      <button type="button" className="copy-email" onClick={copy}>Copy email</button>
      <span className="copy-status" role="status">{status}</span>
    </>
  );
}
