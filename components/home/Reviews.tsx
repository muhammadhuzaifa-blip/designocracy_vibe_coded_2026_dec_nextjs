/* eslint-disable @next/next/no-img-element -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Reviews() {
  return (
    <section className="sheet sheet--black reviews tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-[var(--ink)] tw:text-white" id="reviews">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="mark-yellow"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <svg
        className="ribbon ribbon--k"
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
      <div className="wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <h2 className="h2 h2--center tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance tw:mx-auto tw:max-w-[18ch] tw:text-center" data-split="">
          {"Don't take our word for it. Listen to our partners."}
        </h2>
        {"\n        "}
        <ul className="ratings" data-fade="">
          {"\n          "}
          <li>
            <a
              href="https://clutch.co/profile/designocracy"
              target="_blank"
              rel="noopener"
            >
              <img
                decoding="async"
                src="/assets/remote-images/8d2c60d7cce7-clutchco-1.png"
                alt="Clutch"
                width="107"
                height="30"
                loading="lazy"
              />
              <span>
                <b>{"4.9/5"}</b>
                {" on Clutch ↗"}
              </span>
            </a>
          </li>
          {"\n          "}
          <li>
            <a
              href="https://www.trustpilot.com/review/thedesignocracy.com"
              target="_blank"
              rel="noopener"
            >
              <img
                decoding="async"
                src="/assets/remote-images/f12a41a0d080-Frame-28.png"
                alt="Trustpilot"
                width="123"
                height="30"
                loading="lazy"
              />
              <span>
                <b>{"4.8/5"}</b>
                {" on Trustpilot ↗"}
              </span>
            </a>
          </li>
          {"\n          "}
          <li>
            <a
              href="https://www.google.com/search?q=Designocracy+Reviews"
              target="_blank"
              rel="noopener"
            >
              <img
                decoding="async"
                src="/assets/remote-images/b35dc8bf0c19-image-288.png"
                alt="Google Reviews"
                width="78"
                height="30"
                loading="lazy"
              />
              <span>
                <b>{"10+"}</b>
                {" countries on Google ↗"}
              </span>
            </a>
          </li>
          {"\n        "}
        </ul>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="people" data-people="">
        {"\n        "}
        <div className="people__row" data-people-row="">
          {"\n          "}
          <figure className="person person--video person--wide">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/9ad99caad294-Rectangle-3665-2.jpg"
              aria-label="Video testimonial from Anna Wojcik"
            >
              <source
                src="/assets/testimonials/partner5.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Anna Wojcik"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Anna Wojcik"}</b>
              {"Coach Anna Inc"}
            </figcaption>
          </figure>
          {"\n          "}
          <figure className="person person--video">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/de0db597de26-Rectangle-3666-4.jpg"
              aria-label="Video testimonial from Kyle Nicholas"
            >
              <source
                src="/assets/testimonials/partner1.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Kyle Nicholas"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Kyle Nicholas"}</b>
              {"Project: Spirit Fx"}
            </figcaption>
          </figure>
          {"\n          "}
          <figure className="person person--video">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/3d14279ee553-Rectangle-3666-1-1.jpg"
              aria-label="Video testimonial from Joe Garcia"
            >
              <source
                src="/assets/testimonials/partner4.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Joe Garcia"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Joe Garcia"}</b>
              {"DFW Barber Supply"}
            </figcaption>
          </figure>
          {"\n          "}
          <figure className="person person--video">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/8e031e61c660-Rectangle-3666-2-1.jpg"
              aria-label="Video testimonial from Israel Martinez"
            >
              <source
                src="/assets/testimonials/partner2.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Israel Martinez"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Israel Martinez"}</b>
              {"Project: TG Photography"}
            </figcaption>
          </figure>
          {"\n          "}
          <figure className="person person--video">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/03f669317c74-Rectangle-3666-3-1.jpg"
              aria-label="Video testimonial from Jonathon Gruchow"
            >
              <source
                src="/assets/testimonials/partner3.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Jonathon Gruchow"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Jonathon Gruchow"}</b>
              {"Favas & Biancke"}
            </figcaption>
          </figure>
          {"\n          "}
          <figure className="person person--video person--wide">
            <video
              width="640"
              height="480"
              preload="none"
              playsInline={true}
              poster="/assets/remote-images/8a3de29d28b0-Rectangle-3665-1-1.jpg"
              aria-label="Video testimonial from Sebastian"
            >
              <source
                src="/assets/testimonials/partner6.webm"
                type="video/webm"
              />
            </video>
            <button
              className="person__play"
              type="button"
              aria-label="Play video testimonial from Sebastian"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.5v17L21 12z"></path>
              </svg>
            </button>
            <figcaption>
              <span className="stars" aria-label="5 stars">
                {"★★★★★"}
              </span>
              <b>{"Sebastian"}</b>
              {"Project: Buck Production"}
            </figcaption>
          </figure>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
