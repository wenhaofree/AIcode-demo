"use client";

import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarStyle = scrolled
    ? {
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
        height: "70px",
      }
    : {};

  return (
    <nav className="navbar" style={navbarStyle}>
      <div className="container navbar-container">
        <a href="#" className="brand-logo">
          <div className="logo-icon">✨</div>
          <div className="logo-text">
            AIGravity <span>Copy</span>
          </div>
        </a>

        <ul className="nav-links">
          <li>
            <a href="#features" className="nav-link">
              核心优势
            </a>
          </li>
          <li>
            <a href="#demo" className="nav-link">
              在线体验
            </a>
          </li>
          <li>
            <a href="#steps" className="nav-link">
              使用步骤
            </a>
          </li>
          <li>
            <a href="#cta" className="nav-link">
              关于产品
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <a href="#demo" className="btn btn-primary nav-btn">
            立即免费体验
          </a>
        </div>

        {/* Mobile Menu Toggle Button (Direct Redirect to Tool on mobile clicks) */}
        <a href="#demo" className="menu-toggle" aria-label="进入生成器">
          ⚡
        </a>
      </div>
    </nav>
  );
}
