/* eslint-disable @next/next/no-img-element -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Hero() {
  return (
    <section className="sheet sheet--hero" id="top">
      {"\n      "}
      <div className="hero__stage" aria-hidden="true">
        {"\n        "}
        <div className="hero__bg" data-hero-bg=""></div>
        {"\n        "}
        <canvas className="hero__canvas" data-hero-canvas=""></canvas>
        {"\n      "}
      </div>
      {"\n\n      "}
      <div className="hero">
        {"\n        "}
        <p className="hero__eyebrow" data-hero-in="">
          <span className="dot"></span>
          {"Launching, rebranding or scaling up?"}
        </p>
        {"\n        "}
        <h1
          className="hero__title"
          aria-label="The creative team top-tier brands keep on speed dial."
        >
          <span className="w" aria-hidden="true">
            <span>{"The"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"creative"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"team"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"top-tier"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"brands"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"keep"}</span>
          </span>{" "}
          <span className="w" aria-hidden="true">
            <span>{"on"}</span>
          </span>{" "}
          <span className="w w--swash" aria-hidden="true">
            <span>{"speed dial."}</span>
          </span>
        </h1>
        {"\n        "}
        <p className="hero__sub" data-hero-in="">
          {
            "Design, engineering and growth from one team. Trusted by 200+ ecommerce, tech and event brands to launch fast."
          }
        </p>
        {"\n        "}
        <div className="hero__ctas" data-hero-in="">
          {"\n          "}
          <a
            className="btn btn--black btn--lg"
            href="https://thedesignocracy.com/contact/"
            data-magnetic=""
            data-track="book_hero"
          >
            {"Book a Strategy Call"}
          </a>
          {"\n          "}
          <a
            className="btn btn--white btn--lg"
            href="#review"
            data-magnetic=""
            data-track="review_hero"
          >
            {"Get a free site review"}
          </a>
          {"\n        "}
        </div>
        {"\n        "}
        <ul className="hero__proof" data-hero-in="">
          {"\n          "}
          <li>
            <a
              href="https://clutch.co/profile/designocracy"
              target="_blank"
              rel="noopener"
            >
              <b>{"4.9/5"}</b>
              {" on Clutch"}
            </a>
          </li>
          {"\n          "}
          <li>
            <a
              href="https://www.trustpilot.com/review/thedesignocracy.com"
              target="_blank"
              rel="noopener"
            >
              <b>{"4.8/5"}</b>
              {" on Trustpilot"}
            </a>
          </li>
          {"\n          "}
          <li>
            <b>{"10+"}</b>
            {" countries served"}
          </li>
          {"\n        "}
        </ul>
        {"\n      "}
      </div>
      {"\n\n      "}
      {"\n      "}
      <div className="wall" data-wall="" aria-label="Selected work">
        {"\n        "}
        <div className="wall__plane" data-wall-plane=""></div>
        {"\n        "}
        <a className="wall__label" href="#work">
          <span className="dot"></span>
          {"16 of 200+ launches · See case studies"}
        </a>
        {"\n      "}
      </div>
      {"\n\n      "}
      <div className="logos">
        {"\n        "}
        <p className="logos__label">
          {
            "Trusted by 200+ brands across the US, Middle East and Southeast Asia."
          }
        </p>
        {"\n        "}
        <div className="logos__viewport">
          {"\n          "}
          <div className="logos__track" data-marquee="45">
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/08ac3bf1b053-Group-1321314738.png"
              alt="Client logo"
              width="140"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/3100966821e5-image-280.png"
              alt="Client logo"
              width="177"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/ed282d46e45d-image-279.png"
              alt="Client logo"
              width="177"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/26b4f73739fc-image-284.png"
              alt="Client logo"
              width="166"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/405ef30203c5-image-283.png"
              alt="Client logo"
              width="215"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/29abde991edd-image-282.png"
              alt="Client logo"
              width="180"
              height="40"
              loading="lazy"
            />
            {"\n            "}
            <img
              decoding="async"
              src="/assets/remote-images/1445a961e73f-image-281.png"
              alt="Client logo"
              width="202"
              height="40"
              loading="lazy"
            />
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
