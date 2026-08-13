"use client";

import React from "react";

interface ScrollLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;

  try {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch {
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  }

  window.history.replaceState(null, "", `#${id}`);
};

const ScrollLink = ({ href, children, className, onClick }: ScrollLinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const id = href.replace("#", "");
    scrollToSection(id);
    if (onClick) onClick();
  };

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
};

export default ScrollLink;
