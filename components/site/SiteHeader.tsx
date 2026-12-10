/* eslint-disable @next/next/no-html-link-for-pages -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function SiteHeader() {
  return (
    <header className="nav" data-nav="">
      {"\n    "}
      <a className="nav__brand" href="/" aria-label="Designocracy home">
        {"\n      "}
        <svg className="nav__mark" viewBox="0 0 35 33" aria-hidden="true">
          <use href="#d-mark" fill="#FCC80C"></use>
        </svg>
        {"\n      "}
        <svg className="nav__word" viewBox="0 0 152 17" aria-hidden="true">
          <use href="#d-word" fill="#0a0a0a"></use>
        </svg>
        {"\n    "}
      </a>
      {"\n    "}
      <nav className="nav__right" aria-label="Main">
        {"\n      "}
        <ul className="nav__links" id="nav-links">
          {"\n        "}
          <li>
            <button
              className="nav__drop"
              type="button"
              aria-expanded="false"
              aria-controls="mega-services"
              data-mega-btn=""
              data-hub="services"
            >
              {"Services "}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5"></path>
              </svg>
            </button>
          </li>
          {"\n        "}
          <li>
            <button
              className="nav__drop"
              type="button"
              aria-expanded="false"
              aria-controls="mega-industries"
              data-mega-btn=""
              data-hub="industries"
            >
              {"Industries "}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5"></path>
              </svg>
            </button>
          </li>
          {"\n        "}
          <li>
            <a href="/our-work/">{"Our Work"}</a>
          </li>
          {"\n        "}
          <li>
            <a href="/about-us/">{"About Us"}</a>
          </li>
          {"\n        "}
          <li>
            <button
              className="nav__drop"
              type="button"
              aria-expanded="false"
              aria-controls="mega-resources"
              data-mega-btn=""
            >
              {"Resources "}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5"></path>
              </svg>
            </button>
          </li>
          {"\n      "}
        </ul>
        {"\n      "}
        <div className="mega" id="mega-services" hidden={true}>
          {"\n        "}
          <div className="mega__cols" data-mega-cols=""></div>
          {"\n        "}
          <div className="mega__foot">
            {"\n          "}
            <a className="mega__all" href="/services/">
              {"See all services "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n          "}
            <a
              className="mega__book"
              href="https://thedesignocracy.com/contact/"
              data-track="book_mega"
            >
              {"Not sure which one? "}
              <b>{"Book a Strategy Call"}</b>{" "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n      "}
        {"\n      "}
        <div className="mega" id="mega-industries" hidden={true}>
          {"\n        "}
          <div className="mega__cols" data-mega-industries=""></div>
          {"\n        "}
          <div className="mega__foot">
            {"\n          "}
            <a className="mega__all" href="/industries/">
              {"See all industries "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n          "}
            <a
              className="mega__book"
              href="https://thedesignocracy.com/contact/"
              data-track="book_mega_industries"
            >
              {"Working in another industry? "}
              <b>{"Book a Strategy Call"}</b>{" "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n      "}
        <div className="mega" id="mega-resources" hidden={true}>
          {"\n        "}
          <div className="mega__cols" data-mega-resources=""></div>
          {"\n        "}
          <div className="mega__foot">
            {"\n          "}
            <a className="mega__all" href="/blog/">
              {"Visit the blog "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n          "}
            <a
              className="mega__book"
              href="https://thedesignocracy.com/contact/"
              data-track="book_mega_resources"
            >
              {"Rather talk it through? "}
              <b>{"Book a Strategy Call"}</b>{" "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n      "}
        <button
          className="nav__toggle"
          aria-expanded="false"
          aria-controls="site-menu"
          aria-haspopup="dialog"
          aria-label="Open menu"
          data-nav-toggle=""
        >
          <span></span>
          <span></span>
        </button>
        {"\n      "}
        <a
          className="nav__phone"
          href="tel:8559551486"
          aria-label="Call us at 855 955 1486"
          data-track="call_nav"
        >
          {"\n        "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"></path>
          </svg>
          {"\n      "}
        </a>
        {"\n      "}
        <a
          className="btn btn--black nav__cta tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a]"
          href="https://thedesignocracy.com/contact/"
          data-magnetic=""
          data-track="book_nav"
        >
          {"Book a Call"}
        </a>
        {"\n    "}
      </nav>
      {"\n  "}
    </header>
  );
}
