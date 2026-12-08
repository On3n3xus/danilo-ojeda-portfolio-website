export default function AIWork() {
  return (
    <section className="ai-work" id="ai-work" aria-labelledby="ai-work-title">
      <div className="container">
        <h2 id="ai-work-title">My AI work</h2>
        <article className="ai-feature" aria-labelledby="wyn-ai-title">
          <div>
            <h3 id="wyn-ai-title">WYN Intelligence</h3>
            <p>I designed and built AI workflows for WYN Group’s internal brokerage platform. A broker can start with a listing, prepare an offering memorandum draft, and review proposed follow-up before it goes out.</p>
          </div>
          <figure>
            <video controls playsInline preload="none" poster="/media/wyn-poster.jpg" width="2168" height="1080" aria-label="WYN Intelligence training walkthrough" aria-describedby="wyn-demo-caption">
              <source src="/media/wyn-walkthrough.mp4" type="video/mp4" />
              <track kind="captions" src="/media/wyn-walkthrough.vtt" srcLang="en" label="English" default />
            </video>
            <figcaption id="wyn-demo-caption">18-second training walkthrough using fictional property records.</figcaption>
          </figure>
        </article>
        <div className="ai-other-projects">
          <article>
            <h3>Neurospark Marketing</h3>
            <p>At Neurospark, I design AI agents for marketing teams. My work includes research and inquiry workflows that fit the tools a team already uses.</p>
            <a href="https://neurosparkmarketing.com/">Visit Neurospark Marketing</a>
          </article>
          <article>
            <h3>MicroCommit</h3>
            <p>I built an iOS habit app to explore AI coaching around small daily commitments. The app brings check-ins, challenges, and progress into one place.</p>
            <details>
              <summary>View the iOS walkthrough</summary>
              <video controls playsInline preload="none" width="1280" height="720" poster="/media/micro-poster.jpg" aria-label="MicroCommit iOS screenshot walkthrough" aria-describedby="micro-demo-caption">
                <source src="/media/microcommit-walkthrough.mp4" type="video/mp4" />
                <track kind="captions" src="/media/microcommit-walkthrough.vtt" srcLang="en" label="English" default />
              </video>
              <p className="ai-media-note" id="micro-demo-caption">21-second walkthrough made from screenshots of the iOS build.</p>
            </details>
          </article>
        </div>
      </div>
    </section>
  );
}
