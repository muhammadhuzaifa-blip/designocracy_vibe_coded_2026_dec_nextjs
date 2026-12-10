/* eslint-disable @next/next/no-html-link-for-pages -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function MobileMenu() {
  return (
    <div
      className="menu"
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={true}
      data-menu=""
    >
      {"\n    "}
      <div className="menu__scrim" data-menu-close=""></div>
      {"\n    "}
      <div className="menu__panel" data-menu-panel="">
        {"\n      "}
        <div className="menu__top">
          {"\n        "}
          <svg className="menu__mark" viewBox="0 0 35 33" aria-hidden="true">
            <use href="#d-mark" fill="#FCC80C"></use>
          </svg>
          {"\n        "}
          <button className="menu__close" type="button" data-menu-close="">
            {"Close "}
            <span aria-hidden="true">{"×"}</span>
          </button>
          {"\n      "}
        </div>
        {"\n      "}
        <nav className="menu__main" aria-label="Site">
          {"\n        "}
          <ul className="menu__list">
            {"\n          "}
            <li className="menu__item">
              {"\n            "}
              <div className="menu__row">
                <a href="/services/">{"Services"}</a>
                <button
                  className="menu__more"
                  type="button"
                  aria-expanded="false"
                  aria-controls="m-services"
                >
                  <span className="sr-only">{"Show services"}</span>
                </button>
              </div>
              {"\n            "}
              <div className="menu__sub" id="m-services" hidden={true}>
                {"\n              "}
                <div className="msubs" data-menu-services=""></div>
                {"\n              "}
                <a className="menu__all" href="/services/">
                  {"See all services →"}
                </a>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n          "}
            <li className="menu__item">
              {"\n            "}
              <div className="menu__row">
                <a href="/industries/">{"Industries"}</a>
                <button
                  className="menu__more"
                  type="button"
                  aria-expanded="false"
                  aria-controls="m-industries"
                >
                  <span className="sr-only">{"Show industries"}</span>
                </button>
              </div>
              {"\n            "}
              <div className="menu__sub" id="m-industries" hidden={true}>
                {"\n              "}
                <div className="msubs" data-menu-industries=""></div>
                {"\n              "}
                <a className="menu__all" href="/industries/">
                  {"See all industries →"}
                </a>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n          "}
            <li className="menu__item">
              <div className="menu__row">
                <a href="/our-work/">{"Our Work"}</a>
              </div>
            </li>
            {"\n          "}
            <li className="menu__item">
              <div className="menu__row">
                <a href="/about-us/">{"About Us"}</a>
              </div>
            </li>
            {"\n          "}
            <li className="menu__item">
              {"\n            "}
              <div className="menu__row">
                <button
                  className="menu__label"
                  type="button"
                  data-more-label=""
                >
                  {"Resources"}
                </button>
                <button
                  className="menu__more"
                  type="button"
                  aria-expanded="false"
                  aria-controls="m-resources"
                >
                  <span className="sr-only">{"Show resources"}</span>
                </button>
              </div>
              {"\n            "}
              <div className="menu__sub" id="m-resources" hidden={true}>
                {"\n              "}
                <div className="msubs" data-menu-resources=""></div>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n        "}
          </ul>
          {"\n      "}
        </nav>
        {"\n      "}
        <div className="menu__foot">
          {"\n        "}
          <a
            className="menu__book"
            href="https://thedesignocracy.com/contact/"
            data-track="book_menu"
          >
            {"\n          "}
            <span>
              <b>{"Book a Strategy Call"}</b>
              {"Talk to the team about your next launch."}
            </span>
            <i aria-hidden="true">{"→"}</i>
            {"\n        "}
          </a>
          {"\n        "}
          <div className="menu__meta">
            {"\n          "}
            <a href="tel:8559551486" data-track="call_menu">
              {"855 955 1486"}
            </a>
            {"\n          "}
            <a
              href="https://clutch.co/profile/designocracy"
              target="_blank"
              rel="noopener"
            >
              <b>{"4.9"}</b>
              {" Clutch ↗"}
            </a>
            {"\n          "}
            <a
              href="https://www.trustpilot.com/review/thedesignocracy.com"
              target="_blank"
              rel="noopener"
            >
              <b>{"4.8"}</b>
              {" Trustpilot ↗"}
            </a>
            {"\n          "}
            <a href="/#blog">{"Blog"}</a>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n  "}
    </div>
  );
}
