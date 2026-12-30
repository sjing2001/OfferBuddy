"use client";

import { useState } from "react";
import { ButtonLink, Card, btnCls } from "@/components/ui";
import { DEMO_MINUTES_RECORDINGS } from "@/lib/demo";
import { sampleReport } from "@/lib/demo-report";
import RadarChart from "@/components/RadarChart";

export function SampleDebrief() {
  const [selected, setSelected] = useState(DEMO_MINUTES_RECORDINGS[0]);
  const analysis = selected.analysis;
  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 p-5 sm:p-8">
      <h1 className="text-3xl font-semibold">Interview Debrief</h1>
      <div className="flex flex-wrap gap-2">
        {DEMO_MINUTES_RECORDINGS.map(record => (
          <button key={record.id} type="button" aria-pressed={record.id === selected.id}
            className={btnCls(record.id === selected.id ? "primary" : "secondary")}
            onClick={() => setSelected(record)}>
            {record.title}
          </button>
        ))}
      </div>
      <Card className="space-y-4 p-6">
        <h2 className="font-semibold">{selected.interview_round} · {selected.target_role}</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-600">{selected.transcript}</p>
        <div className="font-medium">Sample score {selected.overall_score}/10 · {selected.grade}</div>
        {analysis && <p className="text-sm leading-6">{analysis.summary}</p>}
      </Card>
      {analysis && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {analysis.dimensions.map(dimension => (
            <Card key={dimension.name} className="p-5">
              <h2 className="font-semibold">{dimension.name} · {dimension.score}/10</h2>
              <p className="mt-2 text-sm text-slate-600">{dimension.comment}</p>
            </Card>
          ))}
        </div>
        {analysis.qa_items.map(item => (
          <Card key={item.index} className="space-y-3 p-6 text-sm leading-6">
            <h2 className="text-base font-semibold">{item.question}</h2>
            <p>{item.candidate_answer_summary}</p>
            <p className="text-emerald-700">{item.strengths.join(" · ")}</p>
            <p className="text-amber-800">{item.issues.join(" · ")}</p>
            <details>
              <summary className="cursor-pointer font-medium text-blue-700">Show a stronger answer</summary>
              <p className="mt-2">{item.better_answer}</p>
            </details>
          </Card>
        ))}
      </>}
      <ButtonLink href="/interview/1">Practice follow-up questions</ButtonLink>
    </div>
  );
}

export function SampleProgress() {
  const report = sampleReport.report;
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 p-5 sm:p-8">
      <h1 className="text-3xl font-semibold">Practice Progress</h1>
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-semibold">Latest interview</h2>
          <RadarChart data={Object.entries(report.dimension_scores).map(([label, value]) => ({ label, value }))} />
        </Card>
        <Card className="space-y-4 p-6">
          <h2 className="font-semibold">Topics to practice</h2>
          {report.per_question.map(item => (
            <div key={item.topic} className="border-b border-slate-100 pb-3 text-sm">
              <h3 className="font-medium">{item.topic} · {item.score}/10</h3>
              <p className="mt-1 text-slate-600">{item.weaknesses.join(" ")}</p>
            </div>
          ))}
          <ButtonLink href="/report/2">View report</ButtonLink>
        </Card>
      </div>
    </div>
  );
}
