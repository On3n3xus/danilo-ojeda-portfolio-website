export default function AIWork() {
  return (
    <section className="ai-work" id="ai-work" aria-labelledby="ai-work-title">
      <div className="container">
        <h1 id="ai-work-title">My AI work</h1>
        <article className="ai-feature" aria-labelledby="wyn-ai-title">
          <div>
            <h2 id="wyn-ai-title">WYN Intelligence</h2>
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
            <h2>Neurospark Marketing</h2>
            <p>At Neurospark, I design AI agents for marketing teams. My work includes research and inquiry workflows that fit the tools a team already uses.</p>
            <a href="https://neurosparkmarketing.com/">Visit Neurospark Marketing</a>
          </article>
          <article>
            <h2>MicroCommit</h2>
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
          <article id="miguel-closes">
            <h2>Miguel Closes</h2>
            <p>I worked on Miguel Lopez’s English and Spanish website for Twin Cities homebuyers and sellers. Visitors can estimate a monthly mortgage payment or ask Miguel to value their home.</p>
            <a href="https://www.miguelcloses.com/">Visit Miguel Closes</a>
          </article>
          <article id="cortez-landscaping">
            <h2>Cortez Landscaping</h2>
            <p>I used AI-assisted photo enhancement to bring out details in the crew’s finished stonework and planting. Homeowners can browse the project gallery and request an estimate.</p>
            <a href="https://www.cortezlandscapingmn.com/">Visit Cortez Landscaping</a>
          </article>
        </div>
      </div>
    </section>
  );
}
