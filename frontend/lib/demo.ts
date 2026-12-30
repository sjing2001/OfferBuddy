import { sampleReport } from "./demo-report";

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
export const DEMO_TOKEN = "demo.eyJzdWIiOiIxIn0.demo";

export const DEMO_RESUME_TEXT = `Alex Chen · Java Backend Engineer

Skills: Java, Spring Boot, MySQL, Redis, Kafka, Docker, Linux

Flash sale platform
- Reserved inventory atomically with Redis Lua scripts and limited each account to one order.
- Used Kafka to absorb traffic spikes and an outbox to reconcile missing orders.
- Cached product details locally to reduce load on Redis.

Customer support search
- Indexed support articles using semantic search and keyword reranking.
- Streamed responses and summarized long conversations to reduce latency.`;

/** 为根路径静态资源或原生跳转补齐 GitHub Pages basePath（本地开发时 BASE_PATH 为空，原样返回） */
export function withBase(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

const nowIso = new Date().toISOString();

const DEMO_USER = {
  id: 1,
  username: "Alex Chen",
  is_admin: false,
  platform_quota: 5,
  feishu_bound: false,
  feishu_name: "",
};

export const DEMO_RESUMES = [
  {
    id: 1,
    filename: "Alex-Chen-Resume.pdf",
    created_at: nowIso,
    has_file: true,
    is_sample: false,
    profile: {
      name: "Alex Chen",
      intended_role: "Java Backend Engineer",
      skills: ["Java", "Spring Boot", "Redis", "MySQL", "Kafka", "Distributed locks", "Docker"],
      projects: ["Flash sale platform", "Customer support search"],
    },
  },
];

export const DEMO_CATALOG = {
  categories: [
    {
      name: "Backend Engineering",
      roles: [
        { id: "java_backend", name: "Java Backend" },
        { id: "go_backend", name: "Go Backend" },
        { id: "cpp_backend", name: "C++ Backend" },
        { id: "python_backend", name: "Python Backend" },
      ],
    },
    {
      name: "Frontend Engineering",
      roles: [
        { id: "frontend", name: "Web Frontend" },
        { id: "fullstack", name: "Full Stack" },
      ],
    },
    {
      name: "Algorithms and AI",
      roles: [
        { id: "llm_app", name: "LLM Applications" },
        { id: "rec_algo", name: "Recommendation Systems" },
      ],
    },
    {
      name: "Quality and Operations",
      roles: [
        { id: "qa_dev", name: "Test Engineering" },
        { id: "sre", name: "Site Reliability" },
      ],
    },
  ],
  companies: [
    { id: "bytedance", name: "ByteDance" },
    { id: "tencent", name: "Tencent" },
    { id: "alibaba", name: "Alibaba" },
    { id: "meituan", name: "Meituan" },
    { id: "pdd", name: "PDD" },
    { id: "baidu", name: "Baidu" },
    { id: "jd", name: "JD.com" },
    { id: "kuaishou", name: "Kuaishou" },
    { id: "huawei", name: "Huawei" },
    { id: "xiaohongshu", name: "RedNote" },
    { id: "mihoyo", name: "miHoYo" },
    { id: "ant", name: "Ant Group" },
  ],
};

const DEMO_QUESTION = sampleReport.report.per_question[0].question;

const DEMO_CODE =
  "def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        other = target - num\n        if other in seen:\n            return [seen[other], i]\n        seen[num] = i";

const DEMO_SESSION_1 = {
  session_id: 1,
  status: "active",
  stage: "ASKING",
  mode: "full",
  type: "full",
  target_role: "Java Backend",
  target_company: "ByteDance",
  version: 5,
  processing: false,
  rounds_used: 3,
  total_rounds: 9,
  adaptive_rounds: true,
  adaptive_reason: "This nine-round interview focuses on your Redis, Kafka, and MySQL projects.",
  intro_done: true,
  answered_total: 4,
  total_questions: 6,
  current_question_index: 2,
  current_question_type: "project",
  current_question_topic: "Inventory and message consistency",
  current_followup_round: 1,
  current_stage_key: "project",
  current_stage_label: "Project Deep Dive",
  current_stage_index: 2,
  current_stage_total: 3,
  completed_steps: 2,
  total_steps: 7,
  stages: [
    { key: "intro", label: "Introduction", total: 1, completed: 1, status: "done" },
    { key: "project", label: "Project Deep Dive", total: 3, completed: 1, status: "active" },
    { key: "ba_gu", label: "Technical Q&A", total: 2, completed: 0, status: "pending" },
    { key: "coding", label: "Coding", total: 1, completed: 0, status: "pending" },
    { key: "hr", label: "Behavioral", total: 1, completed: 0, status: "pending" },
  ],
  topics: [
    "Flash sale architecture",
    "Inventory and message consistency",
    "Retrieval quality",
    "MySQL MVCC and locks",
    "Two Sum",
    "Behavioral interview",
  ],
  history: [
    {
      role: "interviewer",
      text: "Welcome, Alex. Tell me about yourself and a project you are proud of.",
      stage: "INTRO",
    },
    {
      role: "candidate",
      text: "I am Alex, a Java backend engineer. I built a flash sale platform using Redis for reservations and Kafka for order processing.",
      stage: "INTRO",
    },
    {
      role: "interviewer",
      text: DEMO_QUESTION,
      stage: "ASKING",
    },
  ],
  current_coding: null,
};

const DEMO_SESSION_3 = {
  ...DEMO_SESSION_1,
  session_id: 3,
  rounds_used: 6,
  answered_total: 7,
  current_followup_round: 0,
  current_question_index: 5,
  current_question_type: "coding",
  current_question_topic: "Two Sum",
  current_stage_key: "coding",
  current_stage_label: "Coding",
  current_stage_index: 1,
  current_stage_total: 1,
  completed_steps: 5,
  stages: [
    { key: "intro", label: "Introduction", total: 1, completed: 1, status: "done" },
    { key: "project", label: "Project Deep Dive", total: 3, completed: 3, status: "done" },
    { key: "ba_gu", label: "Technical Q&A", total: 2, completed: 2, status: "done" },
    { key: "coding", label: "Coding", total: 1, completed: 0, status: "active" },
    { key: "hr", label: "Behavioral", total: 1, completed: 0, status: "pending" },
  ],
  history: [
    {
      role: "interviewer",
      text: "Solve Two Sum in the editor. Select Run to see a simulated test result.",
      stage: "ASKING",
    },
  ],
  current_coding: {
    slug: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Arrays", "Hash tables"],
    description_html:
      "<p>Given an array of integers <code>nums</code> and a target <code>target</code>, return the indices of two distinct elements whose sum equals the target.</p><p><strong>Example</strong></p><pre>Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]</pre><p><strong>Follow-up</strong>Can you solve this in less than O(n²) time?</p>",
    method: "twoSum",
    params: ["nums", "target"],
    template: DEMO_CODE,
    templates_by_mode: {
      function: {
        python: DEMO_CODE,
        java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{0, 1};\n    }\n}",
        cpp: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {0, 1};\n    }\n};",
        go: "func twoSum(nums []int, target int) []int {\n    return []int{0, 1}\n}",
      },
      scratch: {
        python: "import sys\n# Read the input and print the two indices\n",
      },
    },
    examples: [{ args: [[2, 7, 11, 15], 9], expected: [0, 1] }],
  },
};

