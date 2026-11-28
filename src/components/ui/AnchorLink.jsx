import { scrollToId } from "../../utils/scroll";

// In-page link with smooth scrolling. Falls back to a normal anchor for
// ctrl/cmd/shift/middle clicks so "open in new tab" still works.
export default function AnchorLink({ to, onClick, children, ...rest }) {
  const handle = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (onClick) onClick(e);
    scrollToId(to);
  };
  return (
    <a href={`#${to}`} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
