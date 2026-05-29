import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { topic, style } = await request.json();

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: "invalid_request", message: "请输入文案主题！" },
        { status: 400 }
      );
    }

    const apiKey = process.env.DASHSCOPE_API_KEY;

    // Check if API Key is configured or still a placeholder
    if (!apiKey || apiKey === "sk-xxx" || apiKey.trim() === "") {
      return NextResponse.json(
        {
          error: "api_key_missing",
          message: "检测到尚未在项目根目录的 `.env.local` 配置文件中配置真实的阿里云百炼 API 密钥。请将 `DASHSCOPE_API_KEY` 替换为您的真实密钥，并重启本地开发服务以使环境变量生效。✨"
        },
        { status: 200 } // Keep as 200 so we can display a custom friendly UI/toast on the frontend easily
      );
    }

    // Define System Prompt based on style
    let systemPrompt = "";
    let userPrompt = "";

    switch (style) {
      case "xiaohongshu":
        systemPrompt = `你是一个非常擅长撰写小红书爆款文案的专家。你的任务是根据用户提供的主题，创作一篇极具吸引力、情绪价值满分、种草属性极强的小红书文案。
要求：
1. 语言风格活泼、亲切、接地气，符合年轻人的口吻，多用叹词（如“姐妹们！”、“真的服了😭！”、“大写的一个服气！”等）。
2. 文案排版段落清晰、可读性极强，并在文案中合理、巧妙地多用 Emoji 表情，使得版面生动有趣。
3. 突出核心卖点与亮点，分点列出（如使用“🔹”、“✨”、“✅”、“❌”等序号）。
4. 文案结尾加入引人互动的提问，并自带 3-5 个高热度的热门标签（例如使用 #主题 #爆款好物推荐 #日常分享等，使用井号加标签名）。`;
        userPrompt = `请为主题【${topic}】撰写一篇小红书风格的爆款种草文案。`;
        break;

      case "wechat":
        systemPrompt = `你是一个深度内容创作者和商业分析师，擅长撰写逻辑严密、干货满满、排版精美、分析透彻的微信公众号深度干货文章。你的任务是根据用户提供的主题，创作一篇专业而接地气的公众号分析文章。
要求：
1. 语气专业、理性且引人共鸣，内容要有深度和实用价值，让读者愿意阅读并转发分享。
2. 结构极其清晰，必须包含主标题，以及结构化的分段标题（例如“一、XXX”、“二、XXX”、“三、XXX”）。
3. 包含深入的底层逻辑剖析、选购误区、避坑指南或核心效能提升策略，切忌口水话，要干货满满。
4. 结尾有温度，带有一段积极引导读者互动（如点赞、在看、分享）的真诚互动结语。`;
        userPrompt = `请为主题【${topic}】撰写一篇微信公众号风格的深度剖析干货文章。`;
        break;

      case "video":
        systemPrompt = `你是一个资深的短视频编导和爆款脚本策划师，擅长撰写节奏紧致、画面感十足、高转化率的短视频脚本。你的任务是根据用户提供的主题，制作一份完整的短视频拍摄/口播脚本。
要求：
1. 结构格式必须清晰易读，包含以下板块：
   - [视频配置]：说明时长（如“30-40秒”）、推荐 BGM 风格和画面色调基调。
   - [脚本正文]：按照时间轴（如“▶️ 00:00 - 00:03”、“▶️ 00:03 - 00:15”）分镜排版。
2. 每个分镜必须同时包含两个核心部分：
   - 画面描述（即画面动作、演员神态、运镜方式，如“• 画面：演员眉头紧锁，抓狂叹气...”）
   - 旁白/台词（即演员口播台词，语气高亢、生动，具有极强的情绪代入感）
3. 保证黄金前 3 秒能够迅速切入用户痛点，中间展示痛点解决方案，结尾有强力的转化行动号召（CTA，如引导点赞、点击下方链接等）。
4. 全文合理穿插 Emoji，让整个脚本充满动感和表现力。`;
        userPrompt = `请为主题【${topic}】撰写一份精美的短视频爆款脚本。`;
        break;

      default:
        return NextResponse.json(
          { error: "invalid_style", message: "不支持的文案风格类型" },
          { status: 400 }
        );
    }

    // Call DashScope API via Compatible-Mode
    const response = await fetch("https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "qwen-plus",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 1500
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("DashScope Response Error Status:", response.status, "Details:", errText);
      return NextResponse.json(
        { error: "provider_error", message: `AI 接口调用失败，状态码: ${response.status}。请稍后重试。` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      console.error("DashScope Response Structure Error:", JSON.stringify(data));
      return NextResponse.json(
        { error: "empty_response", message: "大模型返回了空文案，请调整主题重试。" },
        { status: 502 }
      );
    }

    return NextResponse.json({ text: content });
  } catch (error: any) {
    console.error("AI Generation Route Error:", error);
    return NextResponse.json(
      { error: "internal_error", message: error.message || "服务器内部错误，生成失败。" },
      { status: 500 }
    );
  }
}
