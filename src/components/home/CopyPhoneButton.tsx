"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/providers/ToastContext";

export function CopyPhoneButton({ phone }: { phone: string }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      showToast("Numéro copié");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(phone);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold tracking-tight text-ink shadow-xs transition-all duration-200 hover:border-forest hover:text-forest active:scale-[0.97]"
    >
      {copied ? <Check className="h-4 w-4 text-earth" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span>{copied ? "Copié" : "Copier le numéro"}</span>
    </button>
  );
}
