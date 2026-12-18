import { Image } from "@/components/ui/image";
import { asset } from "@/lib/site";

const SRC = asset("images/hero-father-daughter.jpg");

// Mobile: tight crop on both faces on top. Tablet and up: right-anchored wide crop; the plain wall fades into the page behind the copy.
// From tablet up it bleeds to the right edge of the window, but never more than 6rem past the content column's right edge
// (the header's right edge), so on very wide or zoomed-out windows it stays with the page instead of pulling it off-center.
// Only then, when it stops short of the window, does its right edge get a soft fade.
export default function HeroImage() {
  return (
    <div className="absolute inset-x-0 top-0 h-[88vw] md:inset-y-0 md:left-[20%] md:right-[calc(1.5rem_-_min(max(0px,(100vw_-_72rem)/2)_+_1.5rem,6rem))] md:h-auto lg:left-[28%] xl:left-[32%]">
      <Image src={SRC} alt="A daughter rests her chin on her hand and smiles at her father as they sit together at his desk"
        className="h-full w-full object-cover object-[88%_100%] md:object-[100%_35%] brightness-[1.08] contrast-[0.94] saturate-[1.05]"
        fittingType="fill" focalPointX={0.7} focalPointY={0.35} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 via-20% to-transparent md:bg-gradient-to-r md:from-background md:from-0% md:via-background/20 md:via-50% md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-background/80 to-transparent min-[1296px]:block" />
    </div>
  );
}