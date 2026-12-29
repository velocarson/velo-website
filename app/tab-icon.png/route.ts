import sharp from "sharp";
import { getIcon } from "@/lib/logo";

export const dynamic = "force-static";

/** The browser tab icon: the current logo centered on a navy square. */
export async function GET() {
  const { data } = await getIcon();
  const logo = await sharp(data, { density: 300 })
    .resize(172, 172, { fit: "contain", background: "#14213D00" })
    .png()
    .toBuffer();
  const icon = await sharp({ create: { width: 192, height: 192, channels: 4, background: "#14213D" } })
    .composite([{ input: logo }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(icon), { headers: { "Content-Type": "image/png" } });
}
