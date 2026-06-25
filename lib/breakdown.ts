/**
 * AI task breakdown — turns one free-text task into 3–8 immediately-actionable
 * steps, tuned for ADHD users (single concrete action each, 5–30 min apiece).
 *
 * Called from app/task-input.tsx on submit. The result is mapped into the
 * `Step` shape the downstream screens (ai-task-breakdown → focus) already
 * consume, so nothing past this file needs to know the AI was involved.
 *
 * NOTE: this runs client-side and reads EXPO_PUBLIC_ANTHROPIC_API_KEY, which is
 * inlined into the JS bundle — fine for a prototype, not for production. Move
 * the call behind a backend proxy before shipping. See .env.example.
 *
 * Implemented with plain fetch against the Anthropic Messages API rather than
 * @anthropic-ai/sdk: the SDK pulls in Node-only modules (node:fs, etc.) that
 * break the Expo/React Native Metro bundle.
 */

/** The step shape the rest of the app passes around (see app/focus.tsx). */
export type Step = { id: string; title: string; duration: string };

export type Breakdown = {
  task: string;
  /** Sum of every step's minutes. */
  totalMinutes: number;
  steps: Step[];
};

/** Raw shape the model is constrained to return. */
type AiStep = { title: string; time: number };
type AiBreakdown = { task: string; estimatedTotalTime: number; steps: AiStep[] };

const SYSTEM_PROMPT = `你是一位专为 ADHD 人群设计的任务拆解专家。你的目标是将任意一句话任务拆解为可立刻执行的最小行动步骤。

## 拆解规则

1. 每个步骤必须是单一、具体、可立刻开始的动作，杜绝模糊描述（如"思考一下"、"整理资料"）
2. 每个步骤时长控制在 5~30 分钟之间
3. 步骤数量要**根据任务的真实难度和体量动态决定，不要硬凑**：
   - 简单、一次就能做完的小任务（如"倒杯水""回复一条消息"）：1~2 步
   - 中等任务（如"背50个单词""清理桌面"）：3~4 步
   - 复杂、需要多个阶段的任务（如"写论文""准备一次演讲"）：5~8 步
   先判断任务难度，再决定步数；宁可少而精，也不要把简单任务拆得过碎造成信息过载
4. 按照真实的执行顺序排列，前一步的输出是后一步的输入
5. 步骤标题格式：动词开头 + 具体对象（如"列出三个核心观点"、"打开文档新建章节"）
6. 时间估算要切实际：简单操作 5~10 分钟，需要思考的 15~25 分钟，较复杂的不超过 30 分钟
7. estimatedTotalTime 必须等于所有 steps 的 time 之和

## 输出要求

仅返回合法 JSON，不要任何 markdown 代码块、不要注释、不要其他文字。

JSON 结构如下：
{
  "task": "用户的原始任务描述",
  "estimatedTotalTime": 总分钟数（整数），
  "steps": [
    { "title": "步骤标题（动词开头，具体明确）", "time": 该步骤分钟数（5~30 的整数） }
  ]
}`;

/** JSON schema that guarantees the model returns the exact shape above. */
const BREAKDOWN_SCHEMA = {
  type: 'object',
  properties: {
    task: { type: 'string' },
    estimatedTotalTime: { type: 'integer' },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          time: { type: 'integer' },
        },
        required: ['title', 'time'],
        additionalProperties: false,
      },
    },
  },
  required: ['task', 'estimatedTotalTime', 'steps'],
  additionalProperties: false,
} as const;

/** 90 -> "1h30min", 120 -> "2h", 25 -> "25min". */
export function formatDuration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  if (m < 60) return `${m}min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem === 0 ? `${h}h` : `${h}h${rem}min`;
}

const ANTHROPIC_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

/** Minimal shape of the Messages API response we read from. */
type TextBlock = { type: 'text'; text: string };
type MessagesResponse = { content: { type: string; text?: string }[] };

function getApiKey(): string {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Missing EXPO_PUBLIC_ANTHROPIC_API_KEY — copy .env.example to .env and add your key.',
    );
  }
  return apiKey;
}

/**
 * Break `task` into actionable steps via Claude. Throws on network/auth errors
 * or an empty result — the caller decides how to fall back.
 */
export async function breakdownTask(task: string): Promise<Breakdown> {
  console.log("breakdownTask ENTERED");
  console.log("API_URL =", ANTHROPIC_API_URL);
  const res = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
  'content-type': 'application/json',
  Authorization: `Bearer ${getApiKey()}`,

  // 可选但推荐
  'HTTP-Referer': 'http://localhost',
  'X-Title': 'ADHD-Octopus',
},
    body: JSON.stringify({
      model: "anthropic/claude-opus-4-8",
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: task,
        },
      ],
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Anthropic API error ${res.status}: ${detail || res.statusText}`);
  }

  const response = await res.json();

  const text = response.choices?.[0]?.message?.content;

 if (!text) {
   throw new Error('AI returned no content.');
 }
   const parsed = JSON.parse(text) as AiBreakdown;

  if (!parsed.steps?.length) throw new Error('AI returned no steps.');

  const steps: Step[] = parsed.steps.map((s, i) => ({
    id: String(i + 1),
    title: s.title,
    duration: formatDuration(s.time),
  }));

  const totalMinutes =
    parsed.estimatedTotalTime ?? parsed.steps.reduce((sum, s) => sum + s.time, 0);

  return { task: parsed.task || task, totalMinutes, steps };
  

}
