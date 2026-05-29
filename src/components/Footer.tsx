import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="brand-logo">
              <div className="logo-icon">✨</div>
              <div className="logo-text">
                AIGravity <span>Copy</span>
              </div>
            </a>
            <p className="footer-desc">
              用最前沿的技术，为创作者赋能。AIGravity 致力于为自媒体从业者及品牌方打造最极致、最高效的内容生产智能辅助工具。
            </p>
          </div>

          <div className="footer-links-group">
            <div className="footer-column">
              <h4 className="footer-col-title">产品链接</h4>
              <a href="#demo" className="footer-link-item">
                文案生成器
              </a>
              <a href="#features" className="footer-link-item">
                核心优势
              </a>
              <a href="#steps" className="footer-link-item">
                操作指引
              </a>
            </div>
            <div className="footer-column">
              <h4 className="footer-col-title">服务支持</h4>
              <a href="#" className="footer-link-item">
                使用条款
              </a>
              <a href="#" className="footer-link-item">
                隐私政策
              </a>
              <a href="#" className="footer-link-item">
                意见反馈
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 AIGravity Copy. 保留所有权利。</span>
          <span>设计语言：Sleek Tech & Premium Glassmorphism</span>
        </div>
      </div>
    </footer>
  );
}
