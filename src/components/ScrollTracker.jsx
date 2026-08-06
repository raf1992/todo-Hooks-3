import { useLayoutEffect, useState } from "react";

function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);

  useLayoutEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <h2>8. useLayoutEffect</h2>
      <p>Posisi Scroll: {scrollY}px</p>

      <div style={{ height: "800px" }}>
        Scroll ke bawah untuk melihat perubahan.
      </div>
    </div>
  );
}

export default ScrollTracker;