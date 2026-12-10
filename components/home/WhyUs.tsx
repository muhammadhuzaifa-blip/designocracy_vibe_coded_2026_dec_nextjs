 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function WhyUs() {
  return (
    <section className="sheet sheet--white tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-white" id="why">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--left"
        data-obj="mark-yellow"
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
          d="M-120 170C240 40 560 110 640 300S430 640 660 720 1170 560 1560 880"
          pathLength="1"
        ></path>
      </svg>
      {"\n      "}
      <div className="wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <h2 className="h2 h2--center tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance tw:mx-auto tw:max-w-[18ch] tw:text-center" data-split="">
          {"We're called Designocracy for a reason."}
        </h2>
        {"\n        "}
        <div className="compare">
          {"\n          "}
          <div className="compare__col compare__col--us" data-compare="">
            {"\n            "}
            <h3>
              <svg viewBox="0 0 35 33" aria-hidden="true">
                <use href="#d-mark" fill="#FCC80C"></use>
              </svg>
              {"Designocracy"}
            </h3>
            {"\n            "}
            <ul>
              {"\n              "}
              <li>{"Turnaround from 24 hours"}</li>
              {"\n              "}
              <li>{"Fixed quotes and clear pricing, no surprises"}</li>
              {"\n              "}
              <li>{"Design, engineering & copy in one team"}</li>
              {"\n              "}
              <li>{"A dedicated project manager on every project"}</li>
              {"\n              "}
              <li>{"Daily updates in your Slack"}</li>
              {"\n              "}
              <li>{"Pause, upgrade or go one-off anytime"}</li>
              {"\n            "}
            </ul>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="compare__col compare__col--them" data-compare="">
            {"\n            "}
            <h3>{"Freelancers, agencies & full-time hires"}</h3>
            {"\n            "}
            <ul>
              {"\n              "}
              <li>{"Days or weeks just to get started"}</li>
              {"\n              "}
              <li>{"Hourly rates, retainers or salaries"}</li>
              {"\n              "}
              <li>{"Skills split across different people"}</li>
              {"\n              "}
              <li>{"You manage the moving parts"}</li>
              {"\n              "}
              <li>{"Time zones, gatekeepers & silos"}</li>
              {"\n              "}
              <li>{"Rigid contracts, hard to scale up or down"}</li>
              {"\n            "}
            </ul>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        {"\n        "}
        <div className="figures" data-figures="">
          {"\n          "}
          <div className="figures__head">
            {"\n            "}
            <svg
              className="figures__mark"
              viewBox="0 0 35 33"
              aria-hidden="true"
            >
              <use href="#d-mark" fill="#FCC80C"></use>
            </svg>
            {"\n            "}
            <h3>{"And the numbers to back it up."}</h3>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="figure">
            {"\n            "}
            <svg className="gauge" viewBox="0 0 120 120" aria-hidden="true">
              <path
                className="gauge__track"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
              ></path>
              <path
                className="gauge__arc"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
                pathLength="100"
                style={{ "--p": "98" } as React.CSSProperties}
              ></path>
            </svg>
            {"\n            "}
            <b className="figure__n">
              <span data-count="98">{"98"}</span>
              {"%"}
            </b>
            {"\n            "}
            <p>{"of web projects ship on time or early."}</p>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="figure">
            {"\n            "}
            <svg className="gauge" viewBox="0 0 120 120" aria-hidden="true">
              <path
                className="gauge__track"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
              ></path>
              <path
                className="gauge__arc"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
                pathLength="100"
                style={{ "--p": "30" } as React.CSSProperties}
              ></path>
            </svg>
            {"\n            "}
            <b className="figure__n">
              <span data-count="30">{"30"}</span>
              {"%"}
            </b>
            {"\n            "}
            <p>
              {"average conversion lift after our UX audit and optimization."}
            </p>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="figure">
            {"\n            "}
            <svg className="gauge" viewBox="0 0 120 120" aria-hidden="true">
              <path
                className="gauge__track"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
              ></path>
              <path
                className="gauge__arc"
                d="M10 60 A50 50 0 1 1 60 110 H10 Z"
                pathLength="100"
                style={{ "--p": "50" } as React.CSSProperties}
              ></path>
            </svg>
            {"\n            "}
            <b className="figure__n">
              <span data-count="50">{"50"}</span>
              {"%"}
            </b>
            {"\n            "}
            <p>
              {
                "lower design and development costs with our modular design system."
              }
            </p>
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
