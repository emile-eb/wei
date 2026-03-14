import { theme } from "@/lib/theme";

export default function LanternGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 20% 30%, ${theme.colors.lantern}1f, transparent 65%)`,
      }}
    />
  );
}
