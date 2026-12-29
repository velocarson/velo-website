import sharp from "sharp";
import { getIcon } from "@/lib/logo";

export const dynamic = "force-static";

/** The browser tab icon. A square image fills it; any other shape is centered on a navy square. */
export async function GET() {
  const { data, width, height } = await getIcon();
  const size = width === height ? 192 : 172;
  const logo = await sharp(data, { density: 300 })
    .resize(size, size, { fit: "contain", background: "#14213D00" })
    .png()
    .toBuffer();
  const icon = await sharp({ create: { width: 192, height: 192, channels: 4, background: "#14213D" } })
    .composite([{ input: logo }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(icon), { headers: { "Content-Type": "image/png" } });
}
