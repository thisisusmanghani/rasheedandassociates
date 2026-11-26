import { Facebook } from "lucide-react";
import { site } from "@/lib/site";

// Sits directly above WhatsAppFloat (bottom-5 + h-14 + 0.75rem gap = 5.5rem).
export default function FacebookFloat() {
  return (
    <a
      href={site.facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit Rasheed & Associates on Facebook"
      className="fixed bottom-[5.5rem] right-5 z-[70] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_12px_30px_rgba(24,119,242,0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
    >
      <Facebook className="h-7 w-7" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      <span className="sr-only">Open Facebook page</span>
    </a>
  );
}
