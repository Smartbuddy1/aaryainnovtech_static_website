import React from "react";

export default function SiteLink({ href, onNavigate, children, ...props }) {
  function handleClick(event) {
    if (!onNavigate || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate();
  }

  return <a href={href} onClick={handleClick} {...props}>{children}</a>;
}
