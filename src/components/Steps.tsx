"use client";

import React, { useState } from "react";

export default function Steps() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const stepsList = [
    { id: 1, label: "输入主题", title: "只需一句话，描述您的产品或卖点" },
    { id: 2, label: "选择风格", title: "多重平台场景，自由切换语气腔调" },
    { id: 3, label: "点击生成", title: "一键智能生成，AI 挥洒无限灵感" },
    { id: 4, label: "复制结果", title: "完美成果呈现，一键无缝粘贴复制" }
  ];

  return (
    <section className="steps" id="steps">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">极简流程</span>
          <h2 className="section-title">
            简单四步，完成 <span className="gradient-text">高转化爆款文案</span>
          </h2>
          <p className="section-desc">
            无任何操作门槛，简单轻松，好点子即刻跃然纸上。
          </p>
        </div>

        {/* Step Timeline Navigation & Display Showcase */}
        <div className="steps-container-outer">
          {/* Horizontal nav step selector */}
          <div className="steps-nav">
            {stepsList.map((step) => (
              <button
                key={step.id}
                className={`step-nav-btn ${activeStep === step.id ? "active" : ""}`}
                onClick={() => setActiveStep(step.id)}
              >
                <span className="step-index-circle">{step.id}</span>
                <span>{step.label}</span>
              </button>
            ))}
          </div>

          {/* Display pane container */}
          <div className="step-showcase">
            {/* Pane 1 */}
            <div className={`step-content-pane ${activeStep === 1 ? "active" : ""}`} id="pane-1">
              <div className="step-text-side">
                <span className="step-number-tag">Step 01 / 输入主题</span>
                <h3 className="step-title">只需一句话，描述您的产品或卖点</h3>
                <p className="step-desc">
                  在核心输入框里，填入您需要推广的产品名称或想要讨论的文案主题。例如：“抗初老精华霜，敏感肌可用，7天淡化细纹”
                  或 “夏日户外便携冷风扇”。
                </p>
                <div className="step-tip">
                  💡 <strong>小贴士</strong>
                  ：支持提供快捷预设词。您给出的输入越详细、特色越多，AI
                  为您生成的黄金灵感就越懂您的心思。
                </div>
              </div>
              <div className="step-visual-side">
                <div className="step-visual-item" style={{ borderTop: "3px solid var(--primary)" }}>
                  <span className="mock-label" style={{ fontSize: "10px" }}>
                    核心卖点输入
                  </span>
                  <div
                    style={{
                      fontSize: "12.5px",
                      background: "var(--bg-input)",
                      padding: "8px",
                      borderRadius: "6px",
                      color: "var(--text-secondary)",
                      minHeight: "50px"
                    }}
                  >
                    夏日超长续航挂脖风扇，静音无叶...
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "6px",
                      fontSize: "10px",
                      color: "var(--text-light)"
                    }}
                  >
                    <span>推荐多维度输入</span>
                    <span>16/200</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pane 2 */}
            <div className={`step-content-pane ${activeStep === 2 ? "active" : ""}`} id="pane-2">
              <div className="step-text-side">
                <span className="step-number-tag">Step 02 / 选择风格</span>
                <h3 className="step-title">多重平台场景，自由切换语气腔调</h3>
                <p className="step-desc">
                  选择发布的小红书、公众号、朋友圈或短视频平台。然后设定文案语气：“爆款吸睛”、“深度干货”、“真诚种草”
                  还是 “幽默风趣”。
                </p>
                <div className="step-tip">
                  💡 <strong>小贴士</strong>
                  ：不同风格会在后台调用截然不同的黄金句型算法，完美切合相应平台的社交生态规则。
                </div>
              </div>
              <div className="step-visual-side">
                <div className="step-visual-item" style={{ borderTop: "3px solid var(--accent)" }}>
                  <span className="mock-label" style={{ fontSize: "10px", marginBottom: "8px" }}>
                    语气设定中心
                  </span>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <div
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        background: "rgba(139, 92, 246, 0.08)",
                        border: "1.5px solid var(--primary)",
                        textAlign: "center",
                        color: "var(--primary)",
                        fontWeight: 700
                      }}
                    >
                      🌟 爆款吸睛
                    </div>
                    <div
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        background: "var(--bg-input)",
                        border: "1.5px solid transparent",
                        textAlign: "center",
                        color: "var(--text-secondary)"
                      }}
                    >
                      💡 深度干货
                    </div>
                    <div
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        background: "var(--bg-input)",
                        border: "1.5px solid transparent",
                        textAlign: "center",
                        color: "var(--text-secondary)"
                      }}
                    >
                      🎭 幽默趣味
                    </div>
                    <div
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        background: "var(--bg-input)",
                        border: "1.5px solid transparent",
                        textAlign: "center",
                        color: "var(--text-secondary)"
                      }}
                    >
                      💝 真诚种草
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pane 3 */}
            <div className={`step-content-pane ${activeStep === 3 ? "active" : ""}`} id="pane-3">
              <div className="step-text-side">
                <span className="step-number-tag">Step 03 / 点击生成</span>
                <h3 className="step-title">一键智能生成，AI 挥洒无限灵感</h3>
                <p className="step-desc">
                  轻点“智能生成”按钮。后台大模型灵感引擎开始模拟高速演算：深度提取亮点、润色段落排版、注入热门爆款标签、排版特色
                  Emoji。
                </p>
                <div className="step-tip">
                  💡 <strong>小贴士</strong>
                  ：整个过程不仅秒级完成，还会提供进度阶段性反馈（如思考、润色、Emoji
                  排版），给您仪式感十足的体验。
                </div>
              </div>
              <div className="step-visual-side">
                <div className="step-visual-item" style={{ textAlign: "center", borderTop: "3px solid var(--secondary)" }}>
                  <span className="mock-label" style={{ fontSize: "10px", marginBottom: "8px" }}>
                    智能一键生成
                  </span>
                  <div
                    style={{
                      background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
                      color: "white",
                      padding: "10px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: 700
                    }}
                  >
                    🔮 正在深度排版润色中...
                  </div>
                  <div
                    style={{
                      marginTop: "12px",
                      width: "100%",
                      height: "4px",
                      background: "rgba(0,0,0,0.05)",
                      borderRadius: "10px",
                      overflow: "hidden",
                      position: "relative"
                    }}
                  >
                    <div
                      style={{
                        width: "70%",
                        height: "100%",
                        background: "white",
                        borderRadius: "10px",
                        position: "absolute",
                        animation: "indeterminate-progress 1.5s infinite ease-in-out"
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pane 4 */}
            <div className={`step-content-pane ${activeStep === 4 ? "active" : ""}`} id="pane-4">
              <div className="step-text-side">
                <span className="step-number-tag">Step 04 / 复制结果</span>
                <h3 className="step-title">完美成果呈现，一键无缝粘贴复制</h3>
                <p className="step-desc">
                  生成后的精美文案将完美呈现在生成画布上。段落间距清晰合理，自带吸睛主题与对应井号标签。点击一键复制，即可投入各大自媒体平台。
                </p>
                <div className="step-tip">
                  💡 <strong>小贴士</strong>
                  ：生成的文案支持二次重置与重新生成。无需耗费脑力，随时抓取新灵感。
                </div>
              </div>
              <div className="step-visual-side">
                <div className="step-visual-item" style={{ borderTop: "3px solid #10b981" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 750, color: "#10b981" }}>✓ 生成成功</span>
                    <span
                      style={{
                        fontSize: "9px",
                        background: "rgba(16,185,129,0.1)",
                        color: "#10b981",
                        padding: "2px 6px",
                        borderRadius: "50px"
                      }}
                    >
                      可复制
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "10.5px",
                      lineHeight: 1.4,
                      color: "var(--text-secondary)",
                      background: "var(--bg-input)",
                      padding: "8px",
                      borderRadius: "6px",
                      minHeight: "60px"
                    }}
                  >
                    🔥【听我劝！千万别乱买...】
                    <br />
                    姐妹们，用完它我大写的服气！日常提效直接封神...
                  </div>
                  <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                    <div
                      style={{
                        flex: 1,
                        padding: "6px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        background: "#10b981",
                        color: "white",
                        fontWeight: 700,
                        textAlign: "center"
                      }}
                    >
                      📋 一键复制
                    </div>
                    <div
                      style={{
                        padding: "6px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        border: "1px solid var(--border-color)",
                        textAlign: "center",
                        color: "var(--text-muted)"
                      }}
                    >
                      🔄 清空
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
