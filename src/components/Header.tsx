import { useEffect, useRef, useState } from "react";
import { navigationItems } from "../data/navigation";
import "../styles/header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const button = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    const mobile = window.matchMedia(
      "(max-width: 900px)"
    );

    function update() {
      setScrolled(window.scrollY > 12);
    }

    update();

    window.addEventListener("scroll", update, {
      passive: true,
    });

    mobile.addEventListener("change", close);

    return () => {
      window.removeEventListener(
        "scroll",
        update
      );

      mobile.removeEventListener(
        "change",
        close
      );
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        button.current?.focus();
      }
    }

    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener(
        "keydown",
        escape
      );
    };
  }, [open]);

  return (
    <header
      className="site-header"
      data-glass={scrolled || open}
    >
      <a
        href="#main-content"
        className="skip-link"
        onClick={close}
      >
        Skip to main content
      </a>

      <div className="header-container">
        <a
          className="brand"
          href="#home"
          aria-label="JB. — Judene Brown, Home"
          onClick={close}
        >
          JB<span>.</span>
        </a>

        <button
          ref={button}
          type="button"
          className="menu-toggle"
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() =>
            setOpen((value) => !value)
          }
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={
            open
              ? "primary-navigation is-open"
              : "primary-navigation"
          }
        >
          <ul className="navigation-list">
            {navigationItems.map(
              ({ label, href }) => (
                <li key={href}>
                  <a
                    className="navigation-link"
                    href={href}
                    onClick={close}
                  >
                    {label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}