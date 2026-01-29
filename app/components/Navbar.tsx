"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSearch, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar burger-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container navbar-container d-flex align-items-center justify-content-between">

          {/* LEFT (mobile): Hamburger */}
          <div className="mobile-hamburger">
            <FiMenu onClick={() => setIsOpen(true)} />
          </div>

          {/* LEFT (desktop): Logo + Links */}
          <div className="desktop-left d-flex align-items-center">
            <Link href="/" className="burger-logo me-5">
              BurgerHub
            </Link>

            <ul className="navbar-nav flex-row">
              {navItems.map((item) => (
                <li className="nav-item" key={item.name}>
                  <Link
                    href={item.href}
                    className={`burger-nav-link ${
                      pathname === item.href ? "active" : ""
                    }`}
                  >
                    {item.name}
                 
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CENTER (mobile): Logo */}
          <Link href="/" className="burger-logo mobile-logo">
            BurgerHub
          </Link>

          {/* RIGHT */}
          <div className="d-flex align-items-center gap-4">
          
             <Link href="/order">
    <button type="button" className="nav-order-btn">
      Order Now
    </button>
  </Link>
          </div>

        </div>
      </nav>

      {/* SIDEBAR */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <span>Menu</span>
          <FiX onClick={() => setIsOpen(false)} />
        </div>

        <ul className="sidebar-links">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} onClick={() => setIsOpen(false)}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* OVERLAY */}
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)} />}
    </>
  );
}
