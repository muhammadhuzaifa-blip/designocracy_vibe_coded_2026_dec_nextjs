/* eslint-disable @next/next/no-html-link-for-pages -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function SiteFooter() {
  return (
    <footer className="footer footer--dark">
      {"\n    "}
      <canvas
        className="footer__3d"
        data-footer-mark=""
        aria-hidden="true"
      ></canvas>
      {"\n    "}
      <a
        className="footer__big"
        href="https://thedesignocracy.com/contact/"
        aria-label="Have a project in mind? Get in touch."
        data-track="book_footer"
      >
        {"\n      "}
        <span className="footer__track" data-marquee="70" aria-hidden="true">
          {"\n        "}
          <span>{"Have a project in mind?"}</span>
          <span className="footer__cta">
            {"Get in touch "}
            <svg viewBox="0 0 35 33">
              <use href="#d-mark" fill="#000"></use>
            </svg>
          </span>
          {"\n      "}
        </span>
        {"\n    "}
      </a>
      {"\n    "}
      <div className="footer__in wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n      "}
        <div className="footer__top">
          {"\n        "}
          <div className="footer__contact">
            {"\n          "}
            <div className="footer__talk">
              <span>{"Talk to us"}</span>
              <a
                className="footer__phone"
                href="tel:8559551486"
                data-track="call_footer"
              >
                {"(855) 955-1486"}
              </a>
            </div>
            {"\n          "}
            <div className="footer__btns">
              <a
                className="btn btn--yellow tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--yellow)] tw:text-[var(--ink)] tw:hover:bg-[#ffd43b]"
                href="https://thedesignocracy.com/contact/"
                data-track="book_footer_btn"
              >
                {"Book a Call"}
              </a>
              <a
                className="btn btn--white tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-white tw:text-[var(--ink)] tw:shadow-[inset_0_0_0_1.5px_#d6d5cf] tw:hover:shadow-[inset_0_0_0_1.5px_var(--ink)]"
                href="https://thedesignocracy.com/contact/"
                data-track="quote_footer_btn"
              >
                {"Get a project quote"}
              </a>
            </div>
            {"\n        "}
          </div>
          {"\n        "}
          <nav className="footer__nav" aria-label="Company">
            {"\n          "}
            <div className="footer__col">
              {"\n            "}
              <h2 className="footer__h">{"Company"}</h2>
              {"\n            "}
              <ul className="footer__links">
                <li>
                  <a href="/our-work/">{"Our Work"}</a>
                </li>
                <li>
                  <a href="/about-us/">{"About Us"}</a>
                </li>
                <li>
                  <a href="/industries/">{"Industries"}</a>
                </li>
                <li>
                  <a href="/why-us/">{"Why Us?"}</a>
                </li>
                <li>
                  <a href="/careers/">{"Careers"}</a>
                </li>
                <li>
                  <a href="/designocracy-vs-alternatives/">
                    {"Designocracy vs. Alternatives"}
                  </a>
                </li>
                <li>
                  <a href="/roi-calculator/">{"ROI Calculator"}</a>
                </li>
                <li>
                  <a href="/contact/">{"Contact"}</a>
                </li>
              </ul>
              {"\n          "}
            </div>
            {"\n          "}
            <div className="footer__col">
              {"\n            "}
              <h2 className="footer__h">{"Resources"}</h2>
              {"\n            "}
              <ul className="footer__links">
                <li>
                  <a href="/blog/">{"Blog"}</a>
                </li>
                <li>
                  <a href="/guides/">{"Guides"}</a>
                </li>
                <li>
                  <a href="/reports/">{"Reports"}</a>
                </li>
                <li>
                  <a href="/customer-stories/">{"Customer Stories"}</a>
                </li>
                <li>
                  <a href="/video-library/">{"Video Library"}</a>
                </li>
                <li>
                  <a href="/playbooks/">{"Playbooks"}</a>
                </li>
              </ul>
              {"\n          "}
            </div>
            {"\n        "}
          </nav>
          {"\n      "}
        </div>
        {"\n      "}
        <nav className="footer__dir" aria-label="All services">
          {"\n        "}
          <div className="footer__dir-head">
            <h2 className="footer__h">{"Services"}</h2>
            <a className="footer__all" href="/services/">
              {"See all services "}
              <span aria-hidden="true">{"→"}</span>
            </a>
          </div>
          {"\n        "}
          <details className="footer__row" data-fold="" open={true}>
            {"\n          "}
            <summary>
              <h3 className="footer__rh">
                <a href="/services/design/">
                  <i style={{ "--c": "#0a0a0a" } as React.CSSProperties}></i>
                  {"Design"}
                </a>
              </h3>
              <i className="footer__chev" aria-hidden="true"></i>
            </summary>
            {"\n          "}
            <ul className="footer__inline">
              <li>
                <a href="/services/design/branding/">{"Brand Identity"}</a>
              </li>
              <li>
                <a href="/services/design/ui-ux/">{"UI/UX & Product Design"}</a>
              </li>
              <li>
                <a href="/services/design/design-systems/">
                  {"Design Systems"}
                </a>
              </li>
              <li>
                <a href="/services/design/ad-creative/">{"Ad Creative"}</a>
              </li>
              <li>
                <a href="/services/design/social-media-creative/">
                  {"Social Media Creative"}
                </a>
              </li>
              <li>
                <a href="/services/design/motion-design-video/">
                  {"Motion Design & Video"}
                </a>
              </li>
              <li>
                <a href="/services/design/email-design/">{"Email Design"}</a>
              </li>
              <li>
                <a href="/services/design/presentation-design/">
                  {"Pitch & Presentation Decks"}
                </a>
              </li>
              <li>
                <a href="/services/design/ebooks-and-report-design/">
                  {"Ebooks & Reports"}
                </a>
              </li>
              <li>
                <a href="/services/design/print-design/">{"Print Design"}</a>
              </li>
              <li>
                <a href="/services/design/merchandise-design-packaging/">
                  {"Packaging & Merchandise"}
                </a>
              </li>
              <li>
                <a href="/services/design/illustration/">{"Illustration"}</a>
              </li>
            </ul>
            {"\n        "}
          </details>
          {"\n        "}
          <details className="footer__row" data-fold="" open={true}>
            {"\n          "}
            <summary>
              <h3 className="footer__rh">
                <a href="/services/engineering/">
                  <i style={{ "--c": "#0a0a0a" } as React.CSSProperties}></i>
                  {"Engineering"}
                </a>
              </h3>
              <i className="footer__chev" aria-hidden="true"></i>
            </summary>
            {"\n          "}
            <ul className="footer__inline">
              <li>
                <a href="/services/engineering/web-design-development/">
                  {"Web Design & Development"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/landing-pages/">
                  {"Landing Pages"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/wordpress/">{"WordPress"}</a>
              </li>
              <li>
                <a href="/services/engineering/shopify/">{"Shopify"}</a>
              </li>
              <li>
                <a href="/services/engineering/ecommerce-web-design-and-development/">
                  {"Ecommerce Development"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/webflow-framer/">
                  {"Webflow & Framer"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/custom-web-apps/">
                  {"Custom Web Apps"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/saas-development/">
                  {"SaaS Development"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/mvp-development/">
                  {"MVP Development"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/mobile-app-development/">
                  {"Mobile App Development"}
                </a>
              </li>
              <li>
                <a href="/services/engineering/website-care/">
                  {"Website Care & Speed"}
                </a>
              </li>
            </ul>
            {"\n        "}
          </details>
          {"\n        "}
          <details className="footer__row" data-fold="" open={true}>
            {"\n          "}
            <summary>
              <h3 className="footer__rh">
                <a href="/services/strategy/">
                  <i style={{ "--c": "#0a0a0a" } as React.CSSProperties}></i>
                  {"Strategy"}
                </a>
              </h3>
              <i className="footer__chev" aria-hidden="true"></i>
            </summary>
            {"\n          "}
            <ul className="footer__inline">
              <li>
                <a href="/services/strategy/brand-strategy/">
                  {"Brand Strategy & Positioning"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/messaging-copywriting/">
                  {"Messaging & Copywriting"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/conversion-rate-optimisation/">
                  {"Conversion Rate Optimisation"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/seo-services/">{"SEO Services"}</a>
              </li>
              <li>
                <a href="/services/strategy/social-media-marketing/">
                  {"Social Media Marketing"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/paid-ads-management/">
                  {"Paid Ads Management"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/concept-creation/">
                  {"Campaign Concepts"}
                </a>
              </li>
              <li>
                <a href="/services/strategy/analytics-tracking/">
                  {"Analytics & Tracking"}
                </a>
              </li>
            </ul>
            {"\n        "}
          </details>
          {"\n        "}
          <details className="footer__row" data-fold="" open={true}>
            {"\n          "}
            <summary>
              <h3 className="footer__rh">
                <a href="/services/ai/">
                  <i style={{ "--c": "#0a0a0a" } as React.CSSProperties}></i>
                  {"AI Powered"}
                </a>
              </h3>
              <i className="footer__chev" aria-hidden="true"></i>
            </summary>
            {"\n          "}
            <ul className="footer__inline">
              <li>
                <a href="/services/ai/ai-strategy/">
                  {"AI Strategy & Training"}
                </a>
              </li>
              <li>
                <a href="/services/ai/ai-agents/">{"AI Agents"}</a>
              </li>
              <li>
                <a href="/services/ai/ai-chat-voice-agents/">
                  {"AI Chat & Voice Agents"}
                </a>
              </li>
              <li>
                <a href="/services/ai/ai-automations/">{"AI Automations"}</a>
              </li>
              <li>
                <a href="/services/ai/ai-products/">{"AI Products"}</a>
              </li>
              <li>
                <a href="/services/ai/ai-creative/">
                  {"AI Creative Production"}
                </a>
              </li>
              <li>
                <a href="/services/ai/ai-search-optimisation/">
                  {"AI Search Optimisation (GEO)"}
                </a>
              </li>
            </ul>
            {"\n        "}
          </details>
          {"\n      "}
        </nav>
        {"\n      "}
        <div className="footer__base">
          {"\n        "}
          <svg viewBox="0 0 152 17" aria-label="Designocracy" role="img">
            <use href="#d-word" fill="#fff"></use>
          </svg>
          {"\n        "}
          <span>{"© Designocracy 2026, All Rights Reserved"}</span>
          {"\n        "}
          <nav className="footer__legal" aria-label="Legal">
            <a href="/privacy-policy/">{"Privacy Policy"}</a>
            <a href="/terms-and-conditions/">{"Terms & Conditions"}</a>
          </nav>
          {"\n        "}
          <div className="footer__social">
            <a href="https://www.facebook.com/thedesignocracy/">{"Facebook"}</a>
            <a href="https://www.instagram.com/thedesignocracy/">
              {"Instagram"}
            </a>
            <a href="https://www.linkedin.com/company/designocracy/">
              {"LinkedIn"}
            </a>
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n  "}
    </footer>
  );
}
