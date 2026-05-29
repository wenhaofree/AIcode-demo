"use client";

import React, { useState, useEffect, useRef } from "react";

const demoTemplates = {
  xiaohongshu: `🔥【听我劝！买前必看！{{topic}}真香爆表了！】\n\n姐妹们！真的大写的一个服气😭！之前为同类产品交了多少智商税，直到入手了【{{topic}}】！\n\n✨ 简直就是我的本命好物：\n• 亮点①：颜值逆天，拿到手就质感十足，超级百搭！\n• 亮点②：实用性能打，精准直击核心痛点，省心提效 80%！\n• 亮点③：平价天花板，性价比直接拉满，买它绝不踩雷！\n\n后悔没有早点发现！姐妹们闭眼冲，听我的，囤它就完事了！👇\n\n#{{topic}} #小红书爆款 #宝藏好物推荐 #日常分享 #提升幸福感`,
  wechat: `💡【深度分析：关于 {{topic}} 的底层逻辑与避坑指南】\n\n在这个追求效率的时代，我们经常面临许多消费选择。今天，我们就来深度扒一扒最近讨论度居高不下的【{{topic}}】。\n\n📌 一、为什么它能成为行业爆款？\n【{{topic}}】在产品构思之初，就完美融合了人性化体验与高效的运作逻辑，从根本上重塑了用户的工作/生活流程。\n\n📌 二、常见选购误区与防坑技巧：\n1. 盲目跟风买便宜山寨，忽略核心安全与寿命保修；\n2. 忽视配套生态的使用体验，限制了原有性能的发挥。\n\n📌 三、如何最大化发挥其效能？\n建议结合科学的日常维护计划，在合适的场景中深度释放其提效潜力。\n\n如果你觉得本期科普对你有启发，欢迎点赞、在看并转发给纠结的朋友！\n\n#{{topic}} #硬核科普 #干货分享 #理性消费 #自媒体指南`,
  video: `🎬【短视频爆款脚本 | {{topic}} 痛点爆款直击】\n\n📌 [视频配置]\n• 时长：30-40秒\n• BGM：强节奏感动感电音\n\n🎥 [分镜动作与台词脚本]\n\n▶️ 00:00 - 00:05 【黄金前3秒切入】\n• 画面：演员面带愁容，烦躁地拍打桌面，表情抓狂。\n• 旁白（大声高亢）："救命！你还在被传统的低效琐事折磨吗？为什么别人都搞定了你还在加班？"\n\n▶️ 00:05 - 00:15 【神器登场·反转特写】\n• 画面：演员突然眼神发亮，酷炫切入【{{topic}}】特写，伴随震撼音效。\n• 旁白（神秘且激动）："别慌！用它！自媒体人新宠【{{topic}}】来了！这简直就是开挂级别的提效！"\n\n▶️ 00:15 - 00:30 【核心演示·功能展开】\n• 画面：快剪动作！展示使用【{{topic}}】后的飞速变化，演员露出放松自信的笑容。\n• 旁白（语速加快、疯狂安利）："你看！以前需要折腾大半天的杂事，现在用它3秒一键搞定！更稳定、更智能，提效80%真的不是吹的！"\n\n▶️ 00:30 - 00:40 【强力号召·行动转化】\n• 画面：演员将手指向屏幕下方，做出点击引导动作。\n• 旁白（诚恳热情）："现在点击视频左下角链接，限时特惠体验！早买早享受，别等恢复原价才拍大腿！"\n\n#{{topic}} #短视频脚本 #效率提效 #好物推荐 #自媒体运营`
};

type StyleKey = "xiaohongshu" | "wechat" | "video";

