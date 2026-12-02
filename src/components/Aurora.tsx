// Soft, slowly drifting blurred colour glows (an "aurora") plus a faint dot grid.
// Pure CSS animation (see .aurora-* in globals.css), no JavaScript.
export default function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />
      <div className="dot-grid absolute inset-0" />
    </div>
  );
}
