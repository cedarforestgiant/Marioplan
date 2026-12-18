import { Drop, HandCircle, INK, Lines, Note, Sheet } from "@/components/how/papers/parts";

const LAB_ROWS = [["09-ENE", "18"], ["14-MAY", "52"], ["02-JUL", "61"], ["10-SEP", "70"]];

// Continuous-feed printer paper: pale green bars, perforated tractor strips with sprocket holes.
const GREEN_BAR = "repeating-linear-gradient(to bottom, rgb(214 236 218 / 0.8) 0 21px, transparent 21px 42px)";
const HOLES = "radial-gradient(circle, hsl(var(--background)) 0 3.4px, rgb(15 27 45 / 0.22) 3.5px 4.2px, transparent 4.3px)";
const STRIP = { backgroundImage: HOLES, backgroundSize: "20px 21px", backgroundPosition: "center 3px" };

// Impact-printed ribbon ink: monospace caps, slightly faded and doubled.
const DOT = {
  fontFamily: "var(--font-mono)",
  color: "rgb(48 48 66 / 0.85)",
  textShadow: "0.4px 0.2px 0 rgb(48 48 66 / 0.45)",
  letterSpacing: "0.05em",
};

// A paperclip slid over the sheet's top edge. The whole wire is drawn behind the sheet, so only what sticks
// out above the edge shows; the outer loops, which lie on the front of the paper, are drawn again on top.
const CLIP_WIRE = "M9 36 V12 a4.5 4.5 0 0 1 9 0 V46 a7.5 7.5 0 0 1 -15 0 V9 a9 9 0 0 1 18 0 V30";
const CLIP_FRONT = "M18 14 V46 a7.5 7.5 0 0 1 -15 0 V14";
function Paperclip({ front = false }) {
  return (
    <svg className={`absolute -top-3.5 left-1.5 h-14 w-6 overflow-visible ${front ? "drop-shadow-[0_1px_0.5px_rgba(15,27,45,0.25)]" : ""}`}
      viewBox="0 0 24 56" aria-hidden="true">
      <path d={front ? CLIP_FRONT : CLIP_WIRE} fill="none" stroke="hsl(215 16% 62%)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// A made-up patient portal wordmark, in the style of the portals hospitals print from (not any real brand).
function PortalMark() {
  return (
    <div className="flex items-center gap-1.5 pl-7">
      <svg className="h-[18px] w-[18px]" viewBox="0 0 18 18" aria-hidden="true">
        <rect width="18" height="18" rx="4.5" fill="#1d6fb8" />
        <path d="M9 13.6 C 5 11 3.6 9.2 3.6 7.2 a2.7 2.7 0 0 1 5.4 -0.9 a2.7 2.7 0 0 1 5.4 0.9 C 14.4 9.2 13 11 9 13.6 Z" fill="#fff" />
      </svg>
      <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#1d6fb8]">My<span className="font-normal">Care</span></span>
    </div>
  );
}

// Two ordinary records behind; on top, the outside lab printout the insurer never saw.
export default function GatherRecords({ active, still }) {
  const p = { active, still };
  return (
    <>
      <Drop {...p} from={{ y: 30, x: -30, opacity: 0 }}>
        <Sheet className="p-5 font-care" style={{ left: 4, top: 12, width: 226, height: 280, transform: "rotate(-6deg)" }}>
          <div className="text-[13.5px] font-medium">Hematology consult note</div>
          <Lines className="mt-4" widths={[94, 88, 70, 92, 58, 84, 76]} />
        </Sheet>
      </Drop>

      <Drop {...p} delay={0.1} from={{ y: 30, x: 30, opacity: 0 }}>
        <Sheet className="p-5 font-care" style={{ left: 212, top: 24, width: 222, height: 280, transform: "rotate(5deg)" }}
          behind={<Paperclip />} attached={<Paperclip front />}>
          <PortalMark />
          <div className="mt-2 text-[13.5px] font-medium">After Visit Summary</div>
          <Lines className="mt-4" widths={[90, 94, 82, 88, 60, 86, 72]} />
        </Sheet>
      </Drop>

      <Drop {...p} delay={0.22} from={{ y: 50, opacity: 0 }}>
        <Sheet className="rounded-none bg-[#fdfdf7]" style={{ left: 40, top: 118, width: 360, height: 340, transform: "rotate(-1.5deg)" }}>
          <div className="absolute inset-0" style={{ backgroundImage: GREEN_BAR }} aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 w-[22px] border-r border-dashed border-foreground/20" style={STRIP} aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 w-[22px] border-l border-dashed border-foreground/20" style={STRIP} aria-hidden="true" />

          <div className="relative px-[38px] pt-[13px] text-[11px] uppercase leading-[21px]" style={DOT}>
            <div className="flex justify-between"><span>Laboratorio clinico de Santiago</span><span>Pag 1</span></div>
            <div className="flex justify-between"><span>Paciente ********</span><span>Inf 0418</span></div>
            <div className="mt-[21px]">
              <HandCircle {...p} delay={0.9}><span>Recuento de plaquetas</span></HandCircle>
            </div>
            <div className="mt-[21px] flex w-[140px] justify-between"><span>Fecha</span><span>x10e9/L</span></div>
            {LAB_ROWS.map(([d, v]) => (
              <div key={d} className="flex w-[140px] justify-between"><span>{d}</span><span>{v}</span></div>
            ))}
            <div className="mt-[21px]">*** Fin del informe ***</div>
          </div>

          <Note {...p} delay={1.5} className="left-[228px] top-[62px] rotate-[-5deg] text-[17px] leading-[1.05]">
            <svg className="absolute -left-[22px] top-[10px] h-4 w-5 overflow-visible" viewBox="0 0 20 16" aria-hidden="true">
              <path d="M19 6 C 13 4, 8 5, 2 9 M2 9 L8 3 M2 9 L9 12" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            relevant foreign<br />medical records<br />improve<br />the appeal!
          </Note>
        </Sheet>
      </Drop>
    </>
  );
}
