import { ArrowRight } from "lucide-react";
import { LABS_URL } from "@/lib/config";

/* Labs "launching soon" stripe bar — sits above the navbar, same
 * diagonal-stripe band as sorcery-labs.com. */
export function TopBanner() {
  return (
    <div className="stripe-topbar">
      Bioinformatics Studio is launching soon
      <a
        href={`${LABS_URL}/pricing`}
        target="_blank"
        rel="noreferrer"
        className="ml-2 inline-flex items-center gap-1 font-medium text-[#13110e] underline decoration-[#13110e]/40 underline-offset-4 transition-colors hover:decoration-[#13110e] dark:text-[#f5f2ea] dark:decoration-[#f5f2ea]/40 dark:hover:decoration-[#f5f2ea]"
      >
        Request a demo
        <ArrowRight className="size-3" />
      </a>
    </div>
  );
}
