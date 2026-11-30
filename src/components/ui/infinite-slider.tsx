/**
 * Faixa que rola sem fim (como o Infinite Slider do Motion Primitives).
 * O conteúdo é duplicado; a segunda cópia fica escondida dos leitores de tela.
 * Para ao passar o mouse.
 */
export function InfiniteSlider({
  children,
  duracao = 40,
  className = "",
}: {
  children: React.ReactNode;
  duracao?: number;
  className?: string;
}) {
  return (
    <div className={`group mascara-lados overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-rolar group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${duracao}s` }}
      >
        <div className="flex">{children}</div>
        <div className="flex" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
