import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import FaqSection from "../../components/FaqSection";
import RelatedReading from "../../components/RelatedReading";
import { blogPostingSchema } from "@/lib/schema";

const TITLE =
  "AI Agent Departments: The Memory, Autonomy Gates, and Unit Economics Behind a Three-Person Company";
const DESCRIPTION =
  "Three founders, nine AI agent departments, about $1,700 a day in model spend. A technical teardown of the architecture Kenshi Arasaki described to Greg Isenberg: role specs, three-tier memory, a leased task queue, statistically earned autonomy, and cost per accepted result.";
const SOCIAL_DESCRIPTION =
  "Three founders, nine agent departments, about $1,700 a day. The memory design, task queue, autonomy gates, and unit economics that make it work, with tested SQL and the math the headline leaves out.";
const VIDEO = "https://www.youtube.com/watch?v=oYPrhYiPaMY";

export const metadata: Metadata = {
  title: `${TITLE} | Arrnaya Blog`,
  description: DESCRIPTION,
  keywords: [
    "AI agent teams",
    "AI agent departments",
    "one person business with AI agents",
    "AI agent architecture",
    "AI agent memory",
    "agent memory Postgres pgvector",
    "GBrain",
    "multi-agent orchestration",
    "AI agent guardrails",
    "human in the loop AI",
    "AI agent autonomy",
    "cost per accepted result",
    "AI agent unit economics",
    "agent task queue",
    "Slack AI agents",
    "self-improving AI agents",
    "Kenshi Arasaki",
    "Greg Isenberg AI agents",
    "AI agent role specification",
    "AI native company",
  ],
  authors: [{ name: "Arrnaya" }],
  openGraph: {
    type: "article",
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    publishedTime: "2026-12-17",
    tags: [
      "AI Agents",
      "Agent Memory",
      "Multi-Agent Systems",
      "Human in the Loop",
      "Unit Economics",
      "AI-Native Company",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
  },
};

const toc = [
  { id: "the-case", label: "What the Case Study Shows" },
  { id: "anatomy", label: "Anatomy of an Agent Department" },
  { id: "role-spec", label: "Write the Role Before the Agent" },
  { id: "memory", label: "Memory: Three Records, Three Read Paths" },
  { id: "queue", label: "Run a Queue, Not a Swarm" },
  { id: "autonomy", label: "Autonomy as a Statistical Claim" },
  { id: "security", label: "The Shared Brain Is an Attack Surface" },
  { id: "economics", label: "Cost per Accepted Result" },
  { id: "edge", label: "What Agents Don't Supply" },
  { id: "roadmap", label: "A 30-Day Rollout" },
  { id: "conclusion", label: "Conclusion" },
];

const linkCls =
  "text-[#c2703f] hover:text-[#74805e] transition-colors underline underline-offset-4";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {children}
    </a>
  );
}

/** Link to a moment in the source interview. */
function At({ t, children }: { t: number; children: ReactNode }) {
  return <A href={`${VIDEO}&t=${t}s`}>{children}</A>;
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed">{children}</p>
  );
}

