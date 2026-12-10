import { Button } from "@/components/ui/button";
import panelsCSS from "./treatment-panels.css?raw";

export function TreatmentPanels({ facialUrl, bodyUrl }: { facialUrl: string; bodyUrl: string }) {
  return (
    <>
      <style>{panelsCSS}</style>
      <section className="treatment-panels" aria-label="Cuidados faciais e corporais">
        <div className="treatment-panel">
          <video src="/media/cuidados-faciais.mp4" poster="/media/cuidados-faciais.jpg" autoPlay loop muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
          <h2 className="treatment-panel-label">FACIAL</h2>
          <div className="treatment-panel-actions">
            <Button asChild variant="outline" className="treatment-panel-cta">
              <a href={facialUrl}>TRATAMENTOS FACIAIS</a>
            </Button>
          </div>
        </div>
        <div className="treatment-panel">
          <video src="/media/cuidados-corporais.mp4" poster="/media/cuidados-corporais.jpg" autoPlay loop muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
          <h2 className="treatment-panel-label">CORPORAL</h2>
          <div className="treatment-panel-actions">
            <Button asChild variant="outline" className="treatment-panel-cta">
              <a href={bodyUrl}>TRATAMENTOS CORPORAIS</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}