 
import { BlogPosts } from "./BlogPosts";
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function Blog() {
  return (
    <section className="sheet sheet--paper blog" id="blog">
      {"\n      "}
      <span
        className="obj-anchor obj-anchor--right"
        data-obj="mark-yellow"
        aria-hidden="true"
      ></span>
      {"\n      "}
      <div className="wrap">
        {"\n        "}
        <div className="head-row">
          {"\n          "}
          <h2 className="h2" data-split="">
            {"Guides from the team."}
          </h2>
          {"\n          "}
          <div className="head-row__side" data-fade="">
            {"\n            "}
            <p className="lead">
              {
                "Practical guides on web design, conversion and marketing, written by the people doing the work."
              }
            </p>
            {"\n            "}
            <a className="btn btn--black" href="blog/">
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
