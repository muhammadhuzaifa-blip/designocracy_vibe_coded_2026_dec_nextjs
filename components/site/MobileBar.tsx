 
// Ported from the original homepage. Keep data attributes: the animation controllers use them.
export function MobileBar() {
  return (
    <div className="mbar" data-mbar="">
      {"\n    "}
      <a
        className="btn btn--black"
        href="https://thedesignocracy.com/contact/"
        data-track="book_mbar"
      >
        {"Book a Strategy Call"}
      </a>
      {"\n    "}
      <a
        className="mbar__call"
        href="tel:8559551486"
        aria-label="Call us"
        data-track="call_mbar"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"></path>
        </svg>
      </a>
      {"\n  "}
    </div>
  );
}
