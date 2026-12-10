 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Problem() {
  return (
    <section className="sheet sheet--black problem tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-[var(--ink)] tw:text-white" id="problem">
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
          d="M-120 170C240 40 560 110 640 300S430 640 660 720 1170 560 1560 880"
          pathLength="1"
        ></path>
      </svg>
      {"\n      "}
      <div className="wrap tw:grid tw:gap-[clamp(40px,5vw,64px)] tw:max-[640px]:grid-cols-[minmax(0,1fr)] tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <div className="problem__head tw:grid tw:grid-cols-[1.25fr_.75fr] tw:items-end tw:gap-[clamp(24px,4vw,64px)] tw:max-[1000px]:grid-cols-1">
          {"\n          "}
          <div className="problem__title tw:grid tw:justify-items-start tw:gap-[22px]">
            {"\n            "}
            <p className="chip" data-fade="">
              <span className="chip__dot"></span>
              {"The real bottleneck"}
            </p>
            {"\n            "}
            <h2 className="h2 tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance" data-split="" data-hl="faster">
              {"Your plans move faster than your agency."}
            </h2>
            {"\n          "}
          </div>
          {"\n          "}
          <p className="lead tw:max-w-[46ch] tw:text-[clamp(18px,1.4vw,21px)] tw:text-[var(--muted)] tw:text-pretty" data-fade="">
            {
              "New launch, new market, new campaign. The date is fixed, and the work still takes weeks."
            }
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="problem__track">
          {"\n        "}
          <ol className="problem__list tw:m-0 tw:grid tw:list-none tw:grid-cols-3 tw:gap-4 tw:p-0 tw:max-[1000px]:grid-cols-1 tw:max-[640px]:sticky tw:max-[640px]:top-[max(84px,50svh-230px)] tw:max-[640px]:flex tw:max-[640px]:items-stretch tw:max-[640px]:gap-2.5">
            {"\n          "}
            <li className="pcard" data-fade="">
              {"\n            "}
              <div className="pcard__art late" aria-hidden="true">
                {"\n              "}
                <div className="late__row">
                  <span>{"Your launch"}</span>
                  <b className="late__date">{"Fri 14"}</b>
                </div>
                {"\n              "}
                <div className="late__track">
                  <i className="late__plan"></i>
                  <i className="late__slip"></i>
                  <b className="late__pin"></b>
                </div>
                {"\n              "}
                <div className="late__row">
                  <span>{"Agency delivery"}</span>
                  <b className="late__tag">{"+3 weeks"}</b>
                </div>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="pcard__body">
                {"\n              "}
                <span className="pcard__n">{"01"}</span>
                {"\n              "}
                <h3>{"Launch dates don't move. Agencies do."}</h3>
                {"\n              "}
                <p>
                  {
                    "Their timelines slip. Your launch date stays exactly where it is."
                  }
                </p>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n          "}
            <li className="pcard" data-fade="">
              {"\n            "}
              <div className="pcard__art cap" aria-hidden="true">
                {"\n              "}
                <div className="cap__head">
                  <span>{"In-house team"}</span>
                  <b>{"100%"}</b>
                </div>
                {"\n              "}
                <div className="cap__bar">
                  <i></i>
                </div>
                {"\n              "}
                <ul className="cap__queue">
                  {"\n                "}
                  <li>
                    <i></i>
                    {"Launch campaign"}
                    <em>{"Waiting"}</em>
                  </li>
                  {"\n                "}
                  <li>
                    <i></i>
                    {"Homepage refresh"}
                    <em>{"Waiting"}</em>
                  </li>
                  {"\n                "}
                  <li>
                    <i></i>
                    {"New product pages"}
                    <em>{"Waiting"}</em>
                  </li>
                  {"\n              "}
                </ul>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="pcard__body">
                {"\n              "}
                <span className="pcard__n">{"02"}</span>
                {"\n              "}
                <h3>{"Your in-house team is at capacity."}</h3>
                {"\n              "}
                <p>
                  {"Big projects sit in the queue behind the day-to-day work."}
                </p>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n          "}
            <li className="pcard" data-fade="">
              {"\n            "}
              <div className="pcard__art hand" aria-hidden="true">
                {"\n              "}
                <ol className="hand__chain">
                  {"\n                "}
                  <li>
                    <b>{"Writer"}</b>
                    <span>{"2 days"}</span>
                  </li>
                  {"\n                "}
                  <li>
                    <b>{"Designer"}</b>
                    <span>{"4 days"}</span>
                  </li>
                  {"\n                "}
                  <li>
                    <b>{"Developer"}</b>
                    <span>{"5 days"}</span>
                  </li>
                  {"\n              "}
                </ol>
                {"\n              "}
                <div className="hand__track">
                  <i className="hand__dot"></i>
                </div>
                {"\n              "}
                <p className="hand__total">{"11 days for one change"}</p>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="pcard__body">
                {"\n              "}
                <span className="pcard__n">{"03"}</span>
                {"\n              "}
                <h3>{"Every change waits on three people."}</h3>
                {"\n              "}
                <p>
                  {
                    "A writer, a designer and a developer, each on their own schedule."
                  }
                </p>
                {"\n            "}
              </div>
              {"\n          "}
            </li>
            {"\n        "}
          </ol>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="problem__fix tw:flex tw:items-center tw:gap-[18px] tw:rounded-3xl tw:bg-[#161616] tw:py-4 tw:pr-4 tw:pl-[18px] tw:shadow-[inset_0_0_0_1px_#ffffff14] tw:max-[640px]:flex-wrap tw:max-[640px]:p-5" data-fade="">
          {"\n          "}
          <span className="problem__mark tw:grid tw:size-[52px] tw:flex-none tw:place-items-center tw:rounded-full tw:bg-[var(--yellow)]" aria-hidden="true">
            <svg viewBox="0 0 35 33">
              <use href="#d-mark" fill="#151515"></use>
            </svg>
          </span>
          {"\n          "}
          <p>
            <b>{"One team, on speed dial."}</b>
            {
              " Copy, design and code under one roof, with turnaround from 24 hours."
            }
          </p>
          {"\n          "}
          <a className="btn btn--yellow tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--yellow)] tw:text-[var(--ink)] tw:hover:bg-[#ffd43b]" href="#services">
            {"See how it works "}
            <span aria-hidden="true">{"↓"}</span>
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
