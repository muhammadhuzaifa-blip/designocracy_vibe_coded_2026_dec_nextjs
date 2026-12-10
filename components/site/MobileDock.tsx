 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function MobileDock() {
  return (
    <nav className="dock" aria-label="Page sections" data-dock="">
      {"\n    "}
      <i className="dock__pill" aria-hidden="true" data-dock-pill=""></i>
      {"\n    "}
      <a href="#services">{"Services"}</a>
      {"\n    "}
      <a href="#reviews">{"Reviews"}</a>
      {"\n    "}
      <a href="#how">{"Process"}</a>
      {"\n    "}
      <a href="#work">{"Work"}</a>
      {"\n    "}
      <a href="#team">{"Team"}</a>
      {"\n    "}
      <a href="#plans">{"Pricing"}</a>
      {"\n    "}
      <a href="#faq">{"FAQ"}</a>
      {"\n  "}
    </nav>
  );
}
