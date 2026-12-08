
"use client";

import { useState } from "react";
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/#home" className={styles.logo} onClick={closeMenu}>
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

        <nav className={styles.desktopNav}>
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={index === 0 ? styles.active : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.talkButton}>
            Let's talk
            <ArrowUpRight size={16} />
          </Link>

          <button
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <nav>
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
          Let's talk <ArrowUpRight size={18} />
        </Link>

        <span className={styles.mobileCaption}>
          MMrand — Digital Solutions
        </span>
      </div>
    </header>
  );
}
