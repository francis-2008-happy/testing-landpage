import React from "react";
import budgetSheet1 from "./assets/budget-sheets-1.png";
import budgetSheet2 from "./assets/budget-sheets-2.png";
import budgetSheet3 from "./assets/budget-sheets-3.png";


const faqs = [
  {
    question: "Is CoupleFlow free?",
    answer:
      "We’re starting with a free early-access beta for the first couples who join. Later, we’ll introduce simple, transparent pricing with no hidden fees.",
  },
  {
    question: "Do both partners need to connect their banks?",
    answer:
      "No, but it works best when both do. Each account can be marked as Shared, Mine, or Yours so you can see the full picture together.",
  },
  {
    question: "Do I have to use Google Sheets?",
    answer:
      "For the first version, yes. We use Google Sheets as the shared budgeting backend so your data stays in your own Google account.",
  },
  {
    question: "Can you move or touch our money?",
    answer:
      "No. We only request read-only access to balances and transactions through a regulated banking partner. We can’t move, send, or withdraw funds.",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-pink-500/30">
      {/* Page wrapper */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Navbar */}
        <header className="flex items-center justify-between py-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-rose-500 to-orange-400 text-xl font-bold shadow-lg shadow-pink-500/20">
              CF
            </span>
            <span className="text-lg font-semibold tracking-tight">
              CoupleFlow
            </span>
          </div>

          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#how-it-works" className="hover:text-slate-50 transition-colors">
              How it works
            </a>
            <a href="#features" className="hover:text-slate-50 transition-colors">
              Features
            </a>
            <a href="#templates" className="hover:text-slate-50 transition-colors">
              Templates
            </a>
            <a href="#faq" className="hover:text-slate-50 transition-colors">
              FAQ
            </a>
          </nav>

          <a
            href="#waitlist"
            className="rounded-full bg-slate-50 px-4 py-2 text-sm font-medium text-slate-950 shadow-sm hover:bg-slate-200 transition-colors"
          >
            Join waitlist
          </a>
        </header>

        {/* Hero */}
        <main className="pb-24 pt-10">
          <section className="grid gap-12 md:grid-cols-2 md:items-center">
            {/* Hero text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/40 bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-200 backdrop-blur-sm">
                Coming soon on iOS & Android
              </div>

              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Build a money plan together,&nbsp;
                <span className="text-transparent bg-gradient-to-r from-pink-400 via-rose-400 to-orange-300 bg-clip-text">
                  not alone.
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-300/90 sm:text-xl leading-relaxed">
                CoupleFlow is a budgeting app for couples that pulls your bank
                transactions into a shared sheet every day, so you see the same
                numbers, talk about money calmly, and hit your goals as a team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#waitlist"
                  className="rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-pink-500/20 transition hover:brightness-110 hover:shadow-pink-500/30 hover:-translate-y-0.5"
                >
                  Get early access
                </a>
                <button
                  type="button"
                  className="group flex items-center gap-2 text-sm text-slate-300 hover:text-slate-50 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-xs transition-colors group-hover:border-slate-500 group-hover:bg-slate-800">
                    ▶
                  </span>
                  <span>View product preview (soon)</span>
                </button>
              </div>

              <p className="mt-6 text-xs text-slate-400">
                Designed for couples who share money, goals, and life. Perfect
                for newlyweds, long-term partners, and families.
              </p>
            </div>

            {/* Hero card / mock UI */}
            <div className="relative isolate">
              <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-b from-pink-500/20 to-transparent blur-3xl opacity-50" />
              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-400">This month</p>
                    <p className="text-2xl font-bold text-slate-50">
                      ₦842,300 <span className="text-sm font-normal text-slate-400">spent</span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-800/50 ring-1 ring-white/5 px-3 py-2 text-right text-xs">
                    <p className="text-slate-400">Budget used</p>
                    <p className="font-semibold text-emerald-400">68%</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
                  <DashboardCard
                    label="Household"
                    amount="₦320,000"
                    status="On track"
                    statusColor="text-emerald-400"
                  />
                  <DashboardCard
                    label="Date nights"
                    amount="₦62,500"
                    status="80% of budget"
                    statusColor="text-amber-400"
                  />
                  <DashboardCard
                    label="Kids / Family"
                    amount="₦154,800"
                    status="+22% vs last month"
                    statusColor="text-rose-400"
                  />
                </div>

                <div className="mt-5 rounded-2xl bg-slate-950/50 p-4 ring-1 ring-white/5">
                  <div className="flex items-center justify-between text-xs">
                    <p className="font-medium text-slate-200">
                      Vacation Savings
                    </p>
                    <p className="text-slate-400">
                      ₦420,000 / ₦700,000
                    </p>
                  </div>
                  <div className="mt-3 h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-pink-500 to-orange-400" />
                  </div>
                  <p className="mt-3 text-[0.7rem] text-slate-400">
                    At this pace, you’ll hit your goal in 3 months.
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-slate-800/50 p-3 text-xs ring-1 ring-white/5">
                  <div className="flex -space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-xs font-bold ring-2 ring-slate-900">
                      A
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-bold ring-2 ring-slate-900">
                      B
                    </div>
                  </div>
                  <p className="text-slate-300">
                    <span className="font-semibold text-slate-100">You & your partner</span>{" "}
                    see the same numbers every day.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Problem section */}
          <section className="mt-32 border-t border-slate-800 pt-20">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
              Money is one of the biggest sources of stress in relationships.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
              Most tools are built for one person, not two people trying to plan
              a life together. One partner tracks everything, the other hopes
              it’s fine. Bank apps don’t show the full household picture, and
              spreadsheets become a chore to maintain.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <ProblemCard
                title="Fragmented accounts"
                desc="Salary here, cards there, savings somewhere else. It’s hard to know what “we” really have at any moment."
              />
              <ProblemCard
                title="Spreadsheets vs Life"
                desc="Manually importing CSVs and fixing columns becomes a monthly fight instead of a simple routine."
              />
              <ProblemCard
                title="Awkward money talks"
                desc="Without a shared view, every conversation about money starts with confusion or blame instead of clarity."
              />
            </div>
          </section>

          {/* How it works */}
          <section
            id="how-it-works"
            className="mt-32 border-t border-slate-800 pt-20"
          >
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                How CoupleFlow works
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-slate-400">
                We combine the power of a shared spreadsheet with a simple app
                built for couples. One daily pipeline brings everything together.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3 relative">
              {/* Connector line for desktop */}
              <div className="absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-pink-500/20 via-orange-400/20 to-amber-300/20 hidden md:block" />

              <StepCard
                number="1"
                gradient="from-pink-500 to-rose-500"
                title="Connect accounts"
                desc="Each partner connects their banks and cards through a secure, read-only banking partner."
              />

              <StepCard
                number="2"
                gradient="from-pink-500 to-orange-400"
                title="Get shared sheet"
                desc="We create a shared Google Sheet for both of you. It becomes the source of truth for your budget."
                image={budgetSheet1}
              />

              <StepCard
                number="3"
                gradient="from-orange-400 to-amber-300"
                title="See updates daily"
                desc="New transactions flow into your shared sheet, and your CoupleFlow app reflects the latest picture automatically."
              />
            </div>
          </section>

          {/* Features */}
          <section
            id="features"
            className="mt-32 border-t border-slate-800 pt-20"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Built for two, not just you.
                </h2>
                <p className="mt-4 text-lg text-slate-400">
                  CoupleFlow is designed around couples who share goals, accounts,
                  and responsibilities.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                title="Shared Dashboard"
                text="See all joint and individual accounts in one view, tagged as Ours, Mine, or Yours."
              />
              <FeatureCard
                title="Daily Sync"
                text="Your shared sheet updates once a day with new transactions. No more manual CSVs."
                image={budgetSheet3}
              />
              <FeatureCard
                title="Couple Categories"
                text="Track date nights, rent, kids, trips. Set goals you both agree on."
              />
              <FeatureCard
                title="Plain Summaries"
                text="Weekly summaries in plain language highlight what changed and what needs a chat."
              />
              <FeatureCard
                title="Template Market"
                text="Plug-and-play templates for newlyweds, parents, and more (Coming soon)."
              />
              <FeatureCard
                title="Mobile First"
                text="Experience crafted for iOS and Android so you can check in anytime."
              />
            </div>
          </section>

          {/* Security */}
          <section className="mt-32 rounded-3xl bg-slate-900/40 border border-slate-800 p-8 sm:p-12">
            <div className="grid gap-12 lg:grid-cols-[1.2fr,1fr] lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Your money. Your data. Your rules.
                </h2>
                <p className="mt-4 text-slate-400 leading-relaxed">
                  Money is personal and trust is everything. CoupleFlow is built
                  with a simple rule: you own the data and we only see what we
                  need to help you budget.
                </p>

                <ul className="mt-8 space-y-6">
                  <SecurityPoint
                    title="Read-only bank access"
                    desc="We connect through a regulated banking partner with read-only access. We can’t move, send, or withdraw your money—ever."
                  />
                  <SecurityPoint
                    title="You own the spreadsheet"
                    desc="Your shared budget lives in your own Google account. Remove access or export everything anytime."
                  />
                  <SecurityPoint
                    title="Encryption by default"
                    desc="All communication with our servers uses modern encryption standards, and sensitive tokens are stored securely."
                  />
                </ul>
              </div>

              <div className="relative rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/20 p-6 shadow-2xl">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Secure Architecture
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3 text-sm text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    Read-only Bank Aggregator
                  </div>
                  <div className="flex justify-center text-slate-600 text-xs">⬇</div>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3 text-sm text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    Encrypted Daily Sync
                  </div>
                  <div className="flex justify-center text-slate-600 text-xs">⬇</div>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3 text-sm text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    Your Private Google Sheet
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Templates / Marketplace */}
          <section
            id="templates"
            className="mt-32 border-t border-slate-800 pt-20"
          >
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-center md:text-left">
              Templates for every phase of life.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-400 text-center md:text-left">
              Start with a template that matches your reality—then tweak it
              freely.
            </p>

            <div className="mt-8 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 p-1">
              <img src={budgetSheet2} alt="Budget templates preview" className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <TemplateCard
                label="For newlyweds"
                title="Newlywed Starter"
                description="Set up your first shared budget in under 30 minutes with guided categories."
              />
              <TemplateCard
                label="Two incomes"
                title="DINK Planner"
                description="Coordinate salary, bills, and shared goals while keeping personal spending space."
              />
              <TemplateCard
                label="Families"
                title="Growing Family"
                description="Balance fees, food, childcare, and future savings with a clear monthly plan."
              />
              <TemplateCard
                label="Big goals"
                title="Big Goal Tracker"
                description="Plan for weddings, trips, or house deposits with realistic timeframes."
              />
            </div>
          </section>

          {/* CTA / Waitlist */}
          <section
            id="waitlist"
            className="mt-32 relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 px-6 py-24 sm:px-24 xl:py-32"
          >
            <div className="absolute -top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-pink-500/10 blur-[100px]" />

            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Be one of the first couples to try CoupleFlow.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
                We’re building the first version with a small group of couples.
                Join the waitlist and help shape how couples manage money together.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-10 mx-auto max-w-lg"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1 text-left">
                    <label htmlFor="email1" className="text-xs font-medium text-slate-300 ml-1">Your email</label>
                    <input
                      id="email1"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 outline-none ring-1 ring-transparent focus:border-pink-500/50 focus:ring-pink-500/50 transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label htmlFor="email2" className="text-xs font-medium text-slate-300 ml-1">Partner’s email (opt)</label>
                    <input
                      id="email2"
                      type="email"
                      placeholder="partner@example.com"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 outline-none ring-1 ring-transparent focus:border-pink-500/50 focus:ring-pink-500/50 transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left mt-4">
                  <label htmlFor="stage" className="text-xs font-medium text-slate-300 ml-1">Relationship stage</label>
                  <div className="relative">
                    <select
                      id="stage"
                      className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 outline-none ring-1 ring-transparent focus:border-pink-500/50 focus:ring-pink-500/50 transition-all"
                      defaultValue=""
                    >
                      <option value="" disabled>Select an option...</option>
                      <option value="newlyweds">Newly married / Engaged</option>
                      <option value="long-term">Long-term partners</option>
                      <option value="with-kids">Couple with kids</option>
                      <option value="merging">Just merging finances</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">▼</div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-8 w-full rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-xl shadow-pink-500/20 transition hover:brightness-110 hover:shadow-pink-500/30"
                >
                  Join the Waitlist
                </button>

                <p className="mt-4 text-xs text-slate-500">
                  We’ll only email you about early access. No spam.
                </p>
              </form>
            </div>
          </section>

          {/* FAQ */}
          <section
            id="faq"
            className="mt-32 max-w-2xl mx-auto border-t border-slate-800 pt-20 pb-20"
          >
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl text-center">
              Common Questions
            </h2>

            <div className="mt-12 space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-colors hover:bg-slate-900/60"
                >
                  <p className="font-semibold text-slate-100">
                    {faq.question}
                  </p>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 py-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row text-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-200">CF</span>
              <p className="text-slate-500">© {new Date().getFullYear()} CoupleFlow</p>
            </div>
            <div className="flex gap-6 text-slate-500">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
              <a href="#" className="hover:text-slate-300">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// --- Subcomponents ---

