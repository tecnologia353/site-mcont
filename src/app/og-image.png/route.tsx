import { renderOgImage } from "@/components/seo/og-card";

/**
 * Cartão social (Open Graph e Twitter/X) gerado no build como /og-image.png.
 * Substitui opengraph-image/twitter-image, que na exportação estática virariam
 * arquivos sem extensão e seriam servidos com o tipo MIME errado pelo Plesk.
 */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage({ width: 1200, height: 630 });
}