export default function Playground() {
  const [topic, setTopic] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<StyleKey>("xiaohongshu");
  const [generating, setGenerating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [loadingState, setLoadingState] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    isSuccess: boolean;
    show: boolean;
  } | null>(null);

  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const outputContainerRef = useRef<HTMLDivElement>(null);

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(t => clearTimeout(t));
    timeoutsRef.current = [];
  };

  useEffect(() => {
    const handleImportTopic = (e: Event) => {
      const customEvent = e as CustomEvent<{ topic: string }>;
      if (customEvent.detail && customEvent.detail.topic) {
        setTopic(customEvent.detail.topic);
        showToast("已成功导入天气灵感主题！✨", true);
      }
    };
    window.addEventListener("importWeatherTopic", handleImportTopic);

    return () => {
      clearTimeouts();
      window.removeEventListener("importWeatherTopic", handleImportTopic);
    };
  }, []);

  // Show Toast notification
  const showToast = (message: string, isSuccess = false) => {
    setToast({ message, isSuccess, show: true });
    
    // Auto hide after 2.5s
    const t1 = setTimeout(() => {
      setToast(prev => (prev ? { ...prev, show: false } : null));
    }, 2500);
    
    timeoutsRef.current.push(t1);
  };

  // Autoscroll output container to bottom during typing
  useEffect(() => {
    if (outputContainerRef.current) {
      outputContainerRef.current.scrollTop = outputContainerRef.current.scrollHeight;
    }
  }, [displayText]);

  const typeWriterEffect = (text: string, speed = 6): Promise<void> => {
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

  const handleGenerate = async () => {
    if (generating) return;

    const trimmedTopic = topic.trim();
    if (!trimmedTopic) {
      showToast("请先输入主题！");
      return;
    }

    setGenerating(true);
    setLoadingState(true);
    setShowResult(false);
    setDisplayText("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: trimmedTopic,
          style: selectedStyle,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `请求失败，状态码: ${response.status}`);
      }

      const data = await response.json();

      // Check if API Key is missing and show guide
      if (data.error === "api_key_missing") {
        setGenerating(false);
        setLoadingState(false);
        showToast("⚠️ 未配置 API 密钥，请查看指示", false);
        setDisplayText(data.message);
        setShowResult(true);
        return;
      }

      if (data.error) {
        throw new Error(data.message || "生成文案时发生未知错误");
      }

      setLoadingState(false);
      setShowResult(true);

      const generatedText = data.text;
      await typeWriterEffect(generatedText, 6);

      showToast("爆款文案生成成功！可以在右下角一键复制", true);
    } catch (error: any) {
      console.error("AI Generation Error:", error);
      setLoadingState(false);
      showToast(error.message || "智能生成出错，请稍后重试！");
    } finally {
      setGenerating(false);
    }
  };

  const handleClear = () => {
    if (generating) return;
    setTopic("");
    setDisplayText("");
    setShowResult(false);
    setLoadingState(false);
    showToast("已成功清空输入与生成结果", true);
  };

  const handleCopy = async () => {
    if (!displayText) return;

    try {
      await navigator.clipboard.writeText(displayText);
      triggerCopySuccess();
    } catch (err) {
      // Fallback
      const tempText = document.createElement("textarea");
      tempText.value = displayText;
      document.body.appendChild(tempText);
      tempText.select();
      document.execCommand("copy");
      document.body.removeChild(tempText);
      triggerCopySuccess();
    }
  };

  const triggerCopySuccess = () => {
    showToast("文案结果已成功复制到剪贴板！", true);
    setIsCopied(true);
    const t = setTimeout(() => {
      setIsCopied(false);
    }, 2000);
    timeoutsRef.current.push(t);
  };

  return (
    <section className="demo-playground" id="demo">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`demo-toast ${toast.isSuccess ? "demo-toast-success" : ""} ${
            toast.show ? "show" : ""
          }`}
          style={{ transition: "all 0.3s ease" }}
        >
          <span className="emoji">{toast.isSuccess ? "✓" : "⚠️"}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <div className="container">
        <div className="section-header">
          <span className="section-badge">在线体验</span>
          <h2 className="section-title">
            灵感即刻变现，试用 <span className="gradient-text">AI 创作沙盒</span>
          </h2>
          <p className="section-desc">
            无需跳转，直接在下方输入您的主题，体验 AI 灵感生成的强大魅力。
          </p>
        </div>

        <div className="demo-grid">
          {/* Left Configuration Panel */}
          <div className="demo-card demo-config-card">
            <div className="demo-card-header">
              <div className="demo-card-title">
                <span style={{ fontSize: "18px" }}>🛠️</span>
                <span>配置生成参数</span>
              </div>
            </div>

            {/* 1. Textarea */}
            <div className="demo-form-group">
              <label className="demo-form-label" htmlFor="demoThemeInput">
                第一步：输入您的产品或文案主题
              </label>
              <div className="demo-textarea-wrapper">
                <textarea
                  id="demoThemeInput"
                  className="demo-textarea"
                  placeholder="请输入文案主题，例如：无线降噪耳机，HIFI音质，超长续航，舒适佩戴...&#10;输入越详细，生成的文案越懂你。"
                  maxLength={200}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  disabled={generating}
                />
                <div className="demo-textarea-footer">
                  <span>支持 200 字以内的描述</span>
                  <span>
                    <span id="demoCharCount">{topic.length}</span>/200
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Style selector */}
            <div className="demo-form-group">
              <label className="demo-form-label">第二步：选择平台文案风格</label>
              <div className="demo-style-grid">
                <label className="demo-style-label">
                  <input
                    type="radio"
                    name="demoStyle"
                    value="xiaohongshu"
                    checked={selectedStyle === "xiaohongshu"}
                    onChange={() => setSelectedStyle("xiaohongshu")}
                    disabled={generating}
                  />
                  <div className="demo-style-btn">
                    <span className="emoji">📕</span>
                    <span>小红书风格</span>
                  </div>
                </label>
                <label className="demo-style-label">
                  <input
                    type="radio"
                    name="demoStyle"
                    value="wechat"
                    checked={selectedStyle === "wechat"}
                    onChange={() => setSelectedStyle("wechat")}
                    disabled={generating}
                  />
                  <div className="demo-style-btn">
                    <span className="emoji">📝</span>
                    <span>公众号风格</span>
                  </div>
                </label>
                <label className="demo-style-label">
                  <input
                    type="radio"
                    name="demoStyle"
                    value="video"
                    checked={selectedStyle === "video"}
                    onChange={() => setSelectedStyle("video")}
                    disabled={generating}
                  />
                  <div className="demo-style-btn">
                    <span className="emoji">🎬</span>
                    <span>短视频风格</span>
                  </div>
                </label>
              </div>
            </div>

            {/* 3. Actions */}
            <div className="demo-actions-grid">
              <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={generating}
                style={{ padding: "12px 24px", fontSize: "14.5px" }}
              >
                {generating ? (
                  <span>🔮 正在智能生成中...</span>
                ) : (
                  <span>✨ 生成文案</span>
                )}
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleClear}
                disabled={generating}
                style={{ padding: "12px 24px", fontSize: "14.5px" }}
              >
                <span>🔄 清空内容</span>
              </button>
            </div>
          </div>

          {/* Right Output Canvas */}
          <div className="demo-card demo-output-card">
            <div className="demo-card-header">
              <div className="demo-card-title">
                <span style={{ fontSize: "18px" }}>📄</span>
                <span>智能灵感生成画布</span>
              </div>
              {showResult && (
                <span
                  id="demoStatusBadge"
                  style={{
                    fontSize: "11px",
                    background: "rgba(139,92,246,0.1)",
                    color: "var(--primary)",
                    padding: "4px 10px",
                    borderRadius: "50px",
                    display: "inline-block",
                    fontWeight: 700
                  }}
                >
                  已生成
                </span>
              )}
            </div>

            <div className="demo-output-container" ref={outputContainerRef}>
              {/* Empty State */}
              {!loadingState && !showResult && (
                <div className="demo-empty-state" id="demoEmptyState">
                  {/* Custom SVG */}
                  <svg
                    className="demo-empty-icon"
                    viewBox="0 0 80 80"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v72a2 2 0 0 0 2 2h68a2 2 0 0 0 2-2V19z"></path>
                    <path d="M14 2v17h62"></path>
                    <path d="M14 2h62L14 19z"></path>
                    <line x1="24" y1="36" x2="56" y2="36"></line>
                    <line x1="24" y1="48" x2="56" y2="48"></line>
                    <line x1="24" y1="60" x2="44" y2="60"></line>
                  </svg>
                  <h4 className="demo-empty-title">准备好捕捉灵感了吗？</h4>
                  <p className="demo-empty-desc">
                    在左侧输入您的创意文案主题，选择发布平台风格，智能 AI 灵感引擎将在此处挥洒您的创意。
                  </p>
                </div>
              )}

              {/* Loading State */}
              {loadingState && (
                <div className="demo-loading-state" id="demoLoadingState" style={{ display: "flex" }}>
                  <div className="demo-spinner"></div>
                  <span className="demo-loading-text">
                    🔮 AI 正在思考爆款词汇并排版中...
                  </span>
                </div>
              )}

              {/* Result State */}
              {showResult && (
                <div className="demo-result-content" id="demoResultContent" style={{ display: "block" }}>
                  {displayText.split("\n").map((line, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                  {generating && <span className="mock-cursor"></span>}
                </div>
              )}
            </div>

            {/* Copy toolbar */}
            {showResult && (
              <div
                className="demo-toolbar"
                id="demoToolbar"
                style={{ display: "flex" }}
              >
                <button
                  className="btn btn-secondary demo-btn-copy"
                  id="demoCopyBtn"
                  onClick={handleCopy}
                  style={{
                    background: isCopied ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "",
                    color: isCopied ? "white" : "",
                    borderColor: isCopied ? "transparent" : ""
                  }}
                >
                  {isCopied ? (
                    <span>✓ 复制成功!</span>
                  ) : (
                    <span>📋 一键复制结果</span>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
