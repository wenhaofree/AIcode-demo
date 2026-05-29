import React from "react";

export default function CTA() {
  return (
    <section className="cta-banner" id="cta">
      <div className="container">
        <div className="cta-wrapper">
          <div className="cta-circle cta-circle-1"></div>
          <div className="cta-circle cta-circle-2"></div>

          <h2 className="cta-title">别让低效的创作，局限了你的流量</h2>
          <p className="cta-subtitle">
            立即加入数万名自媒体人、品牌运营和独立创作者的行列。用智能 AI 重塑您的内容生产流，将灵感化作引流利器。
          </p>
          <a href="#demo" className="btn btn-cta">
            立即免费体验
          </a>
        </div>
      </div>
    </section>
  );
}