export const DEMO_MINUTES_RECORDINGS = [
  {
    id: 101,
    title: "ByteDance · Backend interview",
    company: "ByteDance",
    target_role: "Java Backend Engineer",
    interview_round: "First round",
    source: "mcp_import",
    has_audio: false,
    audio_mime: "audio/mp3",
    audio_size_bytes: 18432000,
    duration_seconds: 2680,
    mcp_note_id: "ding_flash_88921",
    status: "analyzed",
    error_message: "",
    overall_score: 8.4,
    grade: "A-",
    transcript_preview:
      "Interviewer: How did you prevent overselling and protect Redis during a flash sale?",
    transcript:
      "Interviewer: How did you prevent overselling and protect Redis during a flash sale?\nCandidate: We used a Redis Lua script to reserve inventory atomically, cached popular products, and queued orders through Kafka.",
    analysis: {
      overall_score: 8.4,
      grade: "A-",
      summary:
        "You explained the architecture and trade-offs clearly. Describe how you tested recovery and quantify the results.",
      interviewer_style: "Focus on production failures and edge cases",
      dimensions: [
        { name: "System design", score: 8.8, comment: "Clear explanation of traffic smoothing." },
        { name: "Technical depth", score: 8.3, comment: "Good explanation of locking and transaction logs." },
        { name: "Fault tolerance", score: 7.7, comment: "Explain the fallback plan for a cache outage." },
        { name: "Communication", score: 8.6, comment: "Lead with the conclusion and support it with examples." },
      ],
      qa_items: [
        {
          index: 1,
          question: "How do you recover a reservation if publishing the order fails?",
          topic: "Distributed transactions",
          candidate_answer_summary: "Use an outbox, reconcile expired reservations, and deduplicate by order ID.",
          score: 8.6,
          strengths: ["Covered retries and recovery", "Distinguished retries from stock releases"],
          issues: ["Explain what happens when two workers process the same order."],
          better_answer:
            "Use a conditional status update to let one worker win. Set a timeout and monitor failed deliveries.",
        },
        {
          index: 2,
          question: "How can you reduce lookups from a secondary index in MySQL?",
          topic: "MySQL query plans",
          candidate_answer_summary: "Use covering indexes, leftmost prefixes, and index condition pushdown.",
          score: 8.2,
          strengths: ["Explained when covering indexes help."],
          issues: ["Compare query plans before and after the change."],
          better_answer:
            "Show how ordering the columns of a composite index changes the number of rows scanned.",
        },
      ],
      highlights: ["Supported the design with load test results.", "Responded clearly to follow-up questions."],
      gaps: ["Specify alert thresholds and fallback behavior.", "Connect concepts with real systems."],
      followup_risks: ["Expect questions about hot keys and sharding."],
      next_actions: [
        {
          title: "Practice concurrent recovery",
          detail: "Try the project interview and explain how to handle an outage.",
          focus_topic: "Recovery and cache failures",
        },
      ],
    },
    created_at: nowIso,
  },
  {
    id: 102,
    title: "Meituan · Backend interview",
    company: "Meituan",
    target_role: "Java Backend Engineer",
    interview_round: "Second round",
    source: "browser_record",
    has_audio: false,
    audio_mime: "audio/webm",
    audio_size_bytes: 12450000,
    duration_seconds: 3120,
    mcp_note_id: "",
    status: "analyzed",
    error_message: "",
    overall_score: 8.1,
    grade: "A-",
    transcript_preview: "Interviewer: How long can the local cache remain stale?",
    transcript: "Interviewer: How long can the local cache remain stale?",
    analysis: null,
    created_at: nowIso,
  },
];

