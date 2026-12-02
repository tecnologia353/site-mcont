import Image from "next/image";

/**
 * Foto que preenche o pai (que precisa ser `relative` e ter tamanho).
 * Sem `src`, mostra o espaço reservado escuro com o rótulo da pendência.
 */
export function Foto({
  src,
  alt,
  rotulo,
  sizes = "100vw",
  preload,
  className = "",
}: {
  src: string | null;
  alt: string;
  rotulo?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
  }
  return (
    <span className={`absolute inset-0 bg-[linear-gradient(160deg,#1f3a5a,#0d1b2a)] ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,rgba(127,184,230,.35),transparent_60%)]" />
      {rotulo && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[13px] font-semibold text-[#c9d3df]">
          {rotulo}
        </span>
      )}
    </span>
  );
}
