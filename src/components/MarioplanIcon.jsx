const ICON = "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/6a2c0a062145028d7a0f24fcb402b1fc_marioplan-icon-192.png";

export default function MarioplanIcon({ className = "" }) {
  return <img src={ICON} alt="Marioplan" width="192" height="192" className={`shrink-0 ${className}`} />;
}