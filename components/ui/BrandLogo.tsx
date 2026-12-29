import Image from "next/image";
import { site } from "@/app/site";
import { getLogo } from "@/lib/logo";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default async function BrandLogo() {
  const { file, width, height, version } = await getLogo();
  return <Image src={`${basePath}/branding/${file}?v=${version}`} alt={site.name} className="brand-logo" width={width} height={height} unoptimized priority />;
}
