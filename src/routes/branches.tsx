import { createFileRoute } from "@tanstack/react-router";
import { MapPin, AlertTriangle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BRANCHES } from "@/lib/menu-data";
import { PageHero, Pending, Reveal, WA, TEL } from "@/components/site";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "Branches — Bawar Biryani Kabul" },
      { name: "description", content: "Bawar Biryani locations across Kabul. Call before visiting to confirm." },
      { property: "og:title", content: "Branches — Bawar Biryani" },
      { property: "og:description", content: "Bawar Biryani locations across Kabul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Branches,
});

function Branches() {
  const { tr } = useLang();
  return (
    <>
      <PageHero eyebrow={tr("Branches", "څانګې", "شعبات")} title={tr("Across Kabul", "په ټول کابل کې", "در سراسر کابل")} sub={tr("Branch details and hours are being confirmed. Please call or WhatsApp before visiting.", "د څانګو معلومات تاییدېږي. مخکې له تلو زنګ ووهئ.", "اطلاعات شعبات در حال تایید است. قبل از مراجعه تماس بگیرید.")} />
      <section className="sec sec-cream" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal><p className="bp-note-box">{tr("All branch information requires confirmation — please call before you visit.", "د ټولو څانګو معلومات تایید ته اړتیا لري — مخکې له تلو زنګ ووهئ.", "همه اطلاعات شعبات نیاز به تایید دارد — پیش از مراجعه تماس بگیرید.")}</p></Reveal>
          <div className="bp-grid">
            {BRANCHES.map((b, i) => {
              const closed = i === 5;
              return (
                <Reveal key={i} d={(i % 3) * 0.1}>
                  <div className={`bp-card ${closed ? "closed" : i === 0 ? "main" : ""}`} style={{ height: "100%" }}>
                    <div className="bp-top">
                      <span className="bp-num">0{i + 1}</span>
                      <MapPin />
                    </div>
                    <p className="bp-name disp">{tr(...b.n)}</p>
                    {b.note && <p className={`bp-note ${closed ? "warn" : ""}`}>{closed && <AlertTriangle />}{tr(...b.note)}</p>}
                    <div style={{ marginTop: 14 }}><Pending /></div>
                    <p className="bp-hours">{tr("Hours: to be confirmed", "وختونه: تایید ته اړتیا", "ساعات: نیاز به تایید")}</p>
                    <div className="bp-act">
                      <a href={TEL} className="call">{tr("Call", "زنګ", "تماس")}</a>
                      <a href={WA} target="_blank" rel="noreferrer" className="wa">WhatsApp</a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
