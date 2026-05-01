function PerspectiveCard({
  type,
  color,
  border,
  points,
  header,
}: {
  type: "Pro" | "Con";
  color: string;
  border: string;
  points: string[];
  header?: string;
}) {
  const isPro = type === "Pro";
  const title = header ? `${isPro ? "✔" : "✖"} ${header}` : isPro ? "✔ Advantages" : "✖ Concerns";
  
  return (
    <div
      className={`
        relative rounded-2xl p-5 border backdrop-blur-xl
        bg-linear-to-br ${color} ${border}
        transition-all duration-300 hover:scale-[1.02]
      `}
    >
      <h3 className="text-white font-medium text-sm mb-3">
        {title}
      </h3>

      <ul className="pr-2 scrollbar-hide">
        {points.map((point, i) => (
          <li key={i} className="text-[15px] leading-7 text-white/72 mb-2">
            {point}
          </li>
        ))}
      </ul>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-[#0a0a0a] to-transparent" />
    </div>
  );
}

export default PerspectiveCard;