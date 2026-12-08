import AsiaMallAccess from "./AsiaMallAccess";
import { inquiryEmail, ownerInquiry, tenantInquiry } from "../data/brokerageContact";

const studies = [
  {
    id: "burnsville-center",
    title: "Burnsville Center",
    audience: "Owners & investors",
    city: "Burnsville, MN",
    image: "/images/burnsville-study.webp",
    imageAlt: "Two levels of shops around the main concourse at Burnsville Center",
    takeaway: "Start with the income the mall earns today. Future value depends on which parcels an owner controls and when work can begin.",
    context: <>
      WYN Group and its partners acquired the main mall and much of its parking in 2023. Several anchor properties had separate owners. The city’s plan covers a broader stretch of County Road 42 and envisions a mix of housing, retail, and public space.{" "}
      <a href="https://www.wyngroup.com/projects/burnsville-center-redevelopment">WYN project brief</a>
      {" · "}<a href="https://www.burnsvillemn.gov/1978/Burnsville-Center-Village-Redevelopment">City redevelopment plan</a>
    </>,
    approach: "I’d start by estimating what the mall earns under existing leases. Then I’d map which parcels an owner controls and test what happens to cash flow if a construction phase starts a year late.",
    diligence: [
      "Check the rent roll against collections, lease expirations, and operating expenses.",
      "Identify who controls entrances, shared parking, and approvals for each phase.",
      "Price the work and carrying costs before counting income from a future tenant.",
    ],
    contact: "Discuss an investment property",
    email: ownerInquiry,
  },
  {
    id: "asia-mall",
    title: "Asia Mall",
    audience: "Tenants & operators",
    city: "Eden Prairie, MN",
    image: "/images/asia-mall-study.webp",
    imageAlt: "Aerial view of Asia Mall and its parking lot on Technology Drive",
    takeaway: "A grocery anchor brings shoppers inside. For a restaurant, the more useful count is how many pass its counter at mealtimes.",
    context: <>
      Investors converted the former Gander Mountain on Technology Drive into a destination for Asian groceries and dining. Marshall Nguyen was the project’s lead leasing agent at the time of its opening.{" "}
      <a href="https://www.wyngroup.com/post/asia-mall-sets-november-debut-in-eden-prairie">Opening coverage</a>
      {" · "}<a href="https://www.exploreminnesota.com/profile/asia-mall/32666">Explore Minnesota property profile</a>
    </>,
    approach: "For a restaurant, I’d walk from the parking lot to the proposed counter during weekday lunch and weekend dinner. I’d count who passes the door, make the same walk to competing counters, and compare those counts with the orders needed to cover costs.",
    diligence: [
      "Check whether shoppers can see the storefront from the grocery and main entrance.",
      "Confirm permitted uses, kitchen exhaust, grease handling, and the delivery route.",
      "Compare base rent, shared expenses, and the tenant’s build-out cost over the lease term.",
    ],
    contact: "Discuss a space requirement",
    email: tenantInquiry,
  },
  {
    id: "asia-village",
    title: "Asia Village",
    audience: "Owners & operators",
    city: "Blaine, MN",
    image: "/images/asia-village-study.webp",
    imageAlt: "Aerial view of the former Northtown Mall anchor that now houses Asia Village",
    imageCaption: "Northtown Mall before the conversion, 2023",
    takeaway: "How much of the grocery traffic reaches the dining room upstairs? I’d want to know before pricing a second-floor lease.",
    context: <>
      Asia Village is open in the former Becker Furniture Outlet at Northtown Mall in Blaine. Its directory places 8 Mart on the first floor and Spice &amp; Smoke BBQ &amp; Hot Pot on the second.{" "}
      <a href="https://www.blainemn.gov/3993/Asia-Village">City project record</a>
      {" · "}<a href="https://www.asiavillagemn.com/">Asia Village directory</a>
    </>,
    approach: "I’d visit at weekday lunch and weekend dinner. At each visit, I’d count who goes upstairs and who enters the restaurant, then compare those observations with the operator’s covers for the same hours.",
    diligence: [
      "Walk in from the mall and from the parking lot. From each entrance, note where a first-time visitor can see the upstairs dining options.",
      "Separate ordinary trading days from event days before estimating weekly sales.",
      "Compare projected sales with base rent, shared expenses, and the operator’s build-out costs.",
    ],
    contact: "Discuss a retail property",
    email: inquiryEmail("Twin Cities retail property inquiry"),
  },
];

export default function PropertyStudies() {
  return (
    <div className="study-grid">
      {studies.map((study) => (
        <article className="study-card" key={study.id} id={study.id} aria-labelledby={`${study.id}-title`}>
          <div className="study-mast">
            <div className="study-heading">
              <h3 id={`${study.id}-title`}>{study.title}</h3>
              <p className="study-meta"><span>{study.audience}</span><span>{study.city}</span></p>
            </div>
            {study.id === "asia-mall" ? (
              <AsiaMallAccess image={study.image} alt={study.imageAlt} />
            ) : (
              <figure className="study-image">
                <img src={study.image} alt={study.imageAlt} width="1120" height="700" />
                {study.imageCaption && <figcaption>{study.imageCaption}</figcaption>}
              </figure>
            )}
          </div>
          <div className="study-body">
            <p className="study-takeaway">{study.takeaway}</p>
            <details className="study-details">
              <summary><span className="study-read">Read property study</span><span className="study-close">Close property study</span><span className="sr-only"> for {study.title}</span></summary>
              <div className="study-notes">
                <p className="study-date">Public-source analysis · <time dateTime="2026-12-08">December 8, 2026</time></p>
                <h4>Property context</h4>
                <p>{study.context}</p>
                <h4>How I’d evaluate it</h4>
                <p>{study.approach}</p>
                <h4>What I’d verify</h4>
                <ul>{study.diligence.map((item) => <li key={item}>{item}</li>)}</ul>
                <a href={`#${study.id}`}>Direct link to this study</a>
              </div>
            </details>
            <a className="study-contact" href={study.email}>{study.contact}</a>
          </div>
        </article>
      ))}
    </div>
  );
}
