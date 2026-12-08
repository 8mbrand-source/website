
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./Header.module.scss";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Cases", href: "/#portfolio" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${
        scrolled ? styles.scrolled : ""
      } ${menuOpen ? styles.menuActive : ""}`}
    >
      <div className={styles.container}>
        <Link
          href="/#home"
          className={styles.logo}
          onClick={closeMenu}
          aria-label="MMrand Digital Solutions Home"
        >
          <Image
            src="/images/mbrand.png"
            alt="MMrand Digital Solutions"
            width={180}
            height={60}
            priority
            style={{
              width: "160px",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Link>

        <nav
          className={styles.desktopNav}
          aria-label="Main navigation"
        >
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={index === 0 ? styles.active : ""}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link
            href="/contact"
            className={styles.talkButton}
            onClick={closeMenu}
          >
            Let's talk
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className={styles.mobileContact}
          onClick={closeMenu}
        >
          Let's talk
          <ArrowUpRight size={18} />
        </Link>

        <span className={styles.mobileCaption}>
          MMrand — Digital Solutions
        </span>
      </div>
    </header>
  );
}
