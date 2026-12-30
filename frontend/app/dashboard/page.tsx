"use client";

import { DEMO_MODE } from "@/lib/demo";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Badge,
  IconArrowRight,
  IconChat,
  IconMic,
  IconReport,
  IconChart,
  IconHistory,
  IconUpload,
  IconSparkles,
} from "@/components/ui";
import { api } from "@/lib/api";
import s from "./dashboard.module.css";

type HistoryItem = {
  session_id: number;
  mode: string;
  type: string;
  status: string;
  started_at: string;
  finished_at: string | null;
  rounds_used: number;
  question_count: number;
  has_report: boolean;
};

type Resume = {
  id: number;
  filename: string;
  profile: Record<string, unknown> | null;
  has_file?: boolean;
  is_sample?: boolean;
  created_at: string;
};

type DailyQuestionRes = {
  day: string;
  available: boolean;
  reason?: string;
  question?: {
    text: string;
    company: { id: string; name: string };
    roles: string[];
    difficulty: number;
  };
  review?: { reason?: string; difficulty?: number; degraded?: boolean };
};

type GrowthPoint = { session_id?: number; started_at?: string; overall?: number | null };
type GrowthRes = { session_count: number; points: GrowthPoint[] };

function modeLabel(item: HistoryItem): string {
  if (DEMO_MODE) return item.session_id === 1 ? "Project Deep Dive" : item.session_id === 3 ? "Coding Practice" : "Full Interview";
  if (item.mode === "full") return (DEMO_MODE ? "Full interview" : "全流程混合面");
  const typeLabel: Record<string, string> = {
    project: (DEMO_MODE ? "Project Deep Dive" : "项目深挖"),
    ba_gu: (DEMO_MODE ? "Technical questions" : "八股专场"),
    hr: (DEMO_MODE ? "Behavioral" : "HR 行为面"),
  };
  return `专项 · ${typeLabel[item.type] ?? item.type}`;
}

function fmtTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fmtDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function statusBadge(status: string) {
  if (status === "finished") return <Badge tone="zinc">{DEMO_MODE ? "Completed" : "已结束"}</Badge>;
  if (status === "abandoned") return <Badge tone="amber">{DEMO_MODE ? "Exited" : "已退出"}</Badge>;
  if (status === "failed") return <Badge tone="red">{DEMO_MODE ? "Setup failed" : "规划失败"}</Badge>;
  return <Badge tone="emerald">{DEMO_MODE ? "In progress" : "进行中"}</Badge>;
}

