 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Problem() {
  return (
    <section className="sheet sheet--black problem" id="problem">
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
      <div className="wrap">
        {"\n        "}
        <div className="problem__head">
          {"\n          "}
          <div className="problem__title">
            {"\n            "}
            <p className="chip" data-fade="">
              <span className="chip__dot"></span>
              {"The real bottleneck"}
            </p>
            {"\n            "}
            <h2 className="h2" data-split="" data-hl="faster">
              {"Your plans move faster than your agency."}
            </h2>
            {"\n          "}
          </div>
          {"\n          "}
          <p className="lead" data-fade="">
            {
              "New launch, new market, new campaign. The date is fixed, and the work still takes weeks."
            }
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="problem__track">
          {"\n        "}
          <ol className="problem__list">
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
        <div className="problem__fix" data-fade="">
          {"\n          "}
          <span className="problem__mark" aria-hidden="true">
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
          <a className="btn btn--yellow" href="#services">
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
