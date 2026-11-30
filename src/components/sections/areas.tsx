import { areas } from "@/content/site";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

export function Areas() {
  return (
    <div aria-label="Áreas atendidas" role="region" className="border-y border-borda bg-white py-5">
      <InfiniteSlider duracao={36}>
        {areas.map((a) => (
          <span key={a} className="flex items-center gap-7 whitespace-nowrap pr-7 text-[15px] font-semibold text-marinho after:h-1.5 after:w-1.5 after:rounded-full after:bg-azul after:content-['']">
            {a}
          </span>
        ))}
      </InfiniteSlider>
    </div>
  );
}