function DashboardCard({ label, amount, status, statusColor }) {
  return (
    <div className="rounded-2xl bg-slate-800/80 p-3 backdrop-blur-sm">
      <p className="text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-50">
        {amount}
      </p>
      <p className={`mt-1 text-[0.65rem] ${statusColor}`}>
        {status}
      </p>
    </div>
  );
}

function ProblemCard({ title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-slate-700">
      <p className="text-base font-semibold text-slate-100">
        {title}
      </p>
      <p className="mt-3 text-sm text-slate-400 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function StepCard({ number, gradient, title, desc, image }) {
  return (
    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 z-10 backdrop-blur-sm overflow-hidden">
      <div className={`absolute -top-4 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-sm font-bold text-slate-950 shadow-lg ring-4 ring-slate-950`}>
        {number}
      </div>
      <p className="mt-4 text-base font-semibold text-slate-100">
        {title}
      </p>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed mb-4">
        {desc}
      </p>
      {image && (
        <div className="mt-4 rounded-xl overflow-hidden border border-slate-700/50">
          <img src={image} alt={title} className="w-full h-auto" />
        </div>
      )}
    </div>
  );
}

function FeatureCard({ title, text, image }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:bg-slate-900/60 transition-colors overflow-hidden">
      <p className="text-base font-semibold text-slate-100">{title}</p>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed">{text}</p>
      {image && (
        <div className="mt-4 rounded-xl overflow-hidden border border-slate-700/50">
          <img src={image} alt={title} className="w-full h-auto opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>
      )}
    </div>
  );
}

function SecurityPoint({ title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex-none">
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
      <div>
        <p className="font-medium text-slate-200">
          {title}
        </p>
        <p className="mt-1 text-sm text-slate-400 leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  )
}

function TemplateCard({ label, title, description }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-slate-700 hover:bg-slate-900/60">
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-pink-400/80">
        {label}
      </p>
      <p className="mt-3 text-base font-semibold text-slate-100">{title}</p>
      <p className="mt-2 text-sm text-slate-400 flex-1 leading-relaxed">{description}</p>
      <div className="mt-4 flex items-center justify-between text-[0.7rem] text-slate-500">
        <span>Shared Sheet</span>
        <span className="rounded-full bg-slate-800 px-2 py-1 text-[0.65rem] text-slate-300 group-hover:bg-slate-700">
          Preview
        </span>
      </div>
    </div>
  );
}

export default App;
