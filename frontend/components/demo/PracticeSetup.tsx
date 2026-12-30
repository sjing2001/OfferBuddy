"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ButtonLink, Card, btnCls } from "@/components/ui";
import { DEMO_CATALOG, DEMO_RESUME_TEXT, DEMO_RESUMES } from "@/lib/demo";
import { api } from "@/lib/api";

const field = "mt-2 block w-full rounded-xl border border-blue-100 bg-white p-3 text-sm font-normal";

export function SampleResume() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 p-6">
      <h1 className="text-3xl font-semibold">Sample Resume</h1>
      <Card className="space-y-4 p-6">
        <h2 className="font-semibold">{DEMO_RESUMES[0].filename}</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">{DEMO_RESUME_TEXT}</p>
      </Card>
      <ButtonLink href="/interview/new">Practice with this resume</ButtonLink>
    </div>
  );
}

export function PracticeSetup() {
  const router = useRouter();
  const [mode, setMode] = useState("project");
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 p-6">
      <h1 className="text-3xl font-semibold">Start an Interview</h1>
      <Card className="p-6">
        <form className="space-y-5" onSubmit={async event => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const params = new URLSearchParams({
            role: String(form.get("role")),
            company: String(form.get("company")),
          });
          if (mode === "project") await api("/api/interview/session", { method: "POST" });
          router.push(`/interview/${mode === "coding" ? 3 : 1}?${params}`);
        }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-medium">Resume</span>
            <ButtonLink href="/resume/upload" variant="secondary" size="sm">{DEMO_RESUMES[0].filename}</ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Target role
              <select className={field} name="role">
                {DEMO_CATALOG.categories.map(category => (
                  <optgroup key={category.name} label={category.name}>
                    {category.roles.map(role => <option key={role.id}>{role.name}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium">Target company
              <select className={field} name="company">
                {DEMO_CATALOG.companies.map(company => <option key={company.id}>{company.name}</option>)}
              </select>
            </label>
          </div>
          <label className="block text-sm font-medium">Interview format
            <select className={field} value={mode} onChange={event => setMode(event.target.value)}>
              <option value="project">Project Deep Dive</option>
              <option value="coding">Coding Practice</option>
            </select>
          </label>
          <p className="text-sm leading-6 text-slate-600">The demo uses a fixed set of sample questions. Your selections appear in the session header.</p>
          <button type="submit" className={btnCls()}>Start practice</button>
        </form>
      </Card>
    </div>
  );
}
