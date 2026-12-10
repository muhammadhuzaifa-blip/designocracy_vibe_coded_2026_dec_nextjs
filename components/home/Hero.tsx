/* eslint-disable @next/next/no-img-element -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Hero() {
  return (
    <section className="sheet sheet--hero tw:bg-[radial-gradient(80%_55%_at_50%_100%,#fcc80c2e,#0000_70%),linear-gradient(#fcfbf7_0%,#f7f4ea_100%)] tw:p-0 tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top" id="top">
      {"\n      "}
      <div className="hero__stage tw:sticky tw:top-0 tw:z-0 tw:mb-[-100vh] tw:h-screen" aria-hidden="true">
        {"\n        "}
        <div className="hero__bg" data-hero-bg=""></div>
        {"\n        "}
        <canvas className="hero__canvas tw:absolute tw:inset-0 tw:block tw:h-full tw:w-full" data-hero-canvas=""></canvas>
        {"\n      "}
      </div>
      {"\n\n      "}
      <div className="hero tw:relative tw:z-2 tw:flex tw:min-h-[calc(100vh-var(--ticker)-var(--gap)*2)] tw:flex-col tw:items-center tw:justify-center tw:px-[var(--pad)] tw:pt-[130px] tw:pb-24 tw:text-center">
        {"\n        "}
        <p className="hero__eyebrow tw:inline-flex tw:items-center tw:gap-2.5 tw:rounded-full tw:bg-white tw:px-4 tw:py-2 tw:text-sm tw:font-semibold tw:shadow-[0_0_0_1px_var(--line)]" data-hero-in="">
          <span className="dot"></span>
          {"Launching, rebranding or scaling up?"}
        </p>
        {"\n        "}
        <h1
          className="hero__title tw:mt-6 tw:max-w-[16ch] tw:text-[clamp(44px,6vw,92px)] tw:leading-[.98] tw:font-semibold tw:tracking-[-.05em] tw:text-balance"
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
        <p className="hero__sub tw:mt-7 tw:max-w-[46ch] tw:text-[clamp(18px,1.5vw,21px)] tw:text-[#3e3e42] tw:text-balance" data-hero-in="">
          {
            "Design, engineering and growth from one team. Trusted by 200+ ecommerce, tech and event brands to launch fast."
          }
        </p>
        {"\n        "}
        <div className="hero__ctas tw:mt-9 tw:flex tw:flex-wrap tw:justify-center tw:gap-3" data-hero-in="">
          {"\n          "}
          <a
            className="btn btn--black btn--lg tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a] tw:min-h-[58px] tw:px-[34px] tw:py-[18px] tw:text-[17px]"
            href="https://thedesignocracy.com/contact/"
            data-magnetic=""
            data-track="book_hero"
          >
            {"Book a Strategy Call"}
          </a>
          {"\n          "}
          <a
            className="btn btn--white btn--lg tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-white tw:text-[var(--ink)] tw:shadow-[inset_0_0_0_1.5px_#d6d5cf] tw:hover:shadow-[inset_0_0_0_1.5px_var(--ink)] tw:min-h-[58px] tw:px-[34px] tw:py-[18px] tw:text-[17px]"
            href="#review"
            data-magnetic=""
            data-track="review_hero"
          >
            {"Get a free site review"}
          </a>
          {"\n        "}
        </div>
        {"\n        "}
        <ul className="hero__proof tw:mt-7 tw:flex tw:list-none tw:flex-wrap tw:justify-center tw:gap-x-7 tw:gap-y-2 tw:text-[15px] tw:text-[var(--muted)]" data-hero-in="">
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
