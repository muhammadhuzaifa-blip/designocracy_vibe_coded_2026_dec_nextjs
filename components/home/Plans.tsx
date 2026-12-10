 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Plans() {
  return (
    <section className="plans" id="plans" aria-labelledby="sub-title">
      {"\n      "}
      <div className="wrap">
        {"\n        "}
        <h2 className="h2 h2--center" id="sub-title" data-split="">
          {"One subscription. The services you pick."}
        </h2>
        {"\n        "}
        <p className="lead lead--center" data-fade="">
          {
            "For ongoing work, pick one or more services, from social posts and ad creative to email and site updates. Your monthly price is based on what you choose."
          }
        </p>
        {"\n        "}
        <p className="price-tag" data-fade="">
          <span>{"Plans from"}</span> <b>{"$499"}</b> <span>{"/ month"}</span>
        </p>
        {"\n        "}
        {"\n        "}
        <div className="perks" data-fade="">
          {"\n          "}
          <ul className="perks__grid">
            {"\n            "}
            <li className="perk perk--yellow">
              {"\n              "}
              <div className="perk__art" aria-hidden="true">
                {"\n                "}
                <span className="clock">
                  <i className="clock__sweep"></i>
                  <i className="clock__hand"></i>
                  <i className="clock__pin"></i>
                </span>
                {"\n                "}
                <span className="perk__badge">{"Request in"}</span>
                <span className="perk__badge perk__badge--b">
                  {"Draft back"}
                </span>
                {"\n              "}
              </div>
              {"\n              "}
              <b className="perk__v">{"From 24 hours"}</b>
              <span className="perk__l">{"Turnaround on requests"}</span>
              {"\n            "}
            </li>
            {"\n            "}
            <li className="perk">
              {"\n              "}
              <div className="perk__art pick" aria-hidden="true">
                {"\n                "}
                <span
                  className="pick__chip"
                  style={{ "--d": "0s" } as React.CSSProperties}
                >
                  {"Social media"}
                </span>
                <span
                  className="pick__chip"
                  style={{ "--d": ".6s" } as React.CSSProperties}
                >
                  {"Ad creative"}
                </span>
                <span className="pick__chip pick__chip--off">
                  {"Email design"}
                </span>
                <span
                  className="pick__chip"
                  style={{ "--d": "1.2s" } as React.CSSProperties}
                >
                  {"Website care"}
                </span>
                {"\n                "}
                <span className="pick__sum">
                  {"Your plan "}
                  <b>{"3 services"}</b>
                </span>
                {"\n              "}
              </div>
              {"\n              "}
              <b className="perk__v">{"Your pick"}</b>
              <span className="perk__l">
                {"Choose one or more services, priced on what you pick"}
              </span>
              {"\n            "}
            </li>
            {"\n            "}
            <li className="perk">
              {"\n              "}
              <div className="perk__art tick" aria-hidden="true">
                <ul className="tick__list" data-perk-ticker=""></ul>
              </div>
              {"\n              "}
              <b className="perk__v">{"30+ services"}</b>
              <span className="perk__l">
                {"Design, engineering and strategy to choose from"}
              </span>
              {"\n            "}
            </li>
            {"\n            "}
            <li className="perk">
              {"\n              "}
              <div className="perk__art unl" aria-hidden="true">
                {"\n                "}
                <span
                  className="unl__brand"
                  style={
                    {
                      "--i": "0",
                      "--c": "#FCC80C",
                      "--t": "#151515",
                    } as React.CSSProperties
                  }
                >
                  {"N"}
                </span>
                {"\n                "}
                <span
                  className="unl__brand"
                  style={
                    { "--i": "1", "--c": "#3b9cf5" } as React.CSSProperties
                  }
                >
                  {"A"}
                </span>
                {"\n                "}
                <span
                  className="unl__brand"
                  style={
                    {
                      "--i": "2",
                      "--c": "#2fbf71",
                      "--t": "#0c2318",
                    } as React.CSSProperties
                  }
                >
                  {"K"}
                </span>
                {"\n                "}
                <span className="unl__seats">
                  <i style={{ "--c": "#8b5cf6" } as React.CSSProperties}>
                    {"S"}
                  </i>
                  <i style={{ "--c": "#f26d6d" } as React.CSSProperties}>
                    {"M"}
                  </i>
                  <i style={{ "--c": "#3b9cf5" } as React.CSSProperties}>
                    {"J"}
                  </i>
                  <i className="unl__plus">{"+"}</i>
                </span>
                {"\n              "}
              </div>
              {"\n              "}
              <b className="perk__v">{"Unlimited"}</b>
              <span className="perk__l">
                {"Users, brands and asset storage"}
              </span>
              {"\n            "}
            </li>
            {"\n          "}
          </ul>
          {"\n          "}
          <div className="perks__foot">
            {"\n            "}
            <div className="inds">
              {"\n              "}
              <span className="inds__k">{"Industries we work across"}</span>
              {"\n              "}
              <ul className="inds__list">
                <li>{"Startups"}</li>
                <li>{"Ecommerce"}</li>
                <li>{"Real Estate"}</li>
                <li>{"Healthcare"}</li>
                <li>{"Professional Services"}</li>
                <li>{"Tech & SaaS"}</li>
                <li>{"Events"}</li>
              </ul>
              {"\n            "}
            </div>
            {"\n            "}
            <a
              className="btn btn--yellow btn--lg"
              href="https://thedesignocracy.com/pricing/"
              data-magnetic=""
              data-track="pricing_plans"
            >
              {"See plans & pricing "}
              <span aria-hidden="true">{"→"}</span>
            </a>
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
