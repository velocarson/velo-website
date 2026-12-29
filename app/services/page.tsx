import Link from "next/link";
import { content } from "../content";
export const metadata = { title: "What we do" };
export default function Page(){return <section className="revival-section legacy-editorial"><div className="eyebrow">WHAT WE DO</div><h1>Six things we do for your practice.</h1><div className="program-list">{content.services.map((item,i)=><article key={item.title}><span>0{i+1}</span><div><h2>{item.title}</h2><p>{item.body}</p></div></article>)}</div><Link className="button" href="/#contact">Get your free Invisalign audit ↗</Link></section>}
