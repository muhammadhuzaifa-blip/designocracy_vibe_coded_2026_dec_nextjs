 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Work() {
  return (
    <section className="sheet sheet--paper work" id="work">
      {"\n      "}
      <div className="wrap">
        {"\n        "}
        <div className="head-row">
          {"\n          "}
          <h2 className="h2" data-split="">
            {"Work that ships. Results that stick."}
          </h2>
          {"\n          "}
          <div className="head-row__side" data-fade="">
            {"\n            "}
            <p className="lead">
              {"Recent redesigns. Drag each one to compare before and after."}
            </p>
            {"\n            "}
            <a className="btn btn--black" href="our-work/">
              {"Explore all work"}
            </a>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="portfolio" data-portfolio=""></div>
      {"\n    "}
    </section>
  );
}
