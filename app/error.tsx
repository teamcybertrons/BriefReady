"use client";
import { BlurFade } from "../components/ui/blur-fade";
export default function ErrorScreen({reset}:{reset:()=>void}) {
  return <BlurFade as="main" className="shell"><h1>Workspace unavailable</h1><p>BriefReady could not display this workspace.</p><button className="primary" onClick={reset}>Try again</button></BlurFade>;
}