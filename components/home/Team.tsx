 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Team() {
  return (
    <section className="sheet sheet--white team" id="team">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="sphere-chrome"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="team__head wrap">
        {"\n        "}
        <h2 className="h2" data-split="">
          {"Small team. Senior people."}
        </h2>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="team__stage" data-team-stage="">
        {"\n        "}
        <p className="team__bg" aria-hidden="true">
          {"big launches"}
        </p>
        {"\n        "}
        <ul
          className="ring"
          data-team-ring=""
          aria-label="The Designocracy team"
        ></ul>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="team__foot wrap" data-fade="">
        {"\n        "}
        <p className="lead">
          {
            "No account managers in the middle. Every project gets a dedicated project manager, and you always have direct access to the people doing the work."
          }
        </p>
        {"\n        "}
        <a className="link-arrow" href="about-us/" data-track="team_more">
          {"Know more about us "}
          <span aria-hidden="true">{"→"}</span>
        </a>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
