/**
 * Luz em movimento ao fundo (inspirada no Soft Aurora do React Bits).
 * "clara" para o topo, "noite" para as faixas escuras. Só CSS, sem custo de JS.
 */
const camadas = {
  clara: [
    "left-[40%] top-[5%] h-[55%] w-[45%] bg-[radial-gradient(circle,rgba(127,184,230,.55),transparent_70%)]",
    "left-[62%] top-[30%] h-[45%] w-[38%] bg-[radial-gradient(circle,rgba(0,128,200,.28),transparent_70%)] [animation-duration:24s]",
    "left-[20%] top-[45%] h-[35%] w-[30%] bg-[radial-gradient(circle,rgba(244,208,154,.35),transparent_70%)] [animation-duration:28s]",
  ],
  noite: [
    "left-0 top-0 h-[60%] w-[55%] bg-[radial-gradient(circle,#003064,transparent_70%)] mix-blend-screen",
    "left-[50%] top-[10%] h-[55%] w-[45%] bg-[radial-gradient(circle,rgba(0,128,200,.75),transparent_70%)] mix-blend-screen [animation-duration:24s]",
    "left-[30%] top-[40%] h-[40%] w-[35%] bg-[radial-gradient(circle,rgba(127,184,230,.45),transparent_70%)] mix-blend-screen [animation-duration:28s]",
  ],
};

export function Aurora({ tom = "clara" }: { tom?: "clara" | "noite" }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-[25%] z-0 blur-[70px]">
        {camadas[tom].map((c, i) => (
          <span key={i} className={`absolute animate-flutuar rounded-full ${c}`} />
        ))}
      </div>
      <div aria-hidden="true" className="grao z-[1]" />
    </>
  );
}
