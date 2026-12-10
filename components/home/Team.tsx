 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Team() {
  return (
    <section className="sheet sheet--white team tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-white" id="team">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="sphere-chrome"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="team__head wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <h2 className="h2 tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance" data-split="">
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
      <div className="team__foot wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]" data-fade="">
        {"\n        "}
        <p className="lead tw:max-w-[46ch] tw:text-[clamp(18px,1.4vw,21px)] tw:text-[var(--muted)] tw:text-pretty">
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
