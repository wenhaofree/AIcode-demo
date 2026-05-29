import React from "react";

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">核心优势</span>
          <h2 className="section-title">
            告别传统文案折磨，开启{" "}
            <span className="gradient-text">AI 创作新纪元</span>
          </h2>
          <p className="section-desc">
            深度契合自媒体算法的智能文案排版逻辑，为您的每一次发布插上爆款的翅膀。
          </p>
        </div>

        <div className="features-grid">
          {/* Card 1: Instant AI generation */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              {/* Custom premium flash SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <h3 className="feature-title">秒级智能生成</h3>
            <p className="feature-description">
              搭载先进的灵感启发引擎，只需输入文案主题或核心产品词，在秒级之内为您提供多种角度、情感丰富的极速创作，终结枯竭写作阻碍。
            </p>
          </div>

          {/* Card 2: Multi-Platform Styles */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              {/* Custom layout style SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <line x1="15" y1="3" x2="15" y2="21"></line>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="3" y1="15" x2="21" y2="15"></line>
              </svg>
            </div>
            <h3 className="feature-title">全平台风格适配</h3>
            <p className="feature-description">
              无论是以高颜值、感性种草为标签的“小红书爆款”，追求专业、长文干货的“公众号推送”，还是快节奏、强反转的“短视频黄金前3秒脚本”，均能精准拿捏风格。
            </p>
          </div>

          {/* Card 3: Viral hook rules */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              {/* Custom optimization hook SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
            </div>
            <h3 className="feature-title">爆款转化语法</h3>
            <p className="feature-description">
              结合消费心理学，预设大量经典黄金吸睛标题公式。内置海量热词、高转化情绪词，并自动排版丰富的 Emoji 表情，大幅提高完读率和互动转化。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