function GrowthSparkline({ points }: { points: GrowthPoint[] }) {
  const values = points
    .map((p) => (typeof p.overall === "number" ? p.overall : null))
    .filter((v): v is number => v !== null);
  if (values.length < 2) return null;

  const width = 600;
  const height = 140;
  const pad = 14;
  const step = (width - pad * 2) / Math.max(values.length - 1, 1);
  const coords = values.map((value, index) => {
    const x = pad + index * step;
    const y = height - pad - (Math.max(0, Math.min(10, value)) / 10) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const area = `${line} L${coords[coords.length - 1][0]},${height - pad} L${coords[0][0]},${height - pad} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-3 h-32 w-full" role="img" aria-label={DEMO_MODE ? "Recent scores" : "最近综合分趋势"}>
      <defs>
        <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--offer-accent)" stopOpacity="0.22" />
          <stop offset="1" stopColor="var(--offer-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((t) => (
        <line
          key={t}
          x1={pad}
          x2={width - pad}
          y1={pad + t * (height - pad * 2)}
          y2={pad + t * (height - pad * 2)}
          stroke="var(--offer-line)"
          strokeDasharray="4 6"
        />
      ))}
      <path d={area} fill="url(#growth-fill)" className={s.growthArea} />
      <path d={line} fill="none" stroke="var(--offer-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className={s.growthLine} />
      {coords.map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index === coords.length - 1 ? 4 : 2.5} fill="var(--offer-accent)" />
      ))}
    </svg>
  );
}

const WEEK_LABELS = DEMO_MODE ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["日", "一", "二", "三", "四", "五", "六"];

function weekBars(items: HistoryItem[]) {
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() - (6 - index));
    const next = new Date(day);
    next.setDate(next.getDate() + 1);
    const count = items.filter((item) => {
      const t = new Date(item.started_at).getTime();
      return t >= day.getTime() && t < next.getTime();
    }).length;
    return { label: WEEK_LABELS[day.getDay()], count };
  });
}

export default function DashboardPage() {
  const [username, setUsername] = useState<string | null>(null);
  const [quota, setQuota] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [daily, setDaily] = useState<DailyQuestionRes | null>(null);
  const [dailyLoading, setDailyLoading] = useState(true);
  const [growth, setGrowth] = useState<GrowthPoint[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);
  const [feishuOn, setFeishuOn] = useState(false);
  const [feishuBound, setFeishuBound] = useState(false);
  const [feishuName, setFeishuName] = useState("");
  const [feishuBusy, setFeishuBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState("");
  const [todayLabel, setTodayLabel] = useState("");
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    const now = new Date();
    setTodayLabel(
      now.toLocaleDateString(DEMO_MODE ? "en-US" : "zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
    );
    api<{ username: string; platform_quota?: number; feishu_bound?: boolean; feishu_name?: string }>("/api/auth/me")
      .then((me) => {
        setUsername(me.username);
        if (typeof me.platform_quota === "number") setQuota(me.platform_quota);
        setFeishuBound(Boolean(me.feishu_bound));
        setFeishuName((me.feishu_name || "").trim());
      })
      .catch(() => {});
    api<{ enabled: boolean }>("/api/auth/feishu/config")
      .then((d) => setFeishuOn(Boolean(d.enabled)))
      .catch(() => setFeishuOn(false));
    api<{ items: HistoryItem[] }>("/api/interview/history?page_size=50")
      .then((res) => setHistory(res.items ?? []))
      .catch(() => setLoadFailed(true));
    api<Resume[]>("/api/resume")
      .then((list) => setResumes(Array.isArray(list) ? list : []))
      .catch(() => setResumes([]));
    api<DailyQuestionRes>("/api/daily/question")
      .then((res) => setDaily(res))
      .catch(() => setDaily(null))
      .finally(() => setDailyLoading(false));
    api<GrowthRes>("/api/interview/growth")
      .then((res) => setGrowth((res.points ?? []).slice(-7)))
      .catch(() => setGrowth([]));

    const q = new URLSearchParams(window.location.search);
    if (q.get("feishu") === "1") setNotice("绑定成功");
    const err = (q.get("feishu_error") || "").trim();
    if (err) setNoticeError(err);
    if (q.get("feishu") === "1" || err) {
      window.history.replaceState({}, "", "/dashboard");
    }
  }, []);

  async function bindFeishu() {
    setNotice("");
    setNoticeError("");
    setFeishuBusy(true);
    try {
      const res = await api<{ authorize_url: string }>("/api/auth/feishu/start?mode=bind");
      window.location.assign(res.authorize_url);
    } catch (error) {
      setNoticeError(error instanceof Error ? error.message : "发起飞书绑定失败");
      setFeishuBusy(false);
    }
  }

  const activeSession = history.find((item) => item.status === "active");
  const finished = history.filter((item) => item.status === "finished");
  const recent = history.slice(0, 3);
  const reports = history.filter((item) => item.has_report).slice(0, 2);
  const resume = resumes[0];
  const bars = weekBars(history);
  const weekTotal = bars.reduce((sum, item) => sum + item.count, 0);
  const last7 = weekTotal;

  const kpis = [
    { label: (DEMO_MODE ? "Interviews" : "累计面试"), value: history.length },
    { label: (DEMO_MODE ? "Reports" : "已出报告"), value: finished.length },
    { label: (DEMO_MODE ? "In progress" : "待继续"), value: DEMO_MODE ? history.filter(item => item.status === "active").length : activeSession ? 1 : 0 },
    { label: (DEMO_MODE ? "Last 7 days" : "近 7 天"), value: last7 },
  ];

  const growthFirst = growth.length ? Number(growth[0]?.overall ?? 0) : 0;
  const growthLast = growth.length ? Number(growth[growth.length - 1]?.overall ?? 0) : 0;
  const growthDelta = growthLast - growthFirst;

  return (
    <div className={s.page} data-motion={motionEnabled ? "on" : "off"}>
      <div className={s.content}>
        <header className={s.masthead}>
          <div className={s.headerAccents} aria-hidden="true"><IconSparkles /><span /><span /></div>
          <div className={s.headerTop}>
            <span className={s.eyebrow}>{DEMO_MODE ? "Practice dashboard" : "我的练习空间"}</span>
            <div className={s.headerMeta}>
              <span className={s.date}>{todayLabel || (DEMO_MODE ? "Dashboard" : "工作台")}</span>
              <button type="button" className={s.motionToggle} aria-pressed={motionEnabled} aria-label={DEMO_MODE ? "Animations" : "动态效果"} title={motionEnabled ? (DEMO_MODE ? "Disable animations" : "关闭动态效果") : (DEMO_MODE ? "Enable animations" : "开启动态效果")} onClick={() => setMotionEnabled(enabled => !enabled)}><IconSparkles /></button>
            </div>
          </div>
          <div className={s.headerBody}>
            <div className={s.greeting}>
              <h1 className={DEMO_MODE ? undefined : "font-brand"}>{DEMO_MODE ? "Welcome, " : "你好，"}{username ?? "…"}<span className={s.greetingDot}>{DEMO_MODE ? "." : "。"}</span></h1>
              <p>{DEMO_MODE ? "Pick up where you left off or review a saved question." : "今天想练点什么？先看看最近的状态。"}</p>
            </div>
            <div className={s.headerActions}>
              {!DEMO_MODE && quota !== null && <span className={s.quota}>剩余 <strong>{quota.toLocaleString("zh-CN")}</strong> 场</span>}
              <div className={s.actionButtons}>
                <Link href="/usage" className={s.secondaryButton}>{DEMO_MODE ? "Usage" : "用量查询"}</Link>
                <Link href="/interview/new" className={s.primaryButton}>{DEMO_MODE ? "Start interview" : "开始面试"}<IconArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
          <div className={s.headerRule}><span>{DEMO_MODE ? "Sample interview data and simulated feedback" : "每一次认真回答，都离理想更近一点。"}</span><span>{DEMO_MODE ? "Demo mode" : "练习 · 思考 · 进步"}</span></div>
        </header>

        {notice && <div role="status" className={s.success}>{notice}</div>}
        {noticeError && <div role="alert" className={s.error}>{noticeError}</div>}

        <section className={s.metrics} aria-label={DEMO_MODE ? "Practice summary" : "练习概览"}>
          {kpis.map((kpi, index) => {
            const Icon = [IconMic, IconReport, IconHistory, IconChart][index];
            return <div key={kpi.label} className={s.metric}>
              <div className={s.metricCaption}><span>{kpi.label}</span><Icon className="h-5 w-5" /></div>
              <div className={s.metricNumber}>{kpi.value}{!DEMO_MODE && <span>场</span>}</div>
            </div>;
          })}
        </section>

        {activeSession && <section className={s.resumeSession} aria-label={DEMO_MODE ? "Resume interview" : "继续上次面试"}>
          <span className={s.sessionIcon}><IconMic className="h-6 w-6" /></span>
          <div><span className={s.liveLabel}><i />{DEMO_MODE ? "In progress" : "有一场面试在等你"}</span><h2>{modeLabel(activeSession)}</h2><p>{fmtTime(activeSession.started_at)} · {DEMO_MODE ? `${activeSession.rounds_used} answers` : `已回答 ${activeSession.rounds_used} 轮`}</p></div>
          <Link href={`/interview/${activeSession.session_id}`} className={s.primaryButton}>{DEMO_MODE ? "Resume" : "继续面试"}<IconArrowRight className="h-4 w-4" /></Link>
        </section>}

        <section className={s.daily} aria-labelledby="daily-title">
          <div className={s.dailyRail}><span>{DEMO_MODE ? "DAILY PRACTICE" : "DAILY PRACTICE"}</span><strong className={DEMO_MODE ? undefined : "font-brand"} id="daily-title">{DEMO_MODE ? "Warm-up" : "每日一题"}</strong><span>{DEMO_MODE ? "One question" : "从一个好问题开始"}</span></div>
          <div className={s.dailyBody}>
            {daily?.available && daily.question ? <>
              <div className={s.dailyMeta}>
                <span className={s.company}><span aria-hidden="true">✦</span>{daily.question.company.name}{!DEMO_MODE && " 原题"}</span>
                <span className={s.difficulty} aria-label={DEMO_MODE ? `Difficulty ${daily.question.difficulty} of 5` : `难度 ${daily.question.difficulty}，共 5 级`}>{DEMO_MODE ? "Difficulty" : "难度"} <span>{[1,2,3,4,5].map(n => <i key={n} className={n <= daily.question!.difficulty ? s.difficultyActive : ""} />)}</span></span>
                <span className={s.dailyUpdate}>{DEMO_MODE ? "Sample question" : "每天更新"}</span>
              </div>
              <p className={s.dailyQuestion}>{daily.question.text}</p>
              <div className={s.dailyFoot}><span>{DEMO_MODE ? "Outline your answer before you start." : "先在心里组织思路，再去练一场。"}</span><Link href={DEMO_MODE ? "/interview/1" : "/interview/new"} className={s.dailyAction}>{DEMO_MODE ? "Practice" : "开始练习"}<IconArrowRight className="h-4 w-4" /></Link></div>
              {daily.review?.reason && <details className={s.dailyReason}><summary>{DEMO_MODE ? "Why this question?" : "选题说明"}</summary><p>{daily.review.reason}</p></details>}
            </> : <div className={s.dailyUnavailable}><p>{dailyLoading ? (DEMO_MODE ? "Loading today’s question…" : "正在获取今日题目…") : (DEMO_MODE ? "No question available today" : "今天的题目暂未就绪")}</p><span>{DEMO_MODE ? "Start a practice interview." : "也可以从一场面试开始今天的练习。"}</span><Link href="/interview/new" className={s.dailyAction}>{DEMO_MODE ? "Start interview" : "开始面试"}<IconArrowRight className="h-4 w-4" /></Link></div>}
          </div>
        </section>

        <div className={s.bodyGrid}>
          <div className={s.mainColumn}>
            {growth.length >= 2 && <section className={s.panel}>
              <div className={s.panelHeader}><div><span className={s.sectionKicker}>GROWTH</span><h2>{DEMO_MODE ? "Score trend" : "看见每一次进步"}</h2></div><Link href="/growth" className={s.textLink}>{DEMO_MODE ? "Progress" : "成长档案"}<IconArrowRight className="h-4 w-4" /></Link></div>
              <div className={s.growthContent}><p>{DEMO_MODE ? `Last ${growth.length} interviews · Score out of 10` : `最近 ${growth.length} 场 · 综合分，满分 10 分`}</p><GrowthSparkline points={growth} /><div className={s.growthValues}><span>{growthFirst.toFixed(1)}</span><span>{growthDelta >= 0 ? "↑" : "↓"} {Math.abs(growthDelta).toFixed(1)}</span><span>{growthLast.toFixed(1)}</span></div></div>
            </section>}

            <section className={s.panel} aria-labelledby="recent-title">
              <div className={s.panelHeader}><div><span className={s.sectionKicker}>{DEMO_MODE ? "HISTORY" : "RECENT SESSIONS"}</span><h2 id="recent-title">{DEMO_MODE ? "Recent interviews" : "最近面试"}</h2></div><Link href="/history" className={s.textLink}>{DEMO_MODE ? "View history" : "全部记录"}<IconArrowRight className="h-4 w-4" /></Link></div>
              {loadFailed ? <div className={s.empty}><IconHistory className="h-8 w-8" /><p>{DEMO_MODE ? "Unable to load history. Refresh to try again." : "历史记录加载失败，请刷新重试。"}</p></div> : recent.length === 0 ? <div className={s.empty}><span className={s.emptyIcon}><IconMic className="h-7 w-7" /></span><h3>{DEMO_MODE ? "Start your first interview" : "第一场练习，从这里开始"}</h3><p>{DEMO_MODE ? "Practice with a sample interview." : "模拟真实面试，把每一次回答变成经验。"}</p><Link href="/interview/new" className={s.primaryButton}>{DEMO_MODE ? "Start interview" : "开始第一场面试"}<IconArrowRight className="h-4 w-4" /></Link></div> : <div className={s.sessionList}>{recent.map((item, index) => <div key={item.session_id} className={s.sessionRow}>
                <span className={s.rowNumber}>{String(index + 1).padStart(2,"0")}</span>
                <div className={s.sessionInfo}><div><h3>{modeLabel(item)}</h3>{statusBadge(item.status)}</div><p>{fmtTime(item.started_at)}<span>·</span>{DEMO_MODE ? `${item.rounds_used} answers` : `已回答 ${item.rounds_used} 轮`}</p></div>
                {item.has_report ? <Link href={`/report/${item.session_id}`} className={s.rowAction}>{DEMO_MODE ? "View report" : "查看报告"}<IconArrowRight className="h-4 w-4" /></Link> : item.status === "abandoned" || item.status === "failed" ? <Link href="/interview/new" className={s.rowAction}>{DEMO_MODE ? "Try again" : "再练一场"}<IconArrowRight className="h-4 w-4" /></Link> : <Link href={`/interview/${item.session_id}`} className={s.rowAction}>{DEMO_MODE ? "Resume" : "继续面试"}<IconArrowRight className="h-4 w-4" /></Link>}
              </div>)}</div>}
            </section>

            <section className={`${s.panel} ${s.weekPanel}`}>
              <div className={s.panelHeader}><div><span className={s.sectionKicker}>{DEMO_MODE ? "PRACTICE" : "KEEP PRACTICING"}</span><h2>{DEMO_MODE ? "Weekly activity" : "近 7 天练习"}</h2></div><span className={s.weekCount}>{!DEMO_MODE && "共 "}<b>{weekTotal}</b> {DEMO_MODE ? "sessions" : "场"}</span></div>
              <div className={s.weekBars}>{bars.map((bar, index) => <div key={index}><span>{bar.count}</span><div className={s.barTrack}><i style={{ height: `${bar.count ? Math.max(12, bar.count / Math.max(1, ...bars.map(b => b.count)) * 100) : 5}%` }} /></div><small>{!DEMO_MODE && "周"}{bar.label}</small></div>)}</div>
            </section>
          </div>

          <aside className={s.sideColumn} aria-label={DEMO_MODE ? "Practice materials" : "练习资料"}>
            <section className={`${s.panel} ${s.resumePanel}`}>
              <div className={s.panelHeader}><div><span className={s.sectionKicker}>{DEMO_MODE ? "PROFILE" : "YOUR RESUME"}</span><h2>{DEMO_MODE ? "Current resume" : "当前简历"}</h2></div><IconUpload className="h-5 w-5" /></div>
              <div className={s.resumeContent}>
                {resume ? <><span className={s.fileIcon}><IconReport className="h-6 w-6" /></span><h3>{resume.filename}</h3><p>{resume.is_sample ? (DEMO_MODE ? "Sample resume" : "当前为虚拟示例，上传本人简历获得更真实的追问。") : DEMO_MODE ? "Sample resume" : `更新于 ${fmtDate(resume.created_at)}`}</p><Badge tone={resume.is_sample ? "amber" : resume.profile ? "emerald" : "amber"}>{resume.is_sample ? (DEMO_MODE ? "Sample resume" : "虚拟体验简历") : resume.profile ? (DEMO_MODE ? "Parsed" : "已解析") : (DEMO_MODE ? "Pending" : "待解析")}</Badge></> : <><span className={s.fileIcon}><IconUpload className="h-6 w-6" /></span><h3>{DEMO_MODE ? "Add a resume" : "准备好你的第一份简历"}</h3><p>{DEMO_MODE ? "Try the sample resume." : "也可先用默认虚拟简历体验面试。"}</p></>}
                <Link href="/resume/upload" className={s.resumeLink}>{resume && !resume.is_sample ? (DEMO_MODE ? "View resume" : "管理我的简历") : (DEMO_MODE ? "Upload resume" : "上传我的简历")}<IconArrowRight className="h-4 w-4" /></Link>
              </div>
            </section>

            <section className={s.panel}>
              <div className={s.panelHeader}><div><span className={s.sectionKicker}>REFLECTION</span><h2>{DEMO_MODE ? "Recent reports" : "最近报告"}</h2></div><Link href="/history" className={s.textLink}>{DEMO_MODE ? "View all" : "全部"}<IconArrowRight className="h-4 w-4" /></Link></div>
              {reports.length === 0 ? <div className={s.quietEmpty}><IconReport className="h-6 w-6" /><p>{DEMO_MODE ? "No reports yet" : "练习之后，回头看见成长。"}</p><span>{DEMO_MODE ? "Completed interviews appear here." : "完成面试后，报告会保存在这里。"}</span></div> : reports.map(item => <Link key={item.session_id} href={`/report/${item.session_id}`} className={s.reportRow}><IconReport className="h-5 w-5" /><div><h3>{modeLabel(item)}</h3><p>{fmtTime(item.started_at)}</p></div><IconArrowRight className="h-4 w-4" /></Link>)}
            </section>

            {feishuOn && <section id="feishu-bind" className={s.feishu}><IconChat className="h-5 w-5" /><div><h3>把练习带进飞书</h3><p>{feishuBound ? `已绑定${feishuName ? ` · ${feishuName}` : ""}` : "随时随地，继续你的面试练习。"}</p></div>{!feishuBound && <button type="button" disabled={feishuBusy} onClick={() => void bindFeishu()}>{feishuBusy ? "跳转中…" : "绑定 →"}</button>}</section>}
          </aside>
        </div>
      </div>
    </div>
  );
}