// 演示会话内存态，支持前端模拟多轮对话
let demoSession1State = structuredClone(DEMO_SESSION_1);
let demoFollowupTurn = 0;

const DEMO_FOLLOWUPS = [
  "How would you handle a race between a recovery job and a Kafka consumer processing the same order?",
  "One product is overwhelming a Redis shard. How would you distribute traffic and limit requests?",
  "This concludes the project interview. Open Coding Practice or view the sample Interview Report.",
];

export async function demoApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const cleanPath = path.split("?")[0];

  if (cleanPath === "/api/auth/me") return DEMO_USER as T;
  if (cleanPath === "/api/auth/feishu/config") return { enabled: false } as T;
  if (cleanPath === "/api/auth/login" || cleanPath === "/api/auth/register") {
    return { access_token: DEMO_TOKEN, user: DEMO_USER } as T;
  }
  if (cleanPath === "/api/voice/status") return { enabled: false } as T;
  if (cleanPath === "/api/feedback/finished-count") return { finished_count: 1 } as T;

  if (cleanPath === "/api/resume") return DEMO_RESUMES as T;
  if (cleanPath === "/api/resume/sample") {
    return {
      filename: "Alex-Chen-Resume.pdf",
      name: "Alex Chen",
      intended_role: "Java Backend Engineer",
      skills: ["Java", "Spring Boot", "Redis", "MySQL", "Kafka"],
      projects: ["Flash sale platform", "Customer support search"],
      preview_url: withBase("/promo/sample-resume.png"),
    } as T;
  }
  if (cleanPath === "/api/resume/sample/use") return DEMO_RESUMES[0] as T;

  if (cleanPath === "/api/meta/job-catalog") return DEMO_CATALOG as T;
  if (cleanPath === "/api/meta/infer-role") {
    return {
      suggestions: [
        { id: "java_backend", name: "Java Backend" },
        { id: "go_backend", name: "Go Backend" },
        { id: "llm_app", name: "LLM Applications" },
      ],
    } as T;
  }
  if (cleanPath === "/api/daily/question") {
    return {
      available: true,
      day: nowIso,
      question: {
        text: "How would you prevent overselling during a flash sale and recover inventory after a crash?",
        company: { id: "bytedance", name: "ByteDance" },
        roles: ["Java Backend"],
        difficulty: 4,
      },
    } as T;
  }
  if (cleanPath === "/api/interview/history") {
    const params = new URLSearchParams(path.split("?")[1]);
    const items = [
        {
          session_id: 1,
          mode: "full",
          type: "full",
          status: "active",
          started_at: nowIso,
          finished_at: null,
          rounds_used: demoSession1State.rounds_used,
          question_count: 9,
          has_report: false,
        },
        {
          session_id: 3,
          mode: "full",
          type: "full",
          status: "active",
          started_at: nowIso,
          finished_at: null,
          rounds_used: 6,
          question_count: 9,
          has_report: false,
        },
        {
          session_id: 2,
          mode: "full",
          type: "full",
          status: "finished",
          started_at: nowIso,
          finished_at: nowIso,
          rounds_used: 8,
          question_count: 8,
          has_report: true,
        },
      ].map(item => ({
        ...item,
        target_role: "Java Backend",
        target_company: "ByteDance",
      })).filter(item => {
        const matches = (key: string, value: string) =>
          value.toLowerCase().includes((params.get(key) ?? "").toLowerCase());
        const name = item.session_id === 1 ? "Project Deep Dive" : item.session_id === 3 ? "Coding Practice" : "Full Interview";
        return matches("q", name + " " + item.target_role + " " + item.target_company)
          && matches("target_role", item.target_role) && matches("target_company", item.target_company)
          && (!params.get("status") || params.get("status") === item.status);
      });
    return { items, total: items.length, page: 1, page_size: 10, total_pages: 1 } as T;
  }
  if (cleanPath === "/api/interview/growth") {
    return {
      session_count: 4,
      weak_topics: [
        { topic: "Concurrent recovery", avg_score: 7.4, count: 2 },
        { topic: "Hot keys and rate limits", avg_score: 7.6, count: 2 },
      ],
      points: [
        { session_id: 10, started_at: "2026-11-18T10:00:00Z", overall: 6.9, dimension_scores: { "Technical depth": 6.8, "System design": 7.2, "Clarity": 7.0, "Edge cases": 6.4, "Problem solving": 7.1 } },
        { session_id: 11, started_at: "2026-11-24T10:00:00Z", overall: 7.5, dimension_scores: { "Technical depth": 7.6, "System design": 7.8, "Clarity": 7.5, "Edge cases": 7.0, "Problem solving": 7.6 } },
        { session_id: 12, started_at: "2026-11-30T10:00:00Z", overall: 8.1, dimension_scores: { "Technical depth": 8.2, "System design": 8.4, "Clarity": 8.2, "Edge cases": 7.5, "Problem solving": 8.2 } },
        { session_id: 2, started_at: nowIso, overall: 8.4, dimension_scores: sampleReport.report.dimension_scores },
      ],
    } as T;
  }
  if (cleanPath === "/api/interview/session" && method === "POST") {
    demoSession1State = structuredClone(DEMO_SESSION_1);
    demoFollowupTurn = 0;
    return {
      session_id: 1,
      status: "ready",
      settings_applied: { adaptive_rounds: true, dedup_scope: "all", avoid_topic_count: 18 },
    } as T;
  }
  if (cleanPath.endsWith("/create-progress")) {
    return { status: "ready", progress: 100, label: "Sample questions are ready", step: "ready" } as T;
  }
  if (cleanPath === "/api/interview/session/1") return structuredClone(demoSession1State) as T;
  if (cleanPath === "/api/interview/session/3") return structuredClone(DEMO_SESSION_3) as T;
  if (cleanPath === "/api/interview/session/2") return structuredClone(DEMO_SESSION_1) as T;
  if (cleanPath.endsWith("/code/run")) {
    return {
      final: "accepted",
      verdict: "passed",
      passed: 1,
      total: 1,
      results: [{ case: 1, ok: true, actual: [0, 1] }],
    } as T;
  }
  if (cleanPath.endsWith("/code/submit")) {
    return {
      judge: { final: "accepted", passed: 10, total: 10 },
      review: { score: 9.0, highlight: "Single-pass lookup", issues: [], complexity: "O(n) time and O(n) space", optimization: "Check for a matching value before inserting the current index.", explanation: "Store each visited number and its index in a hash table." },
      message: "Sample result: all ten tests passed.",
      stage: "FINISHED",
      status: "finished",
      finished: true,
    } as T;
  }
  if (cleanPath.endsWith("/report")) return sampleReport as T;
  if (cleanPath.endsWith("/trace")) {
    return { session_id: 2, events: [] } as T;
  }

  if (cleanPath === "/api/minutes/config") {
    return {
      mcp_url: "https://mcp.dingtalk.com/flash-minutes",
      auth_mode: "oauth",
      has_token: true,
      connected: true,
      last_status: "ok",
      last_error: "",
      last_tested_at: nowIso,
      token_expires_at: null,
      tools: [{ name: "list_minutes", description: "List interview notes" }],
    } as T;
  }
  if (cleanPath === "/api/minutes/recordings") return DEMO_MINUTES_RECORDINGS as T;
  if (cleanPath.startsWith("/api/minutes/recordings/")) {
    const id = Number(cleanPath.split("/").pop());
    const found = DEMO_MINUTES_RECORDINGS.find((r) => r.id === id) ?? DEMO_MINUTES_RECORDINGS[0];
    return found as T;
  }

  if (cleanPath === "/api/settings/llm") {
    return {
      provider: "deepseek",
      model: "deepseek-chat",
      is_default: true,
      has_key: false,
      platform_quota: 5,
      providers: [
        { id: "deepseek", name: "DeepSeek", models: ["deepseek-chat", "deepseek-reasoner"] },
        { id: "openai", name: "OpenAI-compatible API", models: ["gpt-4o-mini", "gpt-4o"] },
      ],
    } as T;
  }
  if (cleanPath.startsWith("/api/usage") || cleanPath === "/api/settings/usage") {
    return {
      total_input_tokens: 34120,
      total_output_tokens: 14140,
      total_cost_yuan: 0.42,
      session_count: 3,
      recent: [],
    } as T;
  }
  if (cleanPath.startsWith("/api/feishu")) {
    return { enabled: false, bound: false } as T;
  }

  return {} as T;
}

