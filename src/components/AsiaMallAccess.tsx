import { useState, type CSSProperties } from "react";
import "./asia-mall-access.css";

const stops = [
  {
    name: "Technology Drive driveway",
    label: "Driveway",
    x: 85.3,
    y: 86,
    note: "The driveway connects Technology Drive to the parking rows east of the building.",
  },
  {
    name: "Surface parking",
    label: "Parking",
    x: 62,
    y: 64,
    note: "Start in this row on a site visit. Check when the entrance sign first comes into view.",
  },
  {
    name: "Mall entrance",
    label: "Entrance",
    x: 44,
    y: 45,
    note: "Look for the red Asia Mall sign on the timber gable. From the doors, trace the remaining walk to the tenant’s counter.",
  },
];

export default function AsiaMallAccess({ image, alt }: { image: string; alt: string }) {
  const [activeStop, setActiveStop] = useState(0);

  return (
    <details className="access-study" id="asia-mall-access" onToggle={(event) => {
      if (!event.currentTarget.open) setActiveStop(0);
    }}>
      <summary aria-labelledby="access-toggle-label">
        <span className="study-image access-frame">
          <img className="access-cover" src={image} alt={alt} width="512" height="302" />
          <img className="access-map" src="/images/asia-mall-study.webp" alt="2023 overhead view of Asia Mall, its entrance, parking rows and Technology Drive driveway" width="1000" height="625" loading="lazy" />
          <span className="access-toggle" id="access-toggle-label">
            <span className="access-toggle-icon" aria-hidden="true" />
            <span className="access-show">Show site access</span>
            <span className="access-hide">Hide site access</span>
          </span>
          <span className="access-date" aria-hidden="true">2023 aerial</span>
          <span className="access-overlay" aria-hidden="true">
            {stops.map((stop, index) => (
              <span className="access-marker" key={stop.name} data-active={index === activeStop}
                style={{ left: `${stop.x}%`, top: `${stop.y}%`, "--stop-delay": `${index * 160}ms` } as CSSProperties}>
                <span className="access-number">{index + 1}</span>
                <span className="access-label">{stop.label}</span>
              </span>
            ))}
          </span>
        </span>
      </summary>
      <div className="access-guide">
        <h4>From the lot to the door</h4>
        <p>12160 Technology Drive, Eden Prairie</p>
        <ol>
          {stops.map((stop, index) => (
            <li key={stop.name}>
              <button type="button" className="access-step" aria-pressed={index === activeStop} onClick={() => setActiveStop(index)}>
                <span className="access-key" aria-hidden="true">{index + 1}</span>
                <span>{stop.name}</span>
              </button>
              <p>{stop.note}</p>
            </li>
          ))}
        </ol>
        <p className="access-sources">The 2023 aerial predates the 2024 parking expansion proposal. Confirm the walking route on site.{" "}
          <a href="https://rpbcwd.specialdistrict.org/files/51587940a/6f_2024-003_AsianMarketParking_20240422_packet.pdf#page=14">Site plan</a>
          {" · "}<a href="https://resources.finalsite.net/images/v1783359801/edenprorg/dohcdu8dqzjywsbyusru/Peoplefest_2026.pdf#page=15">Entrance photo</a>
        </p>
      </div>
    </details>
  );
}
