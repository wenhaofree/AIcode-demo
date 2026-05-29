"use client";

import React, { useState, useEffect } from "react";

// List of major cities in China and their CMA codes
const CITIES = [
  { name: "北京", id: "101010100" },
  { name: "南昌", id: "101240101" },
  { name: "上海", id: "101020100" },
  { name: "广州", id: "101280101" },
  { name: "深圳", id: "101280601" },
  { name: "杭州", id: "101210101" },
  { name: "成都", id: "101270101" },
  { name: "武汉", id: "101200101" },
  { name: "南京", id: "101190101" },
  { name: "西安", id: "101110101" },
];

// Beautiful inline SVG Weather icons matching current condition
const WeatherIcon = ({ condition }: { condition: string }) => {
  const c = condition || "";
  const isRain = c.includes("雨");
  const isCloudy = c.includes("阴") || c.includes("多云");
  const isSunny = c.includes("晴");
  const isThunder = c.includes("雷");
  const isWind = c.includes("风");

  if (isThunder) {
    return (
      <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 36C46 41.5 41.5 46 36 46H20C13.4 46 8 40.6 8 34C8 28.1 12.3 23.2 18 22.2C19.5 15.3 25.6 10 33 10C41.7 10 49 16.8 49.9 25.3C55.7 26.1 60 31.1 60 37C60 43.1 55.4 48 49.5 48.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 dark:text-slate-650" />
        <path d="M30 42L24 50H32L28 58" stroke="url(#thunderGrad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="thunderGrad" x1="24" y1="42" x2="32" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f59e0b" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (isRain) {
    return (
      <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 32C46 37.5 41.5 42 36 42H20C13.4 42 8 36.6 8 30C8 24.1 12.3 19.2 18 18.2C19.5 11.3 25.6 6 33 6C41.7 6 49 12.8 49.9 21.3C55.7 22.1 60 27.1 60 33C60 39.1 55.4 44 49.5 44.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 dark:text-slate-600" />
        <path d="M22 46V52M32 46V54M42 46V50" stroke="url(#rainGrad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="rainGrad" x1="22" y1="46" x2="42" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b82f6" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (isCloudy) {
    return (
      <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 38C46 43.5 41.5 48 36 48H20C13.4 48 8 42.6 8 36C8 30.1 12.3 25.2 18 24.2C19.5 17.3 25.6 12 33 12C41.7 12 49 18.8 49.9 27.3C55.7 28.1 60 33.1 60 39C60 45.1 55.4 50 49.5 50.5" stroke="url(#cloudGrad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="cloudGrad" x1="8" y1="12" x2="60" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94a3b8" />
            <stop offset="0.5" stopColor="#64748b" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (isSunny) {
    return (
      <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="12" stroke="url(#sunGrad)" strokeWidth="4.5" />
        <path d="M32 8V12M32 52V56M8 32H12M52 32H56M15 15L18 18M46 46L49 49M15 49L18 46M46 15L49 18" stroke="url(#sunGrad)" strokeWidth="3.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="sunGrad" x1="15" y1="8" x2="49" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fbbf24" />
            <stop offset="0.5" stopColor="#f97316" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (isWind) {
    return (
      <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20H46C49 20 51 22 51 24.5C51 27 49 29 46.5 29C44 29 43 27.5 43 26M8 32H50C53 32 55 34 55 36.5C55 39 53 41 50.5 41C48 41 47 39.5 47 38M14 44H38C40 44 41 45 41 46.5C41 48 40 49 38.5 49" stroke="url(#windGrad)" strokeWidth="3.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="windGrad" x1="8" y1="20" x2="55" y2="49" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Fallback (Sun behind cloud)
  return (
    <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="22" r="8" stroke="#f59e0b" strokeWidth="3" />
      <path d="M46 40C46 45 42 49 37 49H22C16 49 11 44 11 38C11 32.5 15 28 20 27C21.5 21 27 16 33.5 16C41 16 47 22 48 29.5C53 30 57 34.5 57 40C57 45.5 52.5 50 47 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 dark:text-slate-600" />
    </svg>
  );
};

// PM25 AQI color parser
const getAqiColor = (aqiStr: string) => {
  const aqi = parseInt(aqiStr) || 0;
  if (aqi <= 50) return { bg: "#10b981", text: "优", advice: "空气清新，灵感源源不断！完美适配户外活动。" };
  if (aqi <= 100) return { bg: "#f59e0b", text: "良", advice: "空气质量良好，部分敏感人群微有不适，放心出行创作。" };
  if (aqi <= 150) return { bg: "#f97316", text: "轻度", advice: "轻度污染，建议减少户外高强度运动，多在室内创作。" };
  return { bg: "#ef4444", text: "中度", advice: "空气质量较差，建议佩戴口罩并居家，开启除湿与新风系统。" };
};

// Weather dynamic Creative inspiration Prompts
const getWeatherCreativePrompts = (weatherName: string, temp: number) => {
  const cleanWeather = weatherName || "未知";
  const isRain = cleanWeather.includes("雨");
  const isCloudy = cleanWeather.includes("阴") || cleanWeather.includes("多云");
  const isSunny = cleanWeather.includes("晴");
  const isHot = temp >= 30;
  const isCold = temp <= 10;

  if (isRain) {
    return [
      {
        tag: "🌧️ 雨天宅家自律",
        content: `外面在下雨，最适合在家【安静读书/宅家运动】了！今天聊聊我的雨天沉浸式提效好物 ☕`,
        details: "建议搭配【小红书风格】生成温暖治愈系的日常好物种草推荐文案。"
      },
      {
        tag: "☔ 治愈雨天故事",
        content: `听着雨声写故事：今天给大家分享一个在下雨天发生的【治愈温馨情感故事/雨中咖啡馆邂逅】🌧️`,
        details: "建议搭配【公众号风格】生成深思、共鸣、情感饱满的深度创作美文。"
      },
      {
        tag: "🧥 阴雨天防潮好物",
        content: `连续下雨衣服总是不干？这几款【平价家用除湿机/便携干衣机】直接拯救了我的梅雨季！`,
        details: "建议搭配【短视频风格】黄金3秒痛点切入，展示烘干机的物理提效除湿效果。"
      }
    ];
  }

  if (isSunny) {
    if (isHot) {
      return [
        {
          tag: "☀️ 酷暑降温神器",
          content: `热爆了！出门全靠这个【夏日便携挂脖风扇/冰凉防暑喷雾】，移动空调吹凉风 ❄️`,
          details: "建议搭配【小红书风格】强视觉性色彩搭配与元气满满的快节奏安利口吻进行推荐。"
        },
        {
          tag: "🥤 夏日低卡冷饮",
          content: `自制解暑低卡冰饮：一杯【爆打泰绿柠檬茶/厚乳冷萃咖啡】，唤醒夏日昏沉午后 🧊`,
          details: "建议搭配【短视频风格】展示冰块撞击杯壁和苏打气泡爆裂音效，视觉听觉双重吸睛。"
        },
        {
          tag: "🧴 户外防晒避坑",
          content: `绝对晒不黑！自媒体老实人深度测评【6款大牌防晒霜/防晒喷雾】，防黑防老，敏感肌必看！`,
          details: "建议搭配【公众号风格】列出防晒黑科技成分与专业紫外线防护避坑科普。"
        }
      ];
    }
    return [
      {
        tag: "🏃‍♂️ 户外晨跑打卡",
        content: `天气绝美！戴上这款【高性价比主动降噪蓝牙耳机/专业跑鞋】，开启今日份 5 公里晨跑打卡 👟`,
        details: "建议搭配【小红书风格】分享晨跑体验、自律生活态度以及健康生活理念氛围感文案。"
      },
      {
        tag: "⛺ 周末露营指南",
        content: `周末去野外！超详细【家庭极简露营装备清单】，不交智商税，这几样百元高品质单品就够了！`,
        details: "建议搭配【短视频风格】开头切入大自然森林全景镜头，高质美景留存率拉满。"
      },
      {
        tag: "🚗 周末自驾出行",
        content: `天朗气清，开车去踏青！测评几款【车载高颜值收纳/出风口香薰】让每一场旅途都温馨治愈 🗺️`,
        details: "建议搭配【公众号风格】撰写一篇带温度的出行散记、路途奇遇与实用车用好物评测。"
      }
    ];
  }

  if (isCloudy) {
    return [
      {
        tag: "☁️ 阴天慵懒写作",
        content: `阴天是天然的胶片滤镜！窝在书房用【AIGravity 灵感引擎】秒写爆款文章的秘密 ☕`,
        details: "建议搭配【小红书风格】描述阴天写作者沉浸式写作场景，主打高效与氛围。"
      },
      {
        tag: "🏡 宅家沉浸式阅读",
        content: `光线温柔的阴天最适合阅读：分享【3本让你醍醐灌顶的理性好书】，直接重塑我的文案创作逻辑`,
        details: "建议搭配【公众号风格】进行深度的书籍大纲折叠与精彩名言警句分享。"
      },
      {
        tag: "🧘 阴天居家拉伸",
        content: `阴雨天总是昏昏欲睡？分享一套【10分钟居家清晨肩颈瑜伽】，带你走出混沌，恢复超凡专注力 🧘‍♀️`,
        details: "建议搭配【短视频风格】以动作拆解演示为主，配以温柔有磁性的治愈讲解旁白。"
      }
    ];
  }

  if (isCold) {
    return [
      {
        tag: "❄️ 寒冬保暖好物",
        content: `气温骤降！这个高颜值的【冬日复古暖手宝】，3秒即热，捧在手里整天都暖融融的 ☕`,
        details: "建议搭配【小红书风格】特写产品暖色调细节，塑造冬季强烈的温馨幸福感。"
      },
      {
        tag: "🧣 冬日极简叠穿",
        content: `降温保暖不臃肿！【双面羊绒大衣与高弹保暖内衣】黄金叠穿技巧，风度与温度我都要 🧥`,
        details: "建议搭配【短视频风格】快剪时尚博主快速换装前后的身形对比，制造反差效果。"
      },
      {
        tag: "🍲 冬日暖胃鸡汤",
        content: `大风降温，最想吃这一口！【金汤花胶鸡煲】，手把手教你炖出奶白浓郁鸡汤，喝一口暖到脚趾 🍲`,
        details: "建议搭配【公众号风格】图文并茂展示厨艺工序、食材挑选要诀，吸粉利器。"
      }
    ];
  }

  // General Defaults
  return [
    {
      tag: "✨ 智能创意日常",
      content: `自媒体人都在用的提效利器：如何利用【AIGravity 智能灵感生成器】自动撰写高人气标题 🚀`,
      details: "全网爆款通用选题，导入沙盒快速体验流畅的高质量创作画布。"
    },
    {
      tag: "💡 突破写作阻碍",
      content: `小白逆袭！【3个打破自媒体灵感荒的极简技巧】，手把手带你建立自己源源不断的爆款选题库 📝`,
      details: "任何自媒体或运营岗位皆适用的高收藏高互动干货科普选题。"
    },
    {
      tag: "💼 职场人高效工具",
      content: `偷偷学习！这几款【自媒体博主相见恨晚的黑科技工具】，让你的核心创作效率直线上升 💻`,
      details: "极易引发自媒体博主和高价值白领人群收藏、私信索要链接的高粘度选题。"
    }
  ];
};

export default function WeatherDashboard() {
  const [selectedCityId, setSelectedCityId] = useState("101010100");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  // Fetch weather data from proxy
  const fetchWeather = async (cityId: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/weather?cityIds=${cityId}`);
      if (!res.ok) {
        throw new Error(`获取天气失败，状态码: ${res.status}`);
      }
      const json = await res.json();
      if (json && json.code === "200" && json.value && json.value.length > 0) {
        setData(json.value[0]);
      } else {
        throw new Error(json.message || "接口返回值为空或发生异常");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "网络请求失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCityId);
  }, [selectedCityId]);

  // Import selected creative topic to sandbox and scroll smoothly
  const handleImportToSandbox = (topicContent: string) => {
    // Dispatch custom event to auto populate topic state inside Playground
    const event = new CustomEvent("importWeatherTopic", {
      detail: { topic: topicContent }
    });
    window.dispatchEvent(event);

    // Smooth scroll to Playground section which has id="demo"
    const playgroundEl = document.getElementById("demo");
    if (playgroundEl) {
      playgroundEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="weather-section" id="weather">
      <div className="container weather-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">🚀 天气创意引擎</span>
          <h2 className="section-title">
            智能气候联动，解锁 <span className="gradient-text">实时天气灵感</span>
          </h2>
          <p className="section-desc">
            实时气候如何激发人类的消费与情感共鸣？下方为您联动天气指数，为您智能推送当天最适宜的营销文案话题切入点，一键即可导入沙盒开始创作。
          </p>
        </div>

        {/* City Select Tabs */}
        <div className="weather-city-tabs">
          {CITIES.map((city) => (
            <button
              key={city.id}
              className={`weather-city-btn ${selectedCityId === city.id ? "active" : ""}`}
              onClick={() => setSelectedCityId(city.id)}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Dynamic States */}
        {loading ? (
          <div className="weather-loading-container">
            <div className="weather-spinner"></div>
            <span className="weather-loading-text">🔮 AIGravity 正在通过卫星读取当地实时气象并计算创作灵感中...</span>
          </div>
        ) : error ? (
          <div className="weather-error-container">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p>气象站暂时失联啦：{error}</p>
            <button className="btn btn-secondary btn-sm" onClick={() => fetchWeather(selectedCityId)}>
              🔄 重新加载气象
            </button>
          </div>
        ) : data ? (
          <>
            {/* Primary Grid Row */}
            <div className="weather-main-grid">
              {/* Left Column: Live Details */}
              <div className="weather-card-live">
                <div className="weather-live-header">
                  <div className="weather-live-city-info">
                    <span className="weather-live-city">{data.city}</span>
                    <span className="weather-live-province">
                      {data.provinceName} • 实时气象数据
                    </span>
                    <span className="weather-live-time">
                      更新时间：{data.realtime?.time || "刚刚"}
                    </span>
                  </div>
                  <div className="weather-live-icon-wrapper">
                    <WeatherIcon condition={data.realtime?.weather} />
                  </div>
                </div>

                <div className="weather-live-temp-row">
                  <span className="weather-live-temp">
                    {data.realtime?.temp || "--"}
                  </span>
                  <span className="weather-live-unit">°C</span>
                  <span className="weather-live-condition">
                    {data.realtime?.weather || "--"}
                  </span>
                </div>

                {/* 2x2 Details Grid */}
                <div className="weather-details-grid">
                  <div className="weather-detail-item">
                    <div className="weather-detail-icon">🌡️</div>
                    <div>
                      <div className="weather-detail-label">体感温度</div>
                      <div className="weather-detail-val">
                        {data.realtime?.sendibleTemp || data.realtime?.temp || "--"}°C
                      </div>
                    </div>
                  </div>
                  <div className="weather-detail-item">
                    <div className="weather-detail-icon">💧</div>
                    <div>
                      <div className="weather-detail-label">空气湿度</div>
                      <div className="weather-detail-val">
                        {data.realtime?.sD || "--"}%
                      </div>
                    </div>
                  </div>
                  <div className="weather-detail-item">
                    <div className="weather-detail-icon">🍃</div>
                    <div>
                      <div className="weather-detail-label">风向</div>
                      <div className="weather-detail-val">
                        {data.realtime?.wD || "微风"}
                      </div>
                    </div>
                  </div>
                  <div className="weather-detail-item">
                    <div className="weather-detail-icon">🌬️</div>
                    <div>
                      <div className="weather-detail-label">风力等级</div>
                      <div className="weather-detail-val">
                        {data.realtime?.wS || "1级"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: AI Inspiration Generator */}
              <div className="weather-ai-panel">
                <div className="weather-ai-header">
                  <div className="weather-ai-badge">⚡ AI 灵感推荐</div>
                  <span className="weather-ai-title">今日天气创作主题推荐</span>
                  <span className="weather-ai-desc">
                    已依据 {data.city} 今日【{data.realtime?.weather}，{data.realtime?.temp}°C】的天气特征，为您动态拟定 3 大爆款爆点文案：
                  </span>
                </div>

                <div className="weather-ai-cards-list">
                  {getWeatherCreativePrompts(data.realtime?.weather, parseInt(data.realtime?.temp)).map((prompt, idx) => (
                    <div key={idx} className="weather-ai-card-item">
                      <div className="weather-ai-card-header">
                        <span className="weather-ai-card-tag">{prompt.tag}</span>
                        <button
                          className="weather-ai-card-btn-import"
                          onClick={() => handleImportToSandbox(prompt.content)}
                        >
                          <span>导入沙盒</span>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.5 6H10.5M10.5 6L6.5 2M10.5 6L6.5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                      <div className="weather-ai-card-content">“{prompt.content}”</div>
                      <div className="weather-ai-card-details">{prompt.details}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PM25 Quality Card */}
            {data.pm25 && (
              <div className="weather-aqi-card">
                <div
                  className="weather-aqi-badge"
                  style={{ backgroundColor: getAqiColor(data.pm25.aqi).bg }}
                >
                  <span className="weather-aqi-num">{data.pm25.aqi}</span>
                  <span className="weather-aqi-lbl">{getAqiColor(data.pm25.aqi).text}</span>
                </div>
                <div className="weather-aqi-info">
                  <span className="weather-aqi-title">
                    空气质量指数 (AQI): {data.pm25.quality || "良"} • PM2.5: {data.pm25.pm25 || "--"} μg/m³
                  </span>
                  <span className="weather-aqi-desc">
                    {getAqiColor(data.pm25.aqi).advice} (发布自 {data.pm25.upDateTime || "刚才"})
                  </span>
                </div>
              </div>
            )}

            {/* Secondary Row: Indexes & Forecasts */}
            <div className="weather-secondary-grid">
              {/* Left Side: Index list */}
              {data.indexes && data.indexes.length > 0 && (
                <div className="weather-indices-container">
                  <div className="weather-grid-title">📊 气象与生活指数参考</div>
                  <div className="weather-indices-grid">
                    {data.indexes.map((idx: any, i: number) => (
                      <div key={i} className="weather-index-card">
                        <div className="weather-index-card-header">
                          <span className="weather-index-name">{idx.name}</span>
                          <span className="weather-index-level">{idx.level || "暂无"}</span>
                        </div>
                        <p className="weather-index-content">{idx.content || "根据今日气象计算得到对应指数参考。"}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Right Side: 7-Day Forecast */}
              {data.weathers && data.weathers.length > 0 && (
                <div className="weather-forecast-container">
                  <div className="weather-grid-title">📅 7 日天气预报趋势</div>
                  <div className="weather-forecast-list">
                    {data.weathers.slice(0, 6).map((w: any, idx: number) => (
                      <div key={idx} className="weather-forecast-item">
                        <div className="weather-forecast-day-info">
                          <span className="weather-forecast-day">{w.week}</span>
                          <span className="weather-forecast-date">{w.date}</span>
                        </div>
                        <div className="weather-forecast-status-wrapper">
                          <span className="weather-forecast-status">{w.weather}</span>
                        </div>
                        <div className="weather-forecast-temps">
                          <span className="weather-forecast-temp-day">{w.temp_day_c}°</span>
                          <span className="weather-forecast-temp-night">{w.temp_night_c}°</span>
                        </div>
                        <span className="weather-forecast-sun">
                          🌅 {w.sun_rise_time || "05:20"} / 🌇 {w.sun_down_time || "19:15"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3-Hour Predicted Details */}
            {data.weatherDetailsInfo?.weather3HoursDetailsInfos &&
              data.weatherDetailsInfo.weather3HoursDetailsInfos.length > 0 && (
                <div className="weather-hourly-outer">
                  <div className="weather-grid-title">🕒 逐三小时精细化预测 timeline</div>
                  <div className="weather-hourly-timeline">
                    {data.weatherDetailsInfo.weather3HoursDetailsInfos.map((h: any, i: number) => (
                      <div key={i} className="weather-hourly-item">
                        <span className="weather-hourly-time">
                          {h.startTime.substring(11, 16)}-{h.endTime.substring(11, 16)}
                        </span>
                        <div className="weather-hourly-icon">
                          <WeatherIcon condition={h.weather} />
                        </div>
                        <span className="weather-hourly-status">{h.weather}</span>
                        <span className="weather-hourly-temp">
                          {h.lowerestTemperature || h.highestTemperature || "--"}°C
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </>
        ) : null}
      </div>
    </section>
  );
}
