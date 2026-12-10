 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function SiteReview() {
  return (
    <section className="sheet sheet--yellow cta tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-[var(--yellow)]" id="review">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="mark-black"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <h2 className="cta__title" data-split="">
          {"Every week with the wrong team is revenue you are not making."}
        </h2>
        {"\n        "}
        <a
          className="btn btn--black btn--lg tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a] tw:min-h-[58px] tw:px-[34px] tw:py-[18px] tw:text-[17px]"
          href="https://thedesignocracy.com/contact/"
          data-magnetic=""
          data-track="book_cta"
        >
          {"Book a Strategy Call"}
        </a>
        {"\n        "}
        {"\n        "}
        <form
          className="review-form rv"
          data-review-form=""
          action="/form/submit.php"
          method="post"
        >
          {"\n          "}
          <div className="rv__player">
            {"\n            "}
            <div className="rv__bar" aria-hidden="true">
              {"\n              "}
              <span className="rv__dots">
                <i></i>
                <i></i>
                <i></i>
              </span>
              {"\n              "}
              <span className="rv__url">
                <svg viewBox="0 0 12 12">
                  <rect x="2.5" y="5.5" width="7" height="5" rx="1.2"></rect>
                  <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5"></path>
                </svg>
                <b data-rv-url="">{"yourbrand.com"}</b>
              </span>
              {"\n              "}
              <span className="rv__rec">
                <i></i>
                {"Rec"}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="rv__screen" aria-hidden="true">
              {"\n              "}
              <div className="rv__page">
                {"\n                "}
                <span className="rv__w rv__w--nav"></span>
                {"\n                "}
                <span className="rv__w rv__w--h1"></span>
                {"\n                "}
                <span className="rv__w rv__w--h2"></span>
                {"\n                "}
                <span className="rv__w rv__w--p"></span>
                {"\n                "}
                <span className="rv__w rv__w--btn"></span>
                {"\n                "}
                <span className="rv__w rv__w--img"></span>
                {"\n                "}
                <span className="rv__w rv__w--c1"></span>
                <span className="rv__w rv__w--c2"></span>
                <span className="rv__w rv__w--c3"></span>
                {"\n              "}
              </div>
              {"\n              "}
              <span className="rv__mark" data-rv-mark=""></span>
              {"\n              "}
              <span className="rv__cam">{"D"}</span>
              {"\n              "}
              <p className="rv__cap" data-rv-cap="">
                {"Can I tell what you sell in five seconds?"}
              </p>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="rv__track" aria-hidden="true">
              {"\n              "}
              <span className="rv__play">
                <svg viewBox="0 0 12 12">
                  <path d="M3.5 2.2v7.6L9.8 6z"></path>
                </svg>
              </span>
              {"\n              "}
              <span className="rv__line">
                <i data-rv-fill=""></i>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
              </span>
              {"\n              "}
              <span className="rv__time">
                <em data-rv-time="">{"0:12"}</em>
                {" / 3:50"}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <p className="rv__h">{"The six questions we check"}</p>
            {"\n            "}
            <ol className="rv__chapters" data-rv-chapters="">
              {"\n              "}
              <li>
                <span className="rv__t">{"0:12"}</span>
                {"Can I tell what you sell in five seconds?"}
              </li>
              {"\n              "}
              <li>
                <span className="rv__t">{"0:48"}</span>
                {"Is it clear who this is for?"}
              </li>
              {"\n              "}
              <li>
                <span className="rv__t">{"1:20"}</span>
                {"Why should I trust you?"}
              </li>
              {"\n              "}
              <li>
                <span className="rv__t">{"2:05"}</span>
                {"What do I do next, on every screen?"}
              </li>
              {"\n              "}
              <li>
                <span className="rv__t">{"2:40"}</span>
                {"Does it load fast on my phone?"}
              </li>
              {"\n              "}
              <li>
                <span className="rv__t">{"3:15"}</span>
                {"Where am I dropping off at checkout or forms?"}
              </li>
              {"\n            "}
            </ol>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="rv__form">
            {"\n            "}
            <span className="rv__tag">{"Free · No call needed"}</span>
            {"\n            "}
            <h3 className="review-form__title">
              {"Not ready for a call? "}
              <span>{"Get a free video review of your site."}</span>
            </h3>
            {"\n            "}
            <p className="review-form__lede">
              {
                "Tell us where to look. We record a short walkthrough of the biggest conversion leaks we find and email it to you."
              }
            </p>
            {"\n            "}
            <div className="review-form__row">
              {"\n              "}
              <label>
                <span>{"Your website"}</span>
                <input
                  name="site"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="yourbrand.com"
                  required={true}
                  data-rv-site=""
                />
              </label>
              {"\n              "}
              <label>
                <span>{"Work email"}</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@yourbrand.com"
                  required={true}
                />
              </label>
              {"\n              "}
              <button
                className="btn btn--black tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a]"
                type="submit"
                data-track="review_submit"
              >
                {"Send my review "}
                <span aria-hidden="true">{"→"}</span>
              </button>
              {"\n            "}
            </div>
            {"\n            "}
            <p className="review-form__note">
              {"One video, one email. No sales sequence."}
            </p>
            {"\n          "}
          </div>
          {"\n        "}
        </form>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
