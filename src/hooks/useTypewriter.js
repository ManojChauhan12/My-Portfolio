import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils/scroll";

// Types and deletes each word in turn. `words` must be a stable array.
export default function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 45, pause = 1400 } = {}) {
  const [reduced] = useState(prefersReducedMotion);
  // hold off while the loading intro is on screen (html.is-loading), then start typing
  const [waiting, setWaiting] = useState(() => document.documentElement.classList.contains("is-loading"));
  useEffect(() => {
    if (!waiting) return undefined;
    const root = document.documentElement;
    const mo = new MutationObserver(() => { if (!root.classList.contains("is-loading")) setWaiting(false); });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [waiting]);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || waiting) return undefined;
    const word = words[index];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timer = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduced, waiting, typeSpeed, deleteSpeed, pause]);

  return reduced ? words[0] : text;
}
