import { cn } from "@/lib/utils";

/** Mac-style window traffic lights — warm gold / copper to match the site */
export function MacDots({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-1.5", className)}
    >
      <span className="size-2.5 rounded-full bg-[#C9A227] shadow-[0_0_8px_rgba(201,162,39,0.45)]" />
      <span className="size-2.5 rounded-full bg-[#E0B84A] shadow-[0_0_8px_rgba(224,184,74,0.4)]" />
      <span className="size-2.5 rounded-full bg-[#F0C85A] shadow-[0_0_8px_rgba(240,200,90,0.35)]" />
    </div>
  );
}
