import { Image } from "@/components/ui/image";

const SRC = "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/35a3805832a82d6e4046ca7e7a7476fd_hero-father-daughter.jpg";

// Mobile: tight crop on both faces on top. Tablet and up: right-anchored wide crop; the plain wall fades into the page behind the copy.
// It sits inside the hero's content column, so from tablet up it ends at the same right edge as the header and page content.
export default function HeroImage() {
  return (
    <div className="absolute inset-x-0 top-0 h-[88vw] md:inset-y-0 md:left-auto md:right-6 md:h-auto md:w-[80%] lg:w-[72%] xl:w-[68%]">
      <Image src={SRC} alt="A daughter rests her chin on her hand and smiles at her father as they sit together at his desk"
        className="h-full w-full object-cover object-[88%_100%] md:object-[100%_35%] brightness-[1.08] contrast-[0.94] saturate-[1.05]"
        fittingType="fill" focalPointX={0.7} focalPointY={0.35} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 via-20% to-transparent md:bg-gradient-to-r md:from-background md:from-0% md:via-background/20 md:via-50% md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-background to-transparent md:block" />
    </div>
  );
}