export async function demoStreamPost(
  _path: string,
  body: unknown,
  handlers: {
    onToken?: (text: string) => void;
    onDone?: (data: unknown) => void;
    onError?: (message: string) => void;
  }
): Promise<void> {
  const answerText =
    body && typeof body === "object" && "text" in body ? String((body as { text?: unknown }).text || "") : "";
  const reply = DEMO_FOLLOWUPS[Math.min(demoFollowupTurn, DEMO_FOLLOWUPS.length - 1)];
  demoFollowupTurn += 1;

  if (answerText) {
    demoSession1State.history.push({ role: "candidate", text: answerText, stage: "ASKING" });
  }

  // 逐片段流式输出模拟打字机体验
  for (let i = 0; i < reply.length; i += 6) {
    const chunk = reply.slice(i, i + 6);
    handlers.onToken?.(chunk);
    await new Promise((r) => setTimeout(r, 24));
  }

  demoSession1State.history.push({ role: "interviewer", text: reply, stage: "ASKING" });
  demoSession1State.rounds_used += 1;
  demoSession1State.answered_total += 1;
  demoSession1State.current_followup_round += 1;
  demoSession1State.version += 1;
  if (demoFollowupTurn >= DEMO_FOLLOWUPS.length) {
    Object.assign(demoSession1State, { stage: "FINISHED", status: "finished", completed_steps: 7 });
  }

  handlers.onDone?.({
    message: reply,
    stage: demoSession1State.stage,
    status: demoSession1State.status,
    finished: demoSession1State.status === "finished",
  });
}
