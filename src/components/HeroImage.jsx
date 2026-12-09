import { Image } from "@/components/ui/image";

const SRC = "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/9057cde190fa51fef2971d922ca24d2b_hero-family.jpeg";

// Portrait crop on top for mobile, wide crop on the right for tablet and up; fades into the page behind the copy.
export default function HeroImage() {
  return (
    <div className="absolute inset-x-0 top-0 h-[62%] md:inset-y-0 md:left-auto md:h-auto md:w-[68%] lg:w-[64%]" aria-hidden={false}>
      <Image src={SRC} alt="A daughter gently embraces her father as she helps him at his home computer"
        className="h-full w-full object-cover object-[62%_30%]" fittingType="fill" focalPointX={0.6} focalPointY={0.3} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent md:bg-gradient-to-r md:from-background md:via-background/25 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}