function C({ children }: { children: ReactNode }) {
  return <code className="text-[var(--text)]">{children}</code>;
}

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <div className="mb-10 pb-6 border-b border-[var(--border)]">
        <div className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-dim)] mb-3">
          {label}
        </div>
        <h2 className="font-display text-xl md:text-[26px] font-bold text-[var(--text)] mb-4 leading-snug">
          {title}
        </h2>
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function Code({ label, children }: { label: string; children: string }) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden my-8">
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border)] bg-[rgba(0,0,0,0.02)]">
        <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-dim)]">
          {label}
        </span>
      </div>
      <pre className="p-5 text-[13px] leading-relaxed overflow-x-auto text-[var(--text-muted)]">
        {children}
      </pre>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto my-10">
      <table className="w-full text-[13px] border-collapse">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {head.map((h) => (
              <th
                key={h}
                className="text-left py-3 px-4 text-[10px] font-mono tracking-widest uppercase text-[#74805e]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[0]}
              className="border-b border-[var(--border)]/60 hover:bg-[rgba(116,128,94,0.04)] transition-colors"
            >
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`py-3 px-4 align-top ${
                    i === 0 ? "text-[var(--text)] font-medium" : "text-[var(--text-muted)]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Quote({ cite, children }: { cite: ReactNode; children: ReactNode }) {
  return (
    <div className="my-10 border-l-[3px] border-[#74805e] bg-[rgba(116,128,94,0.06)] rounded-r-lg p-6 md:p-8 relative">
      <div className="absolute top-2 left-4 text-6xl text-[#74805e] opacity-20 font-serif leading-none">
        &ldquo;
      </div>
      <p className="text-base md:text-lg italic text-[#74805e] leading-relaxed relative z-10 mb-3">
        {children}
      </p>
      <cite className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-dim)] not-italic">
        {cite}
      </cite>
    </div>
  );
}

function Steps({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="space-y-0 my-10">
      {items.map((item, i) => (
        <div key={item.title} className="flex gap-4 py-5 border-b border-[var(--border)]/60">
          <span className="w-9 h-9 rounded-full bg-[var(--bg-card)] border-2 border-[#74805e] flex items-center justify-center text-sm font-bold text-[#74805e] shrink-0 mt-0.5">
            {i + 1}
          </span>
          <div>
            <strong className="text-[var(--text)] block mb-1 text-sm">{item.title}</strong>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BlogPost() {
  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema({
            headline: TITLE,
            description: DESCRIPTION,
            slug: "ai-agent-departments-architecture",
            datePublished: "2026-12-17",
            keywords: [
              "AI agent teams",
              "AI agent departments",
              "AI agent architecture",
              "AI agent memory",
              "multi-agent orchestration",
              "AI agent guardrails",
              "AI agent autonomy",
              "cost per accepted result",
            ],
          }),
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Build a 1-Person Business with AI Agents",
            description:
              "Greg Isenberg interviews Kenshi Arasaki about running a three-founder company through nine AI agent departments.",
            thumbnailUrl: "https://i.ytimg.com/vi/oYPrhYiPaMY/hqdefault.jpg",
            uploadDate: "2026-12-09T12:30:09-08:00",
            duration: "PT39M56S",
            embedUrl: "https://www.youtube.com/embed/oYPrhYiPaMY",
            author: { "@type": "Person", name: "Greg Isenberg" },
          },
        ]}
      />
      <Navbar />

      <article className="pt-20">
        {/* Hero */}
        <header className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[#ece1cc]" />
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#74805e] opacity-15 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#c2703f] opacity-15 blur-[100px]" />
          <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-[#b98a3d] opacity-10 blur-[80px]" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 30%, rgba(116,128,94,0.35) 0px, rgba(116,128,94,0.35) 1px, transparent 1px),
                                radial-gradient(circle at 70% 20%, rgba(194,112,63,0.3) 0px, rgba(194,112,63,0.3) 1.5px, transparent 1.5px),
                                radial-gradient(circle at 40% 70%, rgba(116,128,94,0.3) 0px, rgba(116,128,94,0.3) 1px, transparent 1px),
                                radial-gradient(circle at 80% 60%, rgba(185,138,61,0.25) 0px, rgba(185,138,61,0.25) 1px, transparent 1px),
                                radial-gradient(circle at 15% 80%, rgba(194,112,63,0.25) 0px, rgba(194,112,63,0.25) 1.5px, transparent 1.5px),
                                radial-gradient(circle at 60% 50%, rgba(116,128,94,0.2) 0px, rgba(116,128,94,0.2) 2px, transparent 2px),
                                radial-gradient(circle at 90% 85%, rgba(194,112,63,0.25) 0px, rgba(194,112,63,0.25) 1px, transparent 1px),
                                radial-gradient(circle at 35% 15%, rgba(185,138,61,0.2) 0px, rgba(185,138,61,0.2) 1px, transparent 1px)`,
              backgroundSize:
                "250px 250px, 300px 300px, 200px 200px, 350px 350px, 280px 280px, 400px 400px, 220px 220px, 320px 320px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f5efe2]" />

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-28 md:py-36">
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="text-[11px] font-semibold tracking-wider uppercase px-4 py-2 rounded-full bg-[rgba(116,128,94,0.15)] text-[#74805e] border border-[rgba(116,128,94,0.3)] backdrop-blur-sm">
                AI Agents · Systems Design · Operations
              </span>
              <span className="text-[11px] text-[#5c5644]">18 min read · Advanced</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-8">
              AI Agent Departments
              <br />
              <span className="bg-gradient-to-r from-[#74805e] to-[#c2703f] bg-clip-text text-transparent">
                Memory, Gates, and Unit Economics
              </span>
              <br />
              Behind a Three-Person Company
            </h1>
            <p className="text-base md:text-lg text-[#5c5644] max-w-[720px] leading-relaxed mb-10">
              A support agent sends a fluent, friendly reply that promises a refund nobody authorized. One founder fixes the reply. Another changes the system so the next hundred replies come out right. Only the second founder is building an agent department, and most of the engineering goes into that difference.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { num: "3 : 9", label: "Founders to agent departments in the case study" },
                { num: "$1,700", label: "Reported daily model spend, across all departments" },
                { num: "13.9%", label: "Failure rate still possible after 20 clean runs (95% bound)" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-2xl md:text-3xl font-extrabold text-[#201c14]">{stat.num}</span>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#8a8268] max-w-[220px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* TOC */}
        <div className="bg-[var(--bg-card)] border-b border-[var(--border)]">
          <div className="max-w-[1200px] mx-auto px-6 py-8">
            <div className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-dim)] mb-4">Contents</div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {toc.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-[var(--text-muted)] hover:text-[#74805e] transition-colors leading-relaxed flex items-start gap-3"
                  >
                    <span className="text-[10px] font-mono text-[var(--text-dim)] mt-0.5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
          <div className="space-y-24">
            {/* Intro */}
            <div className="space-y-6">
              <P>
                On December 9, 2026, Greg Isenberg published an interview titled <A href={VIDEO}>Build a 1-Person Business with AI Agents</A>. His guest, <A href="https://x.com/arasakik">Kenshi Arasaki</A>, runs a consumer app company with two co-founders and nine &quot;virtual departments&quot; made of AI agents. The headline is an $80 million run rate in seven months. The more useful part is the forty minutes in between, where Arasaki describes how the departments are specified, how they remember, and how they earn the right to act without a human checking.
              </P>
              <P>
                This article turns that conversation into an engineering design. It draws on the interview, on a companion handbook called <em>The Founder&apos;s Guide to AI Agent Teams</em>, and on recent benchmark data about agent memory. Claims made in the interview link to the moment they were made. The schemas, the gate logic, and the arithmetic built on top are this article&apos;s own, and they are not a description of Arasaki&apos;s code, which he did not show.
              </P>

              <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden my-8">
                <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[var(--border)] bg-[rgba(0,0,0,0.02)]">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-dim)]">
                    Source Interview · Greg Isenberg with Kenshi Arasaki · 39:56
                  </span>
                  <a
                    href={VIDEO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-mono tracking-widest uppercase text-[#74805e] hover:text-[#8fa077] transition-colors shrink-0"
                  >
                    Open on YouTube ↗
                  </a>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/oYPrhYiPaMY"
                    title="Build a 1-Person Business with AI Agents | Greg Isenberg"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            <Section id="the-case" label="01 · Evidence" title="What the Case Study Shows">
              <P>
                The company makes a chat-based narrative game in which users swipe to meet fictional characters and then talk to them. Its nine departments cover customer support, product performance, creative ops, chat QA, marketing ops, UGC ops, SEO ops, LLM ops, and <At t={188}>an agent whose only job is to build new departments</At>. The founders meet once a day, decide what they want, and hand the work over in Slack.
              </P>
              <P>
                Every performance figure below is self-reported. That doesn&apos;t make the figures wrong, but it decides how much weight a design should put on them.
              </P>
              <Table
                head={["Claim", "Basis", "How to Read It"]}
                rows={[
                  ["$80M run rate in seven months", "Stated in the introduction", "A recent period annualized. It is neither audited revenue nor profit."],
                  ["About $70M gross run rate", "Arasaki's reading of a Sensor Tower estimate, trailing 30 days", "A third-party estimate, net of Apple's 30% cut, grossed up by the founder. He notes that it lags."],
                  ["About $1,700 a day in costs", "Stated by Arasaki", "Frontier model usage through APIs. Founder review time is not included."],
                  ["Output of almost 60 full-time staff", "\"By our estimate\"", "An opinion about equivalence, not measured headcount replacement."],
                  ["Support now beats a former team of 15 to 20", "Arasaki's judgment", "Plausible for a narrow task. No quality metric was given."],
                  ["About 3,000 ad creatives a month", "Stated by Arasaki", "An activity count. What matters is how many earned back their spend."],
                ]}
              />
              <P>
                Two more details rarely survive the retelling. This is a three-person company, so the title is a provocation. And Arasaki and his co-founders <At t={1026}>have computer science backgrounds</At>, and Arasaki previously ran a mobile games company. He believes non-engineers can build something similar, and says his own background helped.
              </P>
            </Section>

            <Section id="anatomy" label="02 · Architecture" title="Anatomy of an Agent Department">
              <P>
                Arasaki gives every department <At t={489}>the same five primitives</At>: skills, memory, a self-improvement loop, a configurable model, and scheduled jobs. Stripped of the org-chart language, a department is a versioned bundle of configuration and state that any worker can load.
              </P>
              <Table
                head={["Primitive", "What It Is", "What Breaks Without It"]}
                rows={[
                  ["Skills", "Written procedures and the tools they may call", "Each run improvises its own process, so errors can't be traced to a cause"],
                  ["Memory", "Markdown records in git, plus an index for recall", "Every run starts like a new employee's first morning"],
                  ["Self-improvement loop", "Feedback turned into a proposed rule, tested, then promoted", "Corrections fix one output and are lost"],
                  ["Configurable model", "The model is a setting per department", "One vendor's price or latency change hits every function at once"],
                  ["Scheduled jobs", "Recurring triggers that start work unprompted", "The system only moves when a founder remembers to ask"],
                ]}
              />
              <P>
                The design choice that makes this manageable is uniformity. Because <At t={1306}>each department&apos;s setup script lives in a git repo</At>, every cloud worker is identical and any worker can act as any department. The department is data and the worker is disposable. That is the same separation that made stateless web servers easy to scale, and it matters for the same reason: a crashed worker costs one attempt, not one department.
              </P>
              <Code label="Reference Flow (Reconstructed From the Interview)">
{`Founders (3)
   |  request, feedback, approvals
   v
Slack            one channel per department, one thread per task
   |  polled every 10 seconds
   v
Dispatcher       assigns each task to the first free worker
   |
   v
Worker pool      identical cloud machines, one git worktree per task
   |   \\
   |    \\--> Company brain   markdown in git + Postgres index
   v
Result           draft, report, or action --> gate --> outside world`}
              </Code>
              <P>
                A department is worth creating when its decisions, inputs, and outputs belong together. An empty box on an org chart is not a reason. One well-scoped agent that reviews refund drafts will usually beat five agents with executive titles and overlapping permissions, because overlap creates a specific failure: two agents that can each quietly approve the same thing leave nobody accountable for the approval.
              </P>
            </Section>

            <Section id="role-spec" label="03 · Specification" title="Write the Role Before the Agent">
              <P>
                The department-building agent is easy to misread as agents spawning agents. What it actually does is <At t={698}>interview the founders</At>. It asks what the job is, checks whether an existing department could absorb it, and only then writes a spec. Arasaki lists the ground it covers: mission, concrete tasks, data sources, tools, decision rules, guardrails, the scope of work to accept in Slack, scheduled loops, and success metrics with self-improvement.
              </P>
              <P>
                Teams should run that interview by hand a few times before automating it. The output should be something a reviewer can test on Monday. A personality description isn&apos;t. Here is a role for a competitive research agent, written as configuration that the runtime can enforce:
              </P>
              <Code label="Role Card — Competitive Pricing Research">
{`role: pricing-research
version: 4                       # git-tagged; revert = roll back the role
mission: Give product one trustworthy page comparing 3 published offers.

trigger: new thread in #pricing-research naming a product category
deliverable: one-page brief, every price linked to its source

authority:
  source_order:                  # settles conflicts without debate
    - current official price page
    - official documentation
    - dated third-party article
  tools: [web_read, brief_write] # no email, no purchase, no CRM
  forbidden:
    - contact a vendor
    - describe a list price as a completed sale
    - compare prices across different billing periods or markets

review:
  approver: product-lead         # a person, never the agent itself
  checks: [links_resolve, billing_period_captured, currency_captured]

limits:
  max_minutes: 15
  max_usd: 2.00
  on_missing_source: mark "not comparable" and continue
  on_limit: stop, save checkpoint, escalate

learning:
  proposes_lessons_to: memory/pricing-research/proposed/
  promoted_by: product-lead`}
              </Code>
              <P>
                The <C>source_order</C> field looks minor and isn&apos;t. Arasaki&apos;s departments talk to each other, and <At t={841}>sometimes they argue</At>, because they are reading different sources. The fix was not a smarter model. A founder named the authoritative source. Putting that ranking in the spec resolves the argument before it starts.
              </P>
            </Section>

            <Section id="memory" label="04 · State" title="Memory: Three Records, Three Read Paths">
              <P>
                Arasaki is blunt that <At t={1137}>a department doesn&apos;t work without memory</At>. His design keeps <At t={528}>thousands of markdown files in git</At>, split into three kinds: facts that must load on every run, a logbook of work already done, and lessons learned from feedback. A small local embedding model indexes them in Postgres so each task pulls in only the relevant subset.
              </P>
              <P>
                The split matters because each kind should be read differently and carries different authority. Treating all three as one pile of searchable text is the most common design error, since it lets a half-relevant lesson outrank a policy.
              </P>
              <Table
                head={["Record", "Question It Answers", "Read Path", "Who May Write", "Authority"]}
                rows={[
                  ["Policy / facts", "What must be true now?", "Loaded in full, every run", "A human, by reviewed commit", "Binding"],
                  ["Logbook", "What already happened?", "Exact lookup by task ID or date", "The worker, append-only", "Evidence only"],
                  ["Lessons", "What did past mistakes teach?", "Semantic search, top few", "Agent proposes, human promotes", "Advice; never overrides policy"],
                ]}
              />
              <P>
                In Postgres with <A href="https://github.com/pgvector/pgvector">pgvector</A>, that becomes one small table. The markdown in git stays the source of truth, and the table is an index that can be rebuilt at any time.
              </P>
              <Code label="Memory Index and Lesson Recall — Postgres + pgvector">
{`CREATE TABLE memory (
  path          text PRIMARY KEY,          -- markdown file in git
  kind          text NOT NULL CHECK (kind IN ('policy','log','lesson')),
  department    text NOT NULL,             -- or 'company'
  status        text NOT NULL CHECK (status IN
                  ('proposed','active','superseded')),
  superseded_by text REFERENCES memory(path),
  body          text NOT NULL,
  embedding     vector(384)                -- lessons only
);

-- $1 = department, $2 = embedding of the task description
WITH RECURSIVE hits AS (
  SELECT path, superseded_by, embedding <=> $2 AS dist
  FROM memory
  WHERE kind = 'lesson' AND status <> 'proposed'
    AND department IN ($1, 'company')
  ORDER BY dist LIMIT 8
), chain AS (
  SELECT * FROM hits
  UNION                                    -- follow each correction
  SELECT m.path, m.superseded_by, c.dist
  FROM chain c JOIN memory m ON m.path = c.superseded_by
)
SELECT m.path, m.body, min(c.dist) AS dist
FROM chain c JOIN memory m USING (path)
WHERE m.status = 'active'
GROUP BY m.path, m.body
ORDER BY dist;`}
              </Code>
              <P>
                The recursive step handles a failure that plain vector search doesn&apos;t. An old incident note full of matching symptoms often ranks above the short correction that replaced it. This query deliberately lets the stale note match, then follows its pointer to the current rule and returns only that. Proposed lessons are never returned, so nothing unreviewed influences a run.
              </P>
              <P>
                There is now data on how much this matters. Arasaki&apos;s team took inspiration from <A href="https://github.com/garrytan/gbrain">GBrain</A>, Garry Tan&apos;s open-source memory project. On December 14, 2026, that project published <A href="https://github.com/garrytan/gbrain-evals/blob/cd05f6734fbc660307729f6b9e31c799287a9583/docs/benchmarks/2026-12-14-learn-scale-v2.md">a 2,160-trial benchmark</A> of three frontier models working over histories that contain corrections and contradictions:
              </P>
              <Table
                head={["History Size", "Plain Keyword Search", "What It Implies"]}
                rows={[
                  ["100 records", "100%", "Files and text search are enough. Build nothing else."],
                  ["1,000 records", "83.3%", "Start marking superseded records"],
                  ["10,000 records", "63.9%", "Correction-following retrieval is clearly ahead"],
                  ["100,000 records", "50.0%", "Every question that depended on history failed"],
                ]}
              />
              <P>
                At 100,000 records, a research harness that flagged outdated entries and followed citations to their corrections scored 94.4% on the same tasks. The study also tested distilling history into compact lessons ahead of time. Accuracy was statistically indistinguishable from repaired retrieval overall, but modeled curation overhead at the largest size was about 230 times higher. The authors recommend fixing retrieval before building a lesson pipeline.
              </P>
              <div className="bg-[rgba(185,138,61,0.06)] border border-[rgba(185,138,61,0.2)] rounded-xl p-6 md:p-8">
                <div className="text-[10px] font-mono tracking-widest uppercase text-[#b98a3d] mb-3">Read the Benchmark Carefully</div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  The records are synthetic, the authors maintain the product, and the 94.4% came from a prototype, not shipped software. In a follow-up on the same 100,000-record tasks, the released version of GBrain scored 69.4%. The direction is useful for design. The exact numbers won&apos;t transfer to another company&apos;s files.
                </p>
              </div>
              <P>
                A practical reading for small teams: start with markdown files and text search. Keep lessons few, human-approved, and explicitly linked when one replaces another. Add embeddings when there is a list of specific recalls that failed. Arasaki&apos;s account points the same way. He asked the model for <At t={1042}>a simpler and better design about 20 times</At> before the structure settled.
              </P>
            </Section>

            <Section id="queue" label="05 · Orchestration" title="Run a Queue, Not a Swarm">
              <P>
                Chat is a good place to ask for work and a poor place to record it. In the interview, <At t={1215}>each task gets its own Slack thread</At>, a dispatcher checks for new work every 10 seconds, and a free worker picks it up in <A href="https://git-scm.com/docs/git-worktree">a separate git worktree</A> so parallel tasks don&apos;t overwrite each other. The pool can grow to hundreds of agents.
              </P>
              <P>
                The test of this layer is what happens when a worker dies halfway through. Another worker must be able to tell what was finished, what must not be repeated, and who approves the next step. Two tables cover it:
              </P>
              <Code label="Task Record and Side-Effect Ledger — Postgres">
{`CREATE TABLE tasks (
  id            bigserial PRIMARY KEY,
  department    text NOT NULL,
  thread_ref    text NOT NULL UNIQUE,        -- one thread = one task
  input         jsonb NOT NULL,
  state         text NOT NULL DEFAULT 'queued' CHECK (state IN
                  ('queued','running','needs_review',
                   'accepted','rejected','failed')),
  attempt       int  NOT NULL DEFAULT 0,
  lease_until   timestamptz,
  checkpoint    jsonb NOT NULL DEFAULT '{}', -- what is already done
  result_ref    text,                        -- link to the artifact
  next_approver text,
  cost_usd      numeric(10,4) NOT NULL DEFAULT 0
);

CREATE TABLE side_effects (
  idempotency_key text PRIMARY KEY,          -- task + action + target
  task_id         bigint NOT NULL REFERENCES tasks(id),
  approved_by     text NOT NULL,
  status          text NOT NULL DEFAULT 'pending'
);

-- Claim: one worker per task, and expired leases are picked up again
UPDATE tasks SET
  state       = 'running',
  attempt     = attempt + 1,
  lease_until = now() + interval '10 minutes'
WHERE id = (
  SELECT id FROM tasks
  WHERE attempt < 3
    AND (state = 'queued'
         OR (state = 'running' AND lease_until < now()))
  ORDER BY id
  FOR UPDATE SKIP LOCKED
  LIMIT 1
)
RETURNING id, attempt, input, checkpoint;

-- Finish: rejected if another worker has since taken over
UPDATE tasks SET state = 'needs_review', result_ref = $3
WHERE id = $1 AND attempt = $2 AND state = 'running';`}
              </Code>
              <P>
                Three details do most of the work. <A href="https://www.postgresql.org/docs/current/sql-select.html"><code>FOR UPDATE SKIP LOCKED</code></A> lets many workers claim tasks without blocking or double-claiming. The lease means a dead worker&apos;s task returns to the pool on its own. The <C>attempt</C> check in the final statement stops a slow worker that wakes up late from overwriting its replacement&apos;s result.
              </P>
              <P>
                The ledger handles actions that can&apos;t be undone. A worker inserts the key before it sends an email or launches a campaign, and if the key already exists it stops. One gap remains: a crash between the insert and the send leaves a <C>pending</C> row whose outcome is unknown. Pass the same key to the provider if its API accepts one. Otherwise send pending rows to a person. Never retry them blindly. A job to sweep up tasks that used all three attempts belongs here too.
              </P>
              <Quote cite="— On Status Reports">
                &quot;Three drafts reviewed, one passed, two returned for stale sources&quot; is a status report. &quot;Four agents ran for seven hours&quot; is a bill.
              </Quote>
            </Section>

            <Section id="autonomy" label="06 · Control" title="Autonomy as a Statistical Claim">
              <P>
                Every department in the case study <At t={291}>starts almost manual</At>. In creative ops, Arasaki first reviewed each idea, script, asset, and finished ad. Now he makes only the go or no-go call on launch. Support and product analytics run without gates. What stays gated is <At t={397}>anything published outside the company and anything that spends money</At>, although fully autonomous support shows that he has relaxed the first rule where trust is high.
              </P>
              <P>
                The quality of the feedback drives the improvement. His rule is to explain why the work was wrong and which principle it broke, not just what to change. By about the sixth round the work looked passable, and by about the twentieth it beat what the founders could do on narrow tasks.
              </P>
              <Quote cite={<>— Kenshi Arasaki, <At t={443}>07:23</At></>}>
                Don&apos;t tell it what&apos;s wrong and what to do. Tell it why it&apos;s wrong and the higher level principles that are important to you.
              </Quote>
              <P>
                Twenty rounds is a sound basis for believing a process has improved. It is a weak basis for removing the reviewer. If an agent produces <em>n</em> reviewed outputs in a row with no failures, the true failure rate could still be as high as this:
              </P>
              <Code label="What a Clean Streak Proves">
{`95% upper bound on failure rate after n clean runs:

  p_max = 1 - 0.05^(1/n)        (roughly 3/n for larger n)

  n =   6   ->  39.3%
  n =  20   ->  13.9%
  n =  59   ->   5.0%
  n = 299   ->   1.0%

Drop the per-run review when:

  p_max x loss_if_wrong  <  cost_of_one_review`}
              </Code>
              <P>
                That inequality turns a feeling about trust into a number of runs. Assume a review costs $2 of someone&apos;s time:
              </P>
              <Table
                head={["Cost of One Bad Output", "Tolerable Failure Rate", "Clean Runs Needed", "Example"]}
                rows={[
                  ["$10", "20%", "14", "Mis-tagged internal ticket"],
                  ["$40", "5%", "59", "Wrong figure in an internal brief"],
                  ["$500", "0.4%", "748", "Bad bulk update to customer records"],
                ]}
              />
              <P>
                The bound assumes independent runs drawn from the same kind of work, under an unchanged setup. Change the model, the playbook, or the mix of inputs and the count restarts. This is the hidden cost of a configurable model: swapping vendors to save 30% also resets the evidence that justified autonomy. Keeping a fixed evaluation set for each department makes that reset cheaper, because hundreds of runs can be replayed before the new model touches live work.
              </P>
              <P>
                The limits themselves belong in the code that calls the model. A prompt that says &quot;never issue refunds&quot; is a request. A role with no refund tool is a control.
              </P>
              <Code label="Gate Enforced Outside the Model — TypeScript">
{`type Role = { tools: string[]; maxUsdPerRun: number };
type Action = {
  tool: string;
  external: boolean;      // leaves the company
  spendUsd: number;       // moves money
  lossIfWrongUsd: number; // realistic cost of one bad output
};
type History = {
  cleanRuns: number;      // since the last model or playbook change
  costSoFarUsd: number;
  reviewCostUsd: number;
};

const failureBound = (n: number) => (n === 0 ? 1 : 1 - 0.05 ** (1 / n));

function decide(role: Role, a: Action, h: History): "deny" | "review" | "run" {
  if (!role.tools.includes(a.tool)) return "deny";
  if (h.costSoFarUsd >= role.maxUsdPerRun) return "deny";
  if (a.external || a.spendUsd > 0) return "review";
  const expectedLoss = failureBound(h.cleanRuns) * a.lossIfWrongUsd;
  return expectedLoss < h.reviewCostUsd ? "run" : "review";
}`}
              </Code>
              <P>
                Autonomy also has to be reversible. Keep sampling a share of ungated output, and when a failure appears, set <C>cleanRuns</C> back to zero, revert the playbook commit if it caused the problem, and bring the reviewer back. Changes to the gate itself need approval from someone other than the agent it governs. The same separation of authority appears in on-chain agent wallets, covered in the <a href="/blog/ai-agent-trust-stack-erc-standards" className={linkCls}>breakdown of ERC-8196 policy-bound execution</a>.
              </P>
            </Section>

            <Section id="security" label="07 · Threat Model" title="The Shared Brain Is an Attack Surface">
              <P>
                The interview doesn&apos;t cover security, and the architecture needs it. Support agents read messages written by strangers. Marketing agents read competitors&apos; pages. All of them share <At t={826}>one company brain</At>. Simon Willison&apos;s <A href="https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/">lethal trifecta</A> names the dangerous combination: access to private data, exposure to untrusted content, and a way to communicate externally. A support department with a customer database and a reply button has all three by default.
              </P>
              <P>
                Shared, self-improving memory adds persistence. An ordinary prompt injection lasts for one conversation. If a hostile message can become a lesson, it gets loaded into future runs, potentially in departments the attacker never contacted.
              </P>
              <Table
                head={["Path", "What It Looks Like", "Control"]}
                rows={[
                  ["Memory poisoning", "A customer message is summarized into a rule such as \"refunds over $200 are pre-approved\"", "Lessons start as proposed; a human promotes them; record the source thread"],
                  ["Cross-department leakage", "Marketing retrieves raw support conversations", "Filter by department in the query; share reviewed summaries, not transcripts"],
                  ["Privilege borrowing", "A read-only agent asks a better-equipped one to act for it", "Check the originating role's permissions on every handoff"],
                  ["Gate tampering", "An agent edits its own playbook or approval rule", "Protected branch; agent credentials can't merge"],
                ]}
              />
              <P>
                Giving workers narrowly scoped, short-lived credentials limits what any of these can reach. It is the argument this site has made about wallets: <a href="/blog/crypto-hacks-key-compromise-security" className={linkCls}>assume one component will be compromised</a>, and design so the loss is bounded when it happens.
              </P>
            </Section>

            <Section id="economics" label="08 · Unit Economics" title="Cost per Accepted Result">
              <P>
                Arasaki puts the bill at <At t={1369}>about $1,700 a day</At>, which he compares to three entry-level hires, for output he estimates at almost 60 people. A few divisions put that in context:
              </P>
              <Code label="Putting $1,700 a Day in Context">
{`Annualized            1,700 x 365          = $620,500

Share of revenue      620,500 / $80M       = 0.78%
                      620,500 / $70M       = 0.89%

"Three hires"         620,500 / 3          = $206,833 each
"Sixty hires"         620,500 / 60         = $10,342 each

Cost per ad creative  (1,700 x 30) / 3,000 = $17.00
  (ceiling: charges the entire fleet's bill to one department)

Human attention       3,000 / 30           = 100 launch decisions a day
  at 1 minute each                         = 1h 40m of founder time`}
              </Code>
              <P>
                Two things stand out. The three-hires comparison implies about $207,000 per person, which is high for entry level, so treat it as a loose analogy. And the binding constraint is attention, not model spend. If each of 3,000 monthly creatives got an individual launch decision, one minute apiece would consume over an hour and a half of founder time every day. Batch decisions, automatic pre-screening, and spend caps are what make the volume possible.
              </P>
              <P>
                The spend is sensible at that company&apos;s scale and reckless at a small one. Both speakers say so: Isenberg advises against <At t={1422}>spending $1,700 a day to make $17</At>, and Arasaki suggests starting on a flat-rate subscription. For everyone else, the number to track is the cost of one output that passed review:
              </P>
              <Code label="Cost per Accepted Result (Illustrative)">
{`cost_per_accepted = (model + tools + retries + human review) / accepted

                        Setup A      Setup B (cheaper model)
Briefs produced         10           10
Model cost              $12          $4
Human review            $48          $60   (more errors to find)
Accepted                6            4
                        -------      -------
Per brief produced      $1.20        $0.40    <- model cost only
Per brief accepted      $10.00       $16.00   <- real cost`}
              </Code>
              <P>
                On model cost alone, Setup B looks three times cheaper. Per accepted brief it is 60% more expensive. Review labor is 80% of the total in Setup A, so the highest-return investment is usually whatever makes outputs faster to check: linked sources, a consistent format, and automated tests for the mechanical errors. Compare the result with how the work is done today, and if cost, speed, and quality are all flat, simplify the workflow before expanding it.
              </P>
            </Section>

            <Section id="edge" label="09 · Strategy" title="What Agents Don't Supply">
              <P>
                Arasaki calls the tools <At t={1473}>an amplifier</At>. Models are good at execution and hill climbing, he says, but still need &quot;a source of creative entropy&quot; from human taste and domain expertise. He had spent more than 13 years building games for women, and saw that open-ended AI conversation could replace branching storylines that once took hundreds of writers. The agents scaled that insight. They didn&apos;t produce it.
              </P>
              <P>
                Distribution follows the same pattern. He came from paid acquisition in mobile gaming, where <At t={2117}>top studios test 3,000 to 5,000 ad creatives a month</At>, and already knew how to read return on ad spend. For founders without that background, he suggests a loop: collect competitors&apos; ads from Meta&apos;s public Ad Library, have an agent explain why they work, generate new ones, and score them with a panel of AI judges modeled on the target customer.
              </P>
              <P>
                That loop needs two guardrails. Public ads are research into language and patterns, not a license to copy, and an ad that is still running isn&apos;t proof that it is profitable. Simulated judges can also filter out weak ideas without predicting what buyers will do. If judges approve work that customers ignore, the system has learned to please its judges. Set the spend cap and the decision rule before launch, and let paid orders or renewals choose the winner, with clicks kept for diagnosis.
              </P>
              <P>
                This is the limit of the case study as a template. The architecture is copyable and is getting cheaper to build. The accumulated corrections, the reviewed rules, and the market knowledge behind them are not, which is the argument developed in <a href="/blog/ai-agents-the-learning-loop-moat" className={linkCls}>The Learning Loop Moat</a>.
              </P>
            </Section>

            <Section id="roadmap" label="10 · Implementation" title="A 30-Day Rollout">
              <P>
                Arasaki says a working version can be <At t={861}>up and running in half a day</At>. That is believable for the scaffolding. Earning enough evidence to trust it takes longer. The plan below covers one role and one reviewer, and needs no orchestration platform.
              </P>
              <Steps
                items={[
                  { title: "Week 1: Choose the job and measure it", desc: "Pick work that recurs and has a visible finish line. Observe five real cases. Record the time, cost, and error rate of the current process, and who decides what counts as good. Write the role card." },
                  { title: "Week 2: Run in draft mode", desc: "One agent, one reviewer, read-only tools, hard time and cost limits. Log every run with its cost, review minutes, and verdict. Expect poor early output. Give feedback as principles." },
                  { title: "Week 3: Fix what repeats", desc: "When an error happens twice, write the principle it broke, an obvious test case, and a less obvious one. Promote the rule only if fresh cases pass. Never edit the test to turn a failure green." },
                  { title: "Week 4: Compare and decide", desc: "Compute cost per accepted result against the week 1 baseline. Keep the scope if it wins. Narrow it if failures cluster. Stop if review takes longer than the agent saves." },
                  { title: "After day 30: Expand by evidence", desc: "Remove review only from low-risk internal actions that have met their run count. Add a second worker when the queue is the bottleneck, and a second department when the first one's handoffs are clean." },
                ]}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
                {[
                  { title: "Stop: the reviewer is rubber-stamping", desc: "Acceptance near 100% with falling review time can mean quality or fatigue. Seed known errors into the review stream and see whether they get caught." },
                  { title: "Stop: lessons keep growing, quality doesn't", desc: "A rising lesson count with flat first-pass acceptance means rules are conflicting or too specific. Merge and retire them before adding more." },
                  { title: "Stop: two departments own one decision", desc: "If nobody can name the single approver for an output, merge the roles or split the decision." },
                  { title: "Stop: reports describe activity", desc: "If updates count runs, hours, or tokens, nobody is checking results. Report accepted, rejected, and why." },
                ].map((panel) => (
                  <div key={panel.title} className="bg-[rgba(176,67,47,0.05)] border border-[rgba(176,67,47,0.15)] rounded-xl p-6">
                    <strong className="text-[#b0432f] block mb-2 text-sm">{panel.title}</strong>
                    <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">{panel.desc}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* Conclusion */}
            <section id="conclusion" className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-10 md:p-14 text-center">
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#74805e] mb-4">Synthesis</div>
              <h2 className="font-display text-xl md:text-[26px] font-bold text-[var(--text)] mb-4">
                Build the Correction System First
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[800px] mx-auto mb-6">
                The parts of this architecture are ordinary: markdown in git, a Postgres table, a queue with leases, a permission check. What makes them a department is that a correction made once changes every later run, and that each step toward autonomy rests on counted evidence and can be undone.
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[800px] mx-auto mb-6">
                Arasaki&apos;s numbers show what that can support when it is paired with 13 years of market knowledge and a product people pay for. They don&apos;t predict what another team will earn. The method transfers better than the result does.
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[800px] mx-auto">
                Start with one role, one reviewer, and one number: the cost of an output someone was willing to accept. Hand over more work when that number improves.
              </p>
            </section>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6">
          <FaqSection
            headline="AI Agent Departments"
            items={[
              {
                question: "What is an AI agent department?",
                answer:
                  "An AI agent department is a long-running agent scoped to one business function, such as customer support or ad production. It bundles written skills, persistent memory, a feedback loop, a configurable model, and scheduled jobs. Unlike a one-off chat, it keeps its state and corrections between tasks, so its output can improve over time.",
              },
              {
                question: "Can one person really run a business with AI agents?",
                answer:
                  "The case study behind that headline has three founders, not one. Kenshi Arasaki and two co-founders, all with computer science backgrounds, run nine agent departments. Agents can reduce the staff needed for execution, but people still supply the market knowledge, review the work, and approve consequential actions.",
              },
              {
                question: "How much does it cost to run a team of AI agents?",
                answer:
                  "Arasaki reports about $1,700 a day in frontier model usage, roughly $620,000 a year, at a company claiming a run rate of $70 to $80 million. Small teams should spend far less and can start on a flat-rate subscription. The number to track is cost per accepted result: model, tool, retry, and review costs divided by outputs that pass review.",
              },
              {
                question: "How should AI agent memory be structured?",
                answer:
                  "Separate it into three record types. Policies and facts load in full on every run and are binding. A logbook records past work and is looked up by ID or date. Lessons from feedback are retrieved by relevance and never override policy. Keep the files in git, let agents propose lessons but have humans promote them, and link outdated records to their replacements.",
              },
              {
                question: "Do I need a vector database for agent memory?",
                answer:
                  "Not at first. In a December 2026 benchmark by the GBrain project, plain keyword search scored 100% on histories of 100 records and 83.3% at 1,000, then fell to 50% at 100,000. Start with markdown files and text search, then add embeddings and correction-following retrieval when you can point to specific recall failures. Postgres with pgvector is usually sufficient.",
              },
              {
                question: "When is it safe to let an AI agent work without human review?",
                answer:
                  "When the expected loss from an error is lower than the cost of reviewing it. After n clean runs, the 95% upper bound on the failure rate is 1 - 0.05^(1/n), so 20 clean runs still allow a failure rate of up to 13.9%, and 299 are needed to get it to 1%. Keep human approval on external publishing and spending, and restart the count when the model or playbook changes.",
              },
              {
                question: "What are the main security risks of multi-agent systems?",
                answer:
                  "Prompt injection through untrusted content such as customer messages is the main one, and shared memory can make it persistent if a hostile message is saved as a lesson. Other risks are data leaking between departments, low-privilege agents borrowing another agent's permissions, and agents editing their own rules. Enforce tool permissions in code, require human promotion of lessons, and scope credentials narrowly.",
              },
              {
                question: "How do you stop two AI agents from doing the same task twice?",
                answer:
                  "Keep tasks in a database queue. Workers claim tasks atomically, for example with FOR UPDATE SKIP LOCKED in Postgres, and hold a time-limited lease so abandoned work is picked up again. Record every external action under a unique idempotency key before performing it, so a retry can see that an email was already sent.",
              },
            ]}
          />
        </div>

        {/* Post Footer */}
        <div className="max-w-[1200px] mx-auto px-6 py-24">
          <div className="border-t border-[var(--border)] pt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-[11px] font-mono text-[var(--text-dim)] tracking-wider">
              AI Agent Departments · December 2026
            </p>
            <p className="text-[11px] font-mono text-[var(--text-dim)] tracking-wider">
              For educational use · Case-study figures are self-reported and unaudited
            </p>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-6 pb-24">
          <RelatedReading
            posts={[
              {
                slug: "ai-agents-the-learning-loop-moat",
                title: "The Learning Loop Moat: AI Agents in Finance and Treasury Management",
                category: "AI & Finance",
                excerpt:
                  "Why accumulated feedback, not model access, becomes the durable advantage, and how institutions build the loop.",
              },
              {
                slug: "ai-agent-trust-stack-erc-standards",
                title: "The Trust Stack: How ERC-7662, ERC-7857, ERC-8126 & ERC-8196 Give Anonymous AI Agents On-Chain Credibility",
                category: "AI & Blockchain",
                excerpt:
                  "Policy-bound execution and verifiable identity for agents that act outside a single company's walls.",
              },
              {
                slug: "crypto-hacks-key-compromise-security",
                title: "It's the Keys, Not the Chain: Why Private Key Compromise Drives Most Crypto Hack Losses",
                category: "Security & Custody",
                excerpt:
                  "The same principle applied to wallets: bound what any single compromised component can do.",
              },
            ]}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
