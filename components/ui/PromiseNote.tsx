import Link from "next/link";

/** Always shown next to the promise. */
export default function PromiseNote() {
  return <>You pay Meta directly for the ads. <Link className="text-underline" href="/conditions">Conditions apply</Link>.</>;
}
