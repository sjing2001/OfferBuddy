import Link from "next/link";
import { ButtonLink, Card, IconArrowRight } from "@/components/ui";
import { DEMO_MODE } from "@/lib/demo";

const features = [
  { name: "Interview setup", href: "/interview/new", text: "Choose a target role, company and interview format. Start with a sample resume." },
  { name: "Project Deep Dive", href: "/interview/1", text: "Explain a design decision and practice follow-up questions about failures and trade-offs." },
  { name: "Coding Practice", href: "/interview/3", text: "Try Two Sum in Python, Java, C++ or Go. Run the example and inspect a simulated result." },
  { name: "Interview Debrief", href: "/minutes", text: "Read a sample transcript and see how an answer could be improved." },
  { name: "Interview Report", href: "/report/2", text: "Explore five skill scores, question feedback and reference answers." },
  { name: "Review List", href: "/review-book", text: "Save questions from the report and schedule the next review based on how well you recall each answer." },
];

export default function OverviewPage() {
  if (!DEMO_MODE) return <ButtonLink href="/">返回首页</ButtonLink>;
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:py-16">
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Practice a technical interview with OfferBuddy</h1>
      <p className="mt-4 max-w-2xl leading-7 text-slate-600">
        Start with a sample project, answer follow-up questions, then revisit the topics you want to practice.
        This demo uses sample interviews and simulated feedback. Your review list stays in this browser.
      </p>
      <ButtonLink href="/dashboard" className="mt-6">Open Dashboard <IconArrowRight /></ButtonLink>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ name, href, text }) => (
          <Link key={href} href={href} className="group">
            <Card className="h-full p-6 group-hover:border-blue-400">
              <h2 className="flex items-center justify-between font-semibold text-blue-700">{name}<IconArrowRight /></h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-slate-500">
        <a className="hover:underline" href="https://github.com/sjing2001/OfferBuddy">This fork on GitHub</a>
        {" · "}
        <a className="hover:underline" href="https://github.com/nickhuuu/OfferBuddy">Original project by nickhuuu</a>
      </p>
    </div>
  );
}
