import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Search, Target, TrendingUp } from "lucide-react";
import GoogleAdsIcon from "@/components/GoogleAdsIcon";

export const metadata = {
  title: "Google Ads Packages | Ajibola Gbenga Joseph",
  description: "Explore Google Ads campaign options for search visibility, lead generation, and multi-channel growth.",
};

const packages = [
  {
    label: "Starter Package",
    name: "Flight Starter",
    price: "$199",
    icon: Search,
    accent: "border-blue-300",
    summary: "For businesses ready to reach people actively searching for their services.",
    includes: [
      "Google Ads account setup",
      "1 Search Ads campaign",
      "Keyword research (up to 20 keywords)",
      "Ad copywriting (up to 3 ads)",
      "Location and audience targeting",
      "Basic conversion tracking setup",
      "Negative keyword setup",
      "Monthly performance report",
      "Monthly campaign optimization",
    ],
    budget: "$300-$750/month",
  },
  {
    label: "Most Popular",
    name: "Business Flight",
    price: "$399",
    icon: Target,
    accent: "border-green-500",
    summary: "For growing businesses ready to attract more customers and generate consistent enquiries.",
    includes: [
      "Everything in Flight Starter",
      "Up to 3 Search Ads campaigns",
      "Keyword research (up to 50 keywords)",
      "Up to 6 professionally written ads",
      "Advanced audience and location targeting",
      "Conversion tracking configuration",
      "Remarketing campaign setup (where eligible)",
      "Competitor keyword research",
      "Weekly campaign monitoring",
      "Search term and negative keyword optimization",
      "Monthly performance report",
    ],
    featured: true,
    budget: "$750-$2,000/month",
  },
  {
    label: "Premium Package",
    name: "Business Flight Pro",
    price: "$699",
    icon: TrendingUp,
    accent: "border-amber-400",
    summary: "For established businesses looking to expand their reach and scale their advertising campaigns.",
    includes: [
      "Everything in Business Flight",
      "Up to 5 advertising campaigns",
      "Search, Display and YouTube campaign management",
      "Advanced keyword and competitor research",
      "Up to 12 ad variations",
      "Advanced conversion tracking",
      "Remarketing strategy and management",
      "Campaign budget optimization",
      "Weekly performance analysis",
      "Landing page improvement recommendations",
      "Priority support",
      "Detailed monthly reporting and recommendations",
    ],
    budget: "$2,000-$5,000+/month",
  },
];

const considerations = [
  "All packages cover Google Ads management fees only. Advertising budgets are separate and paid directly to Google.",
  "Campaign results depend on your industry, competition, budget, website experience, and other factors.",
  "No specific number of leads, sales, or ranking positions is guaranteed.",
  "Website redesign, landing page development, and major website changes are quoted separately.",
  "Custom packages are available for businesses with specific advertising requirements.",
];

export default function GoogleAdsPackagesPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(66,133,244,0.22),transparent_55%)]" />
        <div className="container-custom relative z-10">
          <Link href="/services/google-ads" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Google Ads Management
          </Link>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-blue-600">
              <GoogleAdsIcon className="h-9 w-9" />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-300">Google Ads Management</p>
          </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Google Ads packages for your next stage of growth.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Choose the level of Google Ads support that fits your goals. Every recommendation is tailored to your business, audience, and campaign requirements.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-700">Our Google Ads Packages</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">Choose a package that matches your goals.</h2>
            <p className="mt-4 leading-7 text-slate-600">Choose a management package that fits your goals. Your Google Ads advertising budget is separate and paid directly to Google.</p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {packages.map(({ label, name, price, icon: Icon, accent, summary, includes, featured, budget }) => (
              <article key={name} className={`relative flex flex-col rounded-xl border-t-4 ${accent} border-x border-b border-slate-200 bg-white p-6 shadow-sm ${featured ? "lg:-translate-y-2 lg:shadow-xl" : ""}`}>
                <span className={`mb-4 self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${featured ? "bg-green-700 text-white" : "bg-slate-100 text-slate-600"}`}>{label}</span>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">{name}</h3>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-800">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-5 min-h-14 leading-6 text-slate-600">{summary}</p>
                <p className="mt-7 border-y border-slate-100 py-4 text-3xl font-bold text-slate-900">{price}<span className="ml-2 text-sm font-medium text-slate-500">/ month</span></p>
                <ul className="mt-5 flex-1 space-y-3">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950">
                  <span className="font-bold">Suggested ad budget:</span> {budget}, paid separately to Google.
                </p>
                <Link href="/contact" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-center font-semibold transition ${featured ? "bg-green-700 text-white hover:bg-green-800" : "bg-slate-900 text-white hover:bg-slate-700"}`}>
                  Choose this package <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">Advertising budgets are paid directly to Google and are not included in the monthly management fee.</p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-700">Before you get started</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">A Few Things to Know</h2>
          </div>
          <ul className="space-y-4">
            {considerations.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-green-700 py-14 text-white">
        <div className="container-custom flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Not sure which package is right for your business?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white/90">Get in touch, and let's discuss your goals and find the right advertising solution for you.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100">
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}