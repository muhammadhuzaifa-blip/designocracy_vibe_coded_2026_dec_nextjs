 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Faq() {
  return (
    <section className="sheet sheet--white faq" id="faq">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--left"
        data-obj="sphere-chrome"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <svg
        className="ribbon ribbon--y"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        data-ribbon=""
      >
        <path
          d="M-120 780C290 920 520 650 760 600S1110 760 1210 520 1310 110 1560 70"
          pathLength="1"
        ></path>
      </svg>
      {"\n      "}
      <div className="wrap faq__grid">
        {"\n        "}
        <div className="faq__intro">
          {"\n          "}
          <h2 className="h2" data-split="">
            {"The questions we hear before every project."}
          </h2>
          {"\n          "}
          <p className="lead" data-fade="">
            {"Still unsure? Talk to the people who'd do the work."}
          </p>
          {"\n          "}
          <a
            className="btn btn--black"
            href="https://thedesignocracy.com/contact/"
            data-fade=""
            data-track="book_faq"
          >
            {"Talk to our team"}
          </a>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="faq__list">
          {"\n          "}
          <details className="qa" open={true}>
            <summary>
              {
                "We tried a freelancer, a template or AI. Why would this be different?"
              }
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Because one team owns the copy, design and build. Most sites stall in the gaps between a writer, a designer and a developer. Ours are made together by people who sit side by side, with a project manager keeping it moving."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"How much does it cost?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Most projects are a one-time price set by the scope, with a fixed quote before work starts. For ongoing work, subscriptions start at $499 a month and are priced on the services you choose. "
                }
                <a
                  href="https://thedesignocracy.com/pricing/"
                  data-track="pricing_faq"
                >
                  {"See all plans ↗"}
                </a>
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"Our launch is in a few weeks. Is that enough time?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Usually, yes. Tell us the date upfront and we will be honest about what is feasible, then plan the work backwards from it. We don't overpromise, and 98% of our projects ship on time or early."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"How fast will we see work?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Turnaround starts at 24 hours. Most design requests take one to three business days. Development work varies by scope, but you get a clear timeline before it starts."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"Can you keep the parts of our site that already work?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Yes. We start with what your site does today, keep the pages and copy that convert, and fix what doesn't. A full rebuild is never the default."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"Do we need a full rebrand to get a new site?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "No. If your brand works, we design within it. If it's holding you back, we'll say so, and a refresh can run as part of the same project."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"Do you write the copy, or do we?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "We do. Copywriters work alongside the designers and developers, so the words and the design are made together."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"We're not in the same country. How do we work together?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "We work with clients across the US, Middle East and Southeast Asia, with regular video calls in every engagement. If you are in Jakarta, Dubai or the US, in-person is an option too."
                }
              </p>
            </div>
          </details>
          {"\n          "}
          <details className="qa">
            <summary>
              {"Who is this best for?"}
              <i aria-hidden="true"></i>
            </summary>
            <div className="qa__a">
              <p>
                {
                  "Growth-stage brands, funded startups and established businesses that need design and development done fast, without hiring in-house or managing a slow agency."
                }
              </p>
            </div>
          </details>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
