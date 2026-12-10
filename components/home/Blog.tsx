 
import { BlogPosts } from "./BlogPosts";
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Blog() {
  return (
    <section className="sheet sheet--paper blog tw:relative tw:m-[var(--gap)] tw:overflow-clip tw:rounded-[var(--radius)] tw:py-[clamp(88px,10vw,150px)] tw:origin-top tw:bg-[var(--paper)]" id="blog">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="mark-yellow"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="wrap tw:mx-auto tw:w-full tw:max-w-[calc(var(--wrap)+2*var(--pad))] tw:px-[var(--pad)]">
        {"\n        "}
        <div className="head-row">
          {"\n          "}
          <h2 className="h2 tw:max-w-[15ch] tw:text-[clamp(36px,4.6vw,68px)] tw:leading-[1.04] tw:font-semibold tw:tracking-[-.04em] tw:text-balance" data-split="">
            {"Guides from the team."}
          </h2>
          {"\n          "}
          <div className="head-row__side" data-fade="">
            {"\n            "}
            <p className="lead tw:max-w-[46ch] tw:text-[clamp(18px,1.4vw,21px)] tw:text-[var(--muted)] tw:text-pretty">
              {
                "Practical guides on web design, conversion and marketing, written by the people doing the work."
              }
            </p>
            {"\n            "}
            <a className="btn btn--black tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a]" href="blog/">
              {"View all articles"}
            </a>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n        "}
        <BlogPosts />
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
