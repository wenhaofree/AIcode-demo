"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Playground from "../components/Playground";
import WeatherDashboard from "../components/WeatherDashboard";
import Steps from "../components/Steps";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* 顶部导航栏 */}
      <Navbar />

      <main style={{ flex: "1 0 auto" }}>
        {/* 首屏展示区 (包含自动打字预览) */}
        <Hero />

        {/* 核心优势卡片 */}
        <Features />

        {/* AI 文案生成器核心沙盒 */}
        <Playground />

        {/* 智能天气创意看板 */}
        <WeatherDashboard />

        {/* 极简步骤引导 */}
        <Steps />

        {/* 行动召唤 Banner */}
        <CTA />
      </main>

      {/* 页脚信息 */}
      <Footer />
    </>
  );
}
