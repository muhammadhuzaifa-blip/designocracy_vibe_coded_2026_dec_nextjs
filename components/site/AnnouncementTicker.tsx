 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function AnnouncementTicker() {
  return (
    <div className="ticker" aria-label="Announcement">
      {"\n    "}
      <div className="ticker__track" data-marquee="38">
        {"\n      "}
        <span>
          {
            "Trusted by 200+ brands across the US, Middle East and Southeast Asia"
          }
        </span>
        <i aria-hidden="true"></i>
        {"\n      "}
        <span>{"Turnaround from 24 hours"}</span>
        <i aria-hidden="true"></i>
        {"\n      "}
        <span>{"98% of projects ship on time or early"}</span>
        <i aria-hidden="true"></i>
        {"\n    "}
      </div>
      {"\n  "}
    </div>
  );
}
