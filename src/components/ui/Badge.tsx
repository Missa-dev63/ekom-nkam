export function Badge({
  children,
  tone = "sand",
}: {
  children: React.ReactNode;
  tone?: "sand" | "leaf" | "earth";
}) {
  const tones = {
    sand: "border-ink/15 bg-sand text-forest",
    leaf: "border-forest/20 bg-forest/10 text-forest",
    earth: "border-earth/25 bg-cream text-earth",
  };
  return (
    <span
      className={`inline-flex border px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
