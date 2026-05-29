"use client";

import React, { useState, useEffect, useRef } from "react";

interface Preset {
  topic: string;
  result: string;
}

const mockPresets: Preset[] = [
  {
    topic: "夏日避暑便携挂脖风扇 ❄️",
    result: `🔥【姐妹们听我劝！千万别乱买降温挂脖风扇...直到我用了这个！】\n\n真的笑死，之前被各种大风噱头的网红风扇交了好多智商税😭，直到遇到这个【夏日便携风扇】！直接当场封神了！！\n\n✨ 简直就是移动的小空调：\n• 亮点①：不仅颜值超高，原木配色太有夏日慵懒感了！\n• 亮点②：超长24小时续航，出门在外完全没有电量焦虑！\n• 亮点③：静音无刷电机，办公室吹风也完全听不见声音，绝！\n\n闭眼冲不踩雷！抢到就是赚到！👇\n\n#夏日便携风扇 #自媒体种草推荐 #高性价比好物`
  },
  {
    topic: "抗初老敏感肌修护面霜 🧴",
    result: `🔥【自媒体老实人说真心话：敏感肌熬夜党有救了！】\n\n最近风很大的抗老修护面霜大家都纠结该不该冲吧？作为一个用了整整7天的烂脸熬夜肌，今天用良心和你们聊聊真实体验！\n\n📌 真实痛点对比：\n传统修护面霜质地厚重容易闷痘，而这只面霜做到了水感乳霜质地，7天内泛红退了90%，小细纹也饱满起来了！\n\n认准专利成分！姐妹们别盲目跟风，这个真的推荐！❤️\n\n#抗初老面霜 #敏感肌修护 #真心种草 #提升生活幸福感`
  },
  {
    topic: "极简风高颜值办公桌面改造 💻",
    result: `💡【桌面极简改造：这几样平价好物瞬间拉高工作区背景】\n\n今天不整虚的，纯干货分享！关于高效自律的书房/桌面改造，其实只需要注意三点：\n\n📌 核心逻辑：\n1. 统一色系（原木/奶白/黑白灰）\n2. 隐藏线缆（集线盒直接提升50%整洁度）\n3. 挑选具有质感的功能摆件\n\n想要提高每日办公学习的幸福感，快整一个你的极简桌面吧！✨\n\n#桌面改造 #极简风桌面 #自媒体人干货 #效率工具`
  }
];

export default function Hero() {
  const [topic, setTopic] = useState("夏日便携风扇");
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [statusText, setStatusText] = useState("已就绪");
  const presetIndexRef = useRef(0);
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);

  // Clear all pending timeouts
  const clearTimeouts = () => {
    timeoutsRef.current.forEach(t => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const typeWriterEffect = (text: string, speed = 8): Promise<void> => {
    return new Promise((resolve) => {
      let i = 0;
      setDisplayText("");

      const type = () => {
        if (i < text.length) {
          const char = text.charAt(i);
          setDisplayText(prev => prev + char);
          i++;
          const t = setTimeout(type, speed);
          timeoutsRef.current.push(t);
        } else {
          resolve();
        }
      };
      type();
    });
  };

  const triggerMockGeneration = async () => {
    if (isTyping) return;
    setIsTyping(true);
    clearTimeouts();

    const currentPreset = mockPresets[presetIndexRef.current];
    setTopic(currentPreset.topic);
    setDisplayText("");
    setStatusText("🔮 思考中...");

    // 1.5s thinking delay
    const p1 = new Promise<void>(resolve => {
      const t = setTimeout(resolve, 1500);
      timeoutsRef.current.push(t);
    });
    await p1;

    setStatusText("🚀 正在生成...");
    await typeWriterEffect(currentPreset.result, 8);
    setStatusText("已生成");

    setIsTyping(false);
    presetIndexRef.current = (presetIndexRef.current + 1) % mockPresets.length;
  };

  useEffect(() => {
    // Initial delay trigger
    const initialTimeout = setTimeout(() => {
      triggerMockGeneration();
    }, 500);
    
    timeoutsRef.current.push(initialTimeout);

    return () => {
      clearTimeouts();
    };
  }, []);

  return (
    <section className="hero">
      <div className="container hero-grid">
        {/* Hero Left Texts */}
        <div className="hero-left">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            🚀 Next-Gen AI Copywriting v2.0
          </div>
          <h1 className="hero-title">
            灵感触手可及，让每一篇<span className="gradient-text">文案都成为爆款</span>
          </h1>
          <p className="hero-subtitle">
            专为自媒体创作者、运营人员和内容创作者打造的智能灵感引擎。输入您的主题，秒级生成吸引眼球的黄金标题与营销文案，打破创作瓶颈。
          </p>
          <div className="hero-btn-group">
            <a href="#demo" className="btn btn-primary">
              <span>立即免费体验</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="arrow-icon"
                style={{ transition: "transform 0.3s" }}
              >
                <path
                  d="M6.75 13.5L11.25 9L6.75 4.5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#steps" className="btn btn-secondary">
              查看使用步骤
            </a>
          </div>

          {/* Social proof stats row */}
          <div className="hero-proof">
            <div className="proof-item">
              <span className="proof-number">98%</span>
              <span className="proof-label">用户灵感激发率</span>
            </div>
            <div className="proof-item">
              <span className="proof-number">80%+</span>
              <span className="proof-label">创作效率提升</span>
            </div>
            <div className="proof-item">
              <span className="proof-number">10,000+</span>
              <span className="proof-label">爆款案例学习库</span>
            </div>
          </div>
        </div>

        {/* Hero Right Interaction Simulation Mockup */}
        <div className="hero-right">
          <div className="hero-preview">
            <div className="preview-shadow-blob"></div>

            {/* Rounded Glass Card Mockup */}
            <div className="preview-card">
              <div className="preview-header">
                <div className="header-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="header-title-badge">
                  <span>⚡ AI 实时灵感模拟</span>
                </div>
              </div>

              {/* Form elements inside mockup */}
              <div className="mock-input-box">
                <span className="mock-label">输入关键词/创意方向</span>
                <div className="mock-input" id="mockInput">
                  {topic}
                </div>
              </div>

              <div className="mock-settings">
                <div className="mock-select">📕 小红书爆款</div>
                <div className="mock-select">🌟 爆款吸睛</div>
              </div>

              <button
                className="mock-btn"
                id="mockGenBtn"
                onClick={triggerMockGeneration}
                disabled={isTyping}
                style={{ opacity: isTyping ? 0.8 : 1 }}
              >
                <span>✨ 一键生成灵感</span>
              </button>

              {/* Output stream preview inside mockup */}
              <div className="mock-output-area">
                <div className="mock-output-header">
                  <span>📄 智能画布生成结果</span>
                  <span style={{ color: "var(--primary)" }}>{statusText}</span>
                </div>
                <div className="mock-output-body" id="mockOutput">
                  {displayText.split("\n").map((line, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                  {isTyping && <span className="mock-cursor"></span>}
                </div>
              </div>
            </div>

            {/* Floating visual stickers */}
            <div className="floating-tag floating-tag-1">
              <span className="tag-dot" style={{ background: "#ef4444" }}></span>
              <span>📕 小红书爆款一键生成</span>
            </div>
            <div className="floating-tag floating-tag-2">
              <span className="tag-dot" style={{ background: "#10b981" }}></span>
              <span>🎬 短视频脚本提效 80%</span>
            </div>
            <div className="floating-tag floating-tag-3">
              <span className="tag-dot" style={{ background: "#3b82f6" }}></span>
              <span>⚡ 解决撰写阻碍</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
