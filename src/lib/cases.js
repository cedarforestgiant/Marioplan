// Registry of the demo's simulated cases.
import { CASE, CONNECTIONS, SOURCES, NEW_SOURCE_IDS } from "@/lib/caseData";
import { INTRO, TURNS } from "@/lib/demoScript";
import { EPO_CASE, EPO_SOURCES, EPO_NEW_SOURCE_IDS } from "@/lib/epoData";
import { EPO_INTRO, EPO_TURNS } from "@/lib/epoScript";

export const CASES = {
  promacta: {
    id: "promacta",
    path: "/demo",
    title: "Dad's Promacta appeal",
    label: "Promacta",
    sub: "Low platelets (ITP)",
    kase: CASE,
    intro: INTRO,
    turns: TURNS,
    endText: "Case approved.",
    finish: "/dashboard",
    panel: {
      objection: "Preferred over Alvaiz / Doptelet not shown",
      total: 5,
      connections: CONNECTIONS,
      newSources: NEW_SOURCE_IDS.map((id) => SOURCES[id].short),
      hasOutcome: true,
    },
  },
  epo: {
    id: "epo",
    path: "/demo/epoetin-beta",
    title: "Dad's Mircera request",
    label: "Mircera (epoetin beta)",
    sub: "Anemia of kidney disease",
    kase: EPO_CASE,
    intro: EPO_INTRO,
    turns: EPO_TURNS,
    endText: "Brief ready for Dr. Cho and Priya Nair.",
    panel: {
      objection: EPO_CASE.objectionShort,
      total: 3,
      connections: ["UCSF MyChart"],
      newSources: EPO_NEW_SOURCE_IDS.map((id) => EPO_SOURCES[id].short),
      showModel: true,
    },
  },
};