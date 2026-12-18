import { asset } from "@/lib/site";

export default function MarioplanIcon({ className = "" }) {
  return <img src={asset("icon-192.png")} alt="Marioplan" width="192" height="192" className={`shrink-0 ${className}`} />;
}
