 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function HowItWorks() {
  return (
    <section className="sheet sheet--white how" id="how">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--left"
        data-obj="mark-black"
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
          d="M1560 120C1190 150 1010 370 1120 520S1430 540 1310 420 760 620 560 820 120 990-120 900"
          pathLength="1"
        ></path>
      </svg>
      {"\n      "}
      <div className="wrap">
        {"\n        "}
        <div className="head-row head-row--center">
          {"\n          "}
          <h2 className="h2 h2--center" data-split="">
            {"How a project with us runs."}
          </h2>
          {"\n          "}
          <p className="lead lead--center" data-fade="">
            {
              "Strategy, design, engineering and growth under one roof. We don't hand over a deliverable and disappear: every engagement is built around speed and measurable outcomes."
            }
          </p>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className="stepper">
          {"\n          "}
          <div className="stepper__pin">
            {"\n          "}
            <div className="stepper__stage">
              {"\n            "}
              {"\n            "}
              <div className="stage" data-stage="">
                {"\n              "}
                <div
                  className="vis is-active"
                  data-vis="0"
                  aria-hidden="true"
                ></div>
                {"\n              "}
                <div className="vis" data-vis="1" aria-hidden="true"></div>
                {"\n              "}
                <div className="vis" data-vis="2" aria-hidden="true"></div>
                {"\n              "}
                <div className="vis" data-vis="3" aria-hidden="true"></div>
                {"\n              "}
                <div className="vis" data-vis="4" aria-hidden="true"></div>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="stage__dots" aria-hidden="true">
                <i className="is-active"></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className="stepper__steps">
              {"\n            "}
              <article className="step" data-step="0">
                <span className="step__n">{"01"}</span>
                <h3>{"Audit, positioning and messaging"}</h3>
                <p>
                  {
                    "We start with your data. We audit your site, search and ads, find where buyers drop off, then sharpen your positioning and the words that sell it."
                  }
                </p>
              </article>
              {"\n            "}
              <article className="step" data-step="1">
                <span className="step__n">{"02"}</span>
                <h3>{"Brand, product and campaign design"}</h3>
                <p>
                  {
                    "Identity, interfaces and design systems, then the ads, social, motion and email built from them. Every screen and asset is designed around how your buyers decide."
                  }
                </p>
              </article>
              {"\n            "}
              <article className="step" data-step="2">
                <span className="step__n">{"03"}</span>
                <h3>{"Sites, SaaS and AI, built to scale"}</h3>
                <p>
                  {
                    "Websites, stores and landing pages on WordPress, Shopify, Webflow or Framer. MVPs, SaaS and AI products on React and Node. AI automations that plug into your existing stack. Shipped in weeks."
                  }
                </p>
              </article>
              {"\n            "}
              <article className="step" data-step="3">
                <span className="step__n">{"04"}</span>
                <h3>{"Launch, test and grow"}</h3>
                <p>
                  {
                    "We run your SEO, social and paid ads, A/B test what moves buyers, and track it all in analytics you can read. After launch, we keep your site fast, secure and up to date."
                  }
                </p>
              </article>
              {"\n            "}
              <article className="step" data-step="4">
                <span className="step__n">{"05"}</span>
                <h3>{"One team, direct access"}</h3>
                <p>
                  {
                    "Strategists, designers and developers in one Slack channel, with weekly strategy calls and daily updates. There is no account manager in between, so you talk to the people doing the work."
                  }
                </p>
                <a
                  className="btn btn--black"
                  href="https://thedesignocracy.com/contact/"
                  data-track="book_how"
                >
                  {"Talk to our team"}
                </a>
              </article>
              {"\n          "}
            </div>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
