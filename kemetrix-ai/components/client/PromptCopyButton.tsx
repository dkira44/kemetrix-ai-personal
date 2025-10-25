"use client";

import { useState } from "react";

interface PromptCopyButtonProps {
  text: string;
  className?: string;
}

export function PromptCopyButton({ text, className = "mt-2 text-xs underline" }: PromptCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <button
      className={className}
      onClick={handleCopy}
    >
      {copied ? "Copied!" : "Copy to clipboard"}
    </button>
  );
}
