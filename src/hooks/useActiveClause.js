import { useEffect, useState } from "react";

export default function useActiveClause() {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const cards = document.querySelectorAll("[data-clause]");
    if (cards.length === 0) return;

    function updateActiveClause() {
      const offset =
        parseFloat(getComputedStyle(cards[0]).scrollMarginTop) || 0;
      let currentId = null;

      for (const card of cards) {
        if (card.getBoundingClientRect().top > offset + 1) break;
        currentId = card.id;
      }

      setActiveId(currentId);
    }

    updateActiveClause();
    window.addEventListener("scroll", updateActiveClause, { passive: true });
    window.addEventListener("resize", updateActiveClause);

    return () => {
      window.removeEventListener("scroll", updateActiveClause);
      window.removeEventListener("resize", updateActiveClause);
    };
  }, []);

  return activeId;
}
