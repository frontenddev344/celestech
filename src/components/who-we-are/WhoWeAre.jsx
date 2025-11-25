import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import WhoWeAreLeft from "./WhoWeAreLeft";
import WhoWeAreRight from "./WhoWeAreRight";
import ExploreBtn from "./ExploreBtn";

const WhoWeAre = () => {
  const sectionRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const btn = btnRef.current;

    // Smooth motion with gsap.quickTo
    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

    const moveBtn = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      xTo(x - btn.offsetWidth / 2);
      yTo(y - btn.offsetHeight / 2);
    };

    const handleEnter = () => {
      gsap.to(btn, { scale: 1, duration: 0.4, ease: "power3.out" });
    };

    const handleLeave = () => {
      gsap.to(btn, { scale: 0, duration: 0.4, ease: "power3.in" });
    };

    section.addEventListener("mousemove", moveBtn);
    section.addEventListener("mouseenter", handleEnter);
    section.addEventListener("mouseleave", handleLeave);

    // Start hidden
    gsap.set(btn, { scale: 0 });

    return () => {
      section.removeEventListener("mousemove", moveBtn);
      section.removeEventListener("mouseenter", handleEnter);
      section.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative grid md:grid-cols-[2fr_1fr] items-center gap-6 lg:gap-20 overflow-hidden"
    >
      <WhoWeAreLeft />
      <WhoWeAreRight />

      {/* Floating Explore Button */}
      <div
        ref={btnRef}
        className="absolute top-0 left-0 pointer-events-none z-10"
      >
        <ExploreBtn />
      </div>
    </div>
  );
};

export default WhoWeAre;
