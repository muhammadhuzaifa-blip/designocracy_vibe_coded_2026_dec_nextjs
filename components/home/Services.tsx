/* eslint-disable @next/next/no-img-element -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Services() {
  return (
    <section className="sheet sheet--white tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-white" id="services">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--left"
        data-obj="sphere-chrome"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <div className="stack" data-stack="">
          {"\n          "}
          <div className="stack__pin">
            {"\n            "}
            <div className="head-row">
              {"\n              "}
              <h2 className="h2 tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance" data-split="">
                {"Every discipline you need, in one team with one process."}
              </h2>
              {"\n              "}
              <div className="head-row__side" data-fade="">
                {"\n                "}
                <p className="lead tw:max-w-[46ch] tw:text-[clamp(18px,1.4vw,21px)] tw:text-[var(--muted)] tw:text-pretty">
                  {
                    "Design, engineering, strategy and AI, built to work together so nothing falls through the cracks."
                  }
                </p>
                {"\n                "}
                <a className="btn btn--yellow tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--yellow)] tw:text-[var(--ink)] tw:hover:bg-[#ffd43b]" href="services/">
                  {"See all services"}
                </a>
                {"\n              "}
              </div>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="stack__deck">
              {"\n          "}
              <article className="svc svc--paper" data-stack-card="">
                {"\n            "}
                <div className="svc__body">
                  {"\n              "}
                  <span className="svc__n">{"01"}</span>
                  {"\n              "}
                  <h3>
                    <a className="svc__link" href="services/design/">
                      {"Design"}
                    </a>
                  </h3>
                  {"\n              "}
                  <p className="svc__lead">
                    {
                      "Brands, products and campaign creative, designed around how your buyers decide."
                    }
                  </p>
                  {"\n              "}
                  <ul className="tags">
                    {"\n                "}
                    <li>
                      <a href="services/design/branding/">{"Brand Identity"}</a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/ui-ux/">
                        {"UI/UX & Product Design"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/design-systems/">
                        {"Design Systems"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/ad-creative/">{"Ad Creative"}</a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/social-media-creative/">
                        {"Social Media Creative"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/motion-design-video/">
                        {"Motion Design & Video"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/email-design/">
                        {"Email Design"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/presentation-design/">
                        {"Pitch & Presentation Decks"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/ebooks-and-report-design/">
                        {"Ebooks & Reports"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/print-design/">
                        {"Print Design"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/merchandise-design-packaging/">
                        {"Packaging & Merchandise"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/design/illustration/">
                        {"Illustration"}
                      </a>
                    </li>
                    {"\n              "}
                  </ul>
                  {"\n            "}
                </div>
                {"\n            "}
                {"\n            "}
                <div className="svc__art art-design" aria-hidden="true">
                  {"\n              "}
                  <div className="ad__frame">
                    {"\n                "}
                    <span className="ad__label">{"Pilathon · Home"}</span>
                    {"\n                "}
                    <img
                      src="/assets/remote-images/5934b19ee8ed-Rectangle-3714-3-768x401.webp"
                      width="768"
                      height="401"
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    {"\n                "}
                    <span className="ad__sel">
                      <i></i>
                      <i></i>
                      <i></i>
                      <i></i>
                      <em>{"1440 × 751"}</em>
                    </span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className="ad__type">
                    <b>{"Aa"}</b>
                    <span>
                      {"Display"}
                      <br />
                      {"Semibold"}
                    </span>
                  </div>
                  {"\n              "}
                  <div className="ad__swatches">
                    <i style={{ "--c": "#FCC80C" } as React.CSSProperties}></i>
                    <i style={{ "--c": "#0a0a0a" } as React.CSSProperties}></i>
                    <i style={{ "--c": "#151515" } as React.CSSProperties}></i>
                    <i style={{ "--c": "#858585" } as React.CSSProperties}></i>
                    <i style={{ "--c": "#ffffff" } as React.CSSProperties}></i>
                  </div>
                  {"\n              "}
                  <div className="ad__comp">
                    <span className="ad__btn">{"Book a class"}</span>
                    <span className="ad__chip">{"Component"}</span>
                  </div>
                  {"\n              "}
                  <span className="cursor cursor--a">
                    <svg viewBox="0 0 16 16">
                      <path d="M1 1l5.5 14 2-6 6-2z"></path>
                    </svg>
                    <b>{"You"}</b>
                  </span>
                  {"\n              "}
                  <span className="cursor cursor--b">
                    <svg viewBox="0 0 16 16">
                      <path d="M1 1l5.5 14 2-6 6-2z"></path>
                    </svg>
                    <b>{"Designocracy"}</b>
                  </span>
                  {"\n            "}
                </div>
                {"\n          "}
              </article>
              {"\n\n          "}
              <article className="svc svc--yellow" data-stack-card="">
                {"\n            "}
                <div className="svc__body">
                  {"\n              "}
                  <span className="svc__n">{"02"}</span>
                  {"\n              "}
                  <h3>
                    <a className="svc__link" href="services/engineering/">
                      {"Engineering"}
                    </a>
                  </h3>
                  {"\n              "}
                  <p className="svc__lead">
                    {
                      "Sites, stores, apps and SaaS, built on the stack that fits and shipped in weeks."
                    }
                  </p>
                  {"\n              "}
                  <ul className="tags">
                    {"\n                "}
                    <li>
                      <a href="services/engineering/web-design-development/">
                        {"Web Design & Development"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/landing-pages/">
                        {"Landing Pages"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/wordpress/">
                        {"WordPress"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/shopify/">{"Shopify"}</a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/ecommerce-web-design-and-development/">
                        {"Ecommerce Development"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/webflow-framer/">
                        {"Webflow & Framer"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/custom-web-apps/">
                        {"Custom Web Apps"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/saas-development/">
                        {"SaaS Development"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/mvp-development/">
                        {"MVP Development"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/mobile-app-development/">
                        {"Mobile App Development"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/engineering/website-care/">
                        {"Website Care & Speed"}
                      </a>
                    </li>
                    {"\n              "}
                  </ul>
                  {"\n            "}
                </div>
                {"\n            "}
                {"\n            "}
                <div className="svc__art art-dev" aria-hidden="true">
                  {"\n              "}
                  <div className="art-stage" data-art="dev">
                    {"\n                "}
                    <div className="dv__pf">
                      <i className="dv__pill" data-pill=""></i>
                      <span data-pf="">{"WordPress"}</span>
                      <span data-pf="">{"Shopify"}</span>
                      <span data-pf="">{"Webflow"}</span>
                      <span data-pf="">{"React"}</span>
                    </div>
                    {"\n                "}
                    <div className="dv__win" data-win="">
                      {"\n                  "}
                      <div className="dv__url">
                        <i></i>
                        <i></i>
                        <i></i>
                        <span>{"futurehumans.com"}</span>
                        <b data-size="">{"1440px"}</b>
                      </div>
                      {"\n                  "}
                      <div className="dv__site">
                        {"\n                    "}
                        <div className="ws ws--nav" data-ws="">
                          <span className="sn__logo"></span>
                          <span className="sn__links">
                            <i></i>
                            <i></i>
                            <i></i>
                          </span>
                          <span className="sn__btn">{"Book"}</span>
                        </div>
                        {"\n                    "}
                        <div className="sh">
                          {"\n                      "}
                          <div className="sh__copy">
                            {"\n                        "}
                            <div className="ws ws--h" data-ws="">
                              <b className="sh__h">
                                <span>{"Future"}</span> <span>{"ready"}</span>{" "}
                                <span>{"brands."}</span>
                              </b>
                            </div>
                            {"\n                        "}
                            <div className="ws ws--p" data-ws="">
                              <i></i>
                              <i></i>
                            </div>
                            {"\n                        "}
                            <div className="ws ws--btn" data-ws="">
                              <span className="sh__btn">{"Shop now →"}</span>
                            </div>
                            {"\n                      "}
                          </div>
                          {"\n                      "}
                          <div className="ws ws--img" data-ws="">
                            <img
                              src="/assets/remote-images/b88de45bb3b8-Rectangle-3758-768x401.webp"
                              width="768"
                              height="401"
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          {"\n                    "}
                        </div>
                        {"\n                    "}
                        <div className="sc">
                          {"\n                      "}
                          <div className="ws ws--card" data-ws="">
                            <img
                              src="/assets/remote-images/f6261481e33d-Rectangle-3752-768x401.webp"
                              width="768"
                              height="401"
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                            <i></i>
                            <b>{"$49"}</b>
                          </div>
                          {"\n                      "}
                          <div className="ws ws--card" data-ws="">
                            <img
                              src="/assets/remote-images/3bef711b3dee-Rectangle-3754-768x401.webp"
                              width="768"
                              height="401"
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                            <i></i>
                            <b>{"$64"}</b>
                          </div>
                          {"\n                      "}
                          <div className="ws ws--card" data-ws="">
                            <img
                              src="/assets/remote-images/d93ac08b0de5-Rectangle-3755-768x401.webp"
                              width="768"
                              height="401"
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                            <i></i>
                            <b>{"$38"}</b>
                          </div>
                          {"\n                    "}
                        </div>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <span className="dv__handle" data-handle=""></span>
                      {"\n                  "}
                      <div className="dv__live" data-live="">
                        <span className="dv__ok">{"✓"}</span>
                        {"Live"}
                      </div>
                      {"\n                  "}
                      <div className="dv__burst" data-burst=""></div>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <div className="dv__lh" data-lh="">
                      {"\n                  "}
                      <span className="dv__lh-t">{"Lighthouse"}</span>
                      {"\n                  "}
                      <div className="dv__rings">
                        <div className="lh-ring">
                          <svg viewBox="0 0 48 48">
                            <circle cx="24" cy="24" r="20"></circle>
                            <circle
                              className="lh-ring__arc"
                              cx="24"
                              cy="24"
                              r="20"
                              pathLength="100"
                            ></circle>
                          </svg>
                          <b data-n="100">{"0"}</b>
                          <span>{"Performance"}</span>
                        </div>
                        <div className="lh-ring">
                          <svg viewBox="0 0 48 48">
                            <circle cx="24" cy="24" r="20"></circle>
                            <circle
                              className="lh-ring__arc"
                              cx="24"
                              cy="24"
                              r="20"
                              pathLength="100"
                            ></circle>
                          </svg>
                          <b data-n="100">{"0"}</b>
                          <span>{"Accessibility"}</span>
                        </div>
                        <div className="lh-ring">
                          <svg viewBox="0 0 48 48">
                            <circle cx="24" cy="24" r="20"></circle>
                            <circle
                              className="lh-ring__arc"
                              cx="24"
                              cy="24"
                              r="20"
                              pathLength="100"
                            ></circle>
                          </svg>
                          <b data-n="98">{"0"}</b>
                          <span>{"Best practice"}</span>
                        </div>
                        <div className="lh-ring">
                          <svg viewBox="0 0 48 48">
                            <circle cx="24" cy="24" r="20"></circle>
                            <circle
                              className="lh-ring__arc"
                              cx="24"
                              cy="24"
                              r="20"
                              pathLength="100"
                            ></circle>
                          </svg>
                          <b data-n="100">{"0"}</b>
                          <span>{"SEO"}</span>
                        </div>
                      </div>
                      {"\n                  "}
                      <div className="dv__load">
                        <span>{"Load time"}</span>
                        <b>
                          <em data-load="">{"4.2"}</em>
                          {"s"}
                        </b>
                      </div>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <div className="dv__weeks">
                      {"\n                  "}
                      <div className="dv__track">
                        <b data-wfill=""></b>
                      </div>
                      {"\n                  "}
                      <span data-wk="">
                        {"Wk 1 "}
                        <em>{"Design"}</em>
                      </span>
                      <span data-wk="">
                        {"Wk 2 "}
                        <em>{"Build"}</em>
                      </span>
                      <span data-wk="">
                        {"Wk 3 "}
                        <em>{"Test"}</em>
                      </span>
                      <span data-wk="">
                        {"Wk 4 "}
                        <em>{"Launch"}</em>
                      </span>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <span className="dv__cursor" data-cursor="">
                      <svg viewBox="0 0 16 16">
                        <path d="M1 1l5.5 14 2-6 6-2z"></path>
                      </svg>
                    </span>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </article>
              {"\n\n          "}
              <article className="svc svc--black" data-stack-card="">
                {"\n            "}
                <div className="svc__body">
                  {"\n              "}
                  <span className="svc__n">{"03"}</span>
                  {"\n              "}
                  <h3>
                    <a className="svc__link" href="services/strategy/">
                      {"Strategy"}
                    </a>
                  </h3>
                  {"\n              "}
                  <p className="svc__lead">
                    {
                      "Positioning, search, ads and conversion, planned from your data, then measured."
                    }
                  </p>
                  {"\n              "}
                  <ul className="tags">
                    {"\n                "}
                    <li>
                      <a href="services/strategy/brand-strategy/">
                        {"Brand Strategy & Positioning"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/messaging-copywriting/">
                        {"Messaging & Copywriting"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/conversion-rate-optimisation/">
                        {"Conversion Rate Optimisation"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/seo-services/">
                        {"SEO Services"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/social-media-marketing/">
                        {"Social Media Marketing"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/paid-ads-management/">
                        {"Paid Ads Management"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/concept-creation/">
                        {"Campaign Concepts"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/strategy/analytics-tracking/">
                        {"Analytics & Tracking"}
                      </a>
                    </li>
                    {"\n              "}
                  </ul>
                  {"\n            "}
                </div>
                {"\n            "}
                {"\n            "}
                <div className="svc__art art-strat" aria-hidden="true">
                  {"\n              "}
                  <div className="art-stage" data-art="strat">
                    {"\n                "}
                    <div className="st__kpis">
                      {"\n                  "}
                      <div className="st__kpi">
                        <span>{"Organic traffic"}</span>
                        <b>
                          {"+"}
                          <em data-count="214">{"0"}</em>
                          {"%"}
                        </b>
                      </div>
                      {"\n                  "}
                      <div className="st__kpi">
                        <span>{"Qualified leads"}</span>
                        <b>
                          <em data-count="3.1" data-dec="1">
                            {"0"}
                          </em>
                          {"x"}
                        </b>
                      </div>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <div className="st__rank">
                      {"\n                  "}
                      <span>{"“web design agency”"}</span>
                      {"\n                  "}
                      <b>
                        {"#"}
                        <em data-rank="">{"18"}</em>
                      </b>
                      <i className="st__up">{"▲"}</i>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <svg className="st__chart" viewBox="0 0 520 200">
                      {"\n                  "}
                      <defs>
                        <linearGradient
                          id="st-fill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0"
                            stop-color="#FCC80C"
                            stop-opacity=".32"
                          ></stop>
                          <stop
                            offset="1"
                            stop-color="#FCC80C"
                            stop-opacity="0"
                          ></stop>
                        </linearGradient>
                      </defs>
                      {"\n                  "}
                      <g className="st__bars" data-bars=""></g>
                      {"\n                  "}
                      <path
                        className="st__area"
                        data-area=""
                        d="M0 178 C40 176 70 170 104 162 S170 150 210 134 S280 112 320 96 S420 44 520 18 L520 200 L0 200Z"
                        fill="url(#st-fill)"
                      ></path>
                      {"\n                  "}
                      <path
                        className="st__line"
                        data-line=""
                        d="M0 178 C40 176 70 170 104 162 S170 150 210 134 S280 112 320 96 S420 44 520 18"
                      ></path>
                      {"\n                  "}
                      <g data-pins=""></g>
                      {"\n                  "}
                      <g className="st__head" data-head="">
                        <circle r="13" className="st__halo"></circle>
                        <circle r="6"></circle>
                      </g>
                      {"\n                "}
                    </svg>
                    {"\n                "}
                    <div className="st__tip" data-tip="">
                      <b data-tip-n="">{"0"}</b>
                      {" visits / wk"}
                    </div>
                    {"\n                "}
                    <div className="st__posts" data-posts="">
                      {"\n                  "}
                      <img
                        src="/assets/remote-images/dd294028c5af-Rectangle-3714-2.webp"
                        width="750"
                        height="750"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      {"\n                  "}
                      <img
                        src="/assets/remote-images/241f77ca8d14-Rectangle-3715-4.webp"
                        width="750"
                        height="750"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      {"\n                  "}
                      <img
                        src="/assets/remote-images/ed8c5b0773c4-Rectangle-3714-1-1.webp"
                        width="750"
                        height="750"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <ul className="st__chips">
                      <li data-chip="">{"SEO"}</li>
                      <li data-chip="">{"Concepts"}</li>
                      <li data-chip="">{"Ads"}</li>
                      <li data-chip="">{"CRO"}</li>
                    </ul>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </article>
              {"\n\n          "}
              <article className="svc svc--ai" data-stack-card="">
                {"\n            "}
                <div className="svc__body">
                  {"\n              "}
                  <span className="svc__n">{"04"}</span>
                  {"\n              "}
                  <h3>
                    <a className="svc__link" href="services/ai/">
                      {"AI Powered"}
                    </a>
                  </h3>
                  {"\n              "}
                  <p className="svc__lead">
                    {
                      "Agents, assistants and automations that do real work, plus the strategy to know where AI pays off."
                    }
                  </p>
                  {"\n              "}
                  <ul className="tags">
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-strategy/">
                        {"AI Strategy & Training"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-agents/">{"AI Agents"}</a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-chat-voice-agents/">
                        {"AI Chat & Voice Agents"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-automations/">
                        {"AI Automations"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-products/">{"AI Products"}</a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-creative/">
                        {"AI Creative Production"}
                      </a>
                    </li>
                    {"\n                "}
                    <li>
                      <a href="services/ai/ai-search-optimisation/">
                        {"AI Search Optimisation (GEO)"}
                      </a>
                    </li>
                    {"\n              "}
                  </ul>
                  {"\n            "}
                </div>
                {"\n            "}
                {"\n            "}
                <div className="svc__art art-ai" aria-hidden="true">
                  {"\n              "}
                  <div className="ai__task">
                    <span className="ai__spark">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path>
                      </svg>
                    </span>
                    <span className="ai__typed">
                      {"Qualify this week's inbound leads"}
                    </span>
                  </div>
                  {"\n              "}
                  <ol className="ai__steps">
                    {"\n                "}
                    <li style={{ "--i": "0" } as React.CSSProperties}>
                      <i></i>
                      {"Read 48 new leads"}
                      <em>{"HubSpot"}</em>
                    </li>
                    {"\n                "}
                    <li style={{ "--i": "1" } as React.CSSProperties}>
                      <i></i>
                      {"Check each company's site"}
                      <em>{"Web"}</em>
                    </li>
                    {"\n                "}
                    <li style={{ "--i": "2" } as React.CSSProperties}>
                      <i></i>
                      {"Score against your ideal customer"}
                      <em>{"Rules"}</em>
                    </li>
                    {"\n                "}
                    <li style={{ "--i": "3" } as React.CSSProperties}>
                      <i></i>
                      {"Draft 12 follow-ups"}
                      <em>{"Gmail"}</em>
                    </li>
                    {"\n                "}
                    <li
                      className="ai__wait"
                      style={{ "--i": "4" } as React.CSSProperties}
                    >
                      <i></i>
                      {"Waiting for your approval"}
                      <em>{"Slack"}</em>
                    </li>
                    {"\n              "}
                  </ol>
                  {"\n              "}
                  <div className="ai__tools">
                    <span>{"Connected"}</span>
                    <b style={{ "--c": "#ff7a59" } as React.CSSProperties}>
                      {"HubSpot"}
                    </b>
                    <b style={{ "--c": "#4a154b" } as React.CSSProperties}>
                      {"Slack"}
                    </b>
                    <b style={{ "--c": "#ea4335" } as React.CSSProperties}>
                      {"Gmail"}
                    </b>
                    <b style={{ "--c": "#111" } as React.CSSProperties}>
                      {"Notion"}
                    </b>
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </article>
              {"\n            "}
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
