import { useEffect, useRef, useState } from "react";
import { navigationItems } from "../data/navigation";
import "../styles/header.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Close the mobile menu using Escape.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Reset mobile navigation when switching to desktop.
  useEffect(() => {
    const mobileViewport = window.matchMedia(
      "(max-width: 900px)"
    );

    function handleViewportChange(
      event: MediaQueryListEvent
    ) {
      if (!event.matches) {
        setIsMenuOpen(false);
      }
    }

    mobileViewport.addEventListener(
      "change",
      handleViewportChange
    );

    return () => {
      mobileViewport.removeEventListener(
        "change",
        handleViewportChange
      );
    };
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="header-container">
        <a
          className="brand"
          href="#home"
          aria-label="JB. — Judene Brown, Home"  
          onClick={closeMenu}
        >
          JB<span>.</span>
        </a>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() =>
            setIsMenuOpen((previous) => !previous)
          }
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation ${
            isMenuOpen ? "is-open" : ""
          }`}
          aria-label="Primary navigation"
        >
          <ul className="navigation-list">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="navigation-link"
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}