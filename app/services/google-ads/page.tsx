import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MapPin,
  MonitorPlay,
  Repeat2,
  Search,
  ShoppingCart,
  Target,
  Youtube,
} from "lucide-react";
import GoogleAdsIcon from "@/components/GoogleAdsIcon";

export const metadata = {
  title: "Google Ads Management | Ajibola Gbenga Joseph",
  description: "Reach the right customers with strategic Google Ads management, campaign optimization, and performance reporting.",
};

const campaignTypes = [
  {
    number: "01",
    icon: Search,
    title: "Google Search Ads",
    description: "Put your business in front of people searching for the products and services you provide. Capture attention when potential customers are actively looking for solutions.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    number: "02",
    icon: MonitorPlay,
    title: "Google Display Ads",
    description: "Increase brand awareness with visual advertisements across eligible websites and apps within Google's Display Network.",
    color: "text-green-700 bg-green-50",
  },
  {
    number: "03",
    icon: ShoppingCart,
    title: "Google Shopping Ads",
    description: "Promote products with images, prices, and details to help shoppers discover your online store.",
    color: "text-amber-700 bg-amber-50",
  },
  {
    number: "04",
    icon: Youtube,
    title: "YouTube Ads",
    description: "Reach potential customers through video advertising on YouTube and connect with audiences through engaging visual content.",
    color: "text-red-600 bg-red-50",
  },
  {
    number: "05",
    icon: Repeat2,
    title: "Remarketing Campaigns",
    description: "Reconnect with eligible people who have previously visited your website or interacted with your business.",
    color: "text-cyan-700 bg-cyan-50",
  },
  {
    number: "06",
    icon: MapPin,
    title: "Local Search Advertising",
    description: "Help local businesses reach potential customers searching for nearby products and services.",
    color: "text-emerald-700 bg-emerald-50",
  },
];

const benefits = [
  "Reach potential customers actively searching for your services.",
  "Increase relevant traffic to your website.",
  "Generate more enquiries, calls, and bookings.",
  "Promote your products and special offers.",
  "Reach customers in your preferred locations.",
  "Measure and improve your advertising performance.",
];

const approach = [
  ["Strategic Planning", "Understand your business and identify suitable advertising opportunities."],
  ["Audience Targeting", "Reach relevant audiences based on search intent and campaign objectives."],
  ["Keyword Research", "Identify relevant search terms that can attract potential customers."],
  ["Compelling Ad Copy", "Create advertisements that communicate your value and encourage action."],
  ["Conversion Tracking", "Measure important actions such as calls, enquiries, and purchases."],
  ["Continuous Optimization", "Review campaign performance and make data-driven improvements."],
  ["Performance Reporting", "Keep you informed about your advertising performance."],
];

const industries = [
  "Real estate agencies",
  "Law firms",
  "Dental clinics",
  "Hotels and hospitality",
  "E-commerce stores",
  "Construction companies",
  "Cleaning services",
  "Beauty and wellness businesses",
  "Professional service providers",
  "Local shops and retail businesses",
];

export default function GoogleAdsPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(66,133,244,0.2),transparent_38%),radial-gradient(ellipse_at_60%_90%,rgba(52,168,83,0.13),transparent_38%)]" />
        <div className="container-custom relative z-10 grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Link href="/services" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
              <ArrowLeft className="h-4 w-4" />
              All services
            </Link>
            <div className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">
              <GoogleAdsIcon className="h-8 w-8" />
              Google Ads Management
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              Get Your Business in Front of the Right Customers.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Your potential customers are already searching Google for products and services like yours. Make sure they find your business before they find your competitors.
            </p>
            <p className="mt-5 max-w-2xl leading-7 text-slate-300">
              I help businesses create, manage and optimize Google Ads campaigns designed to attract targeted traffic, generate quality enquiries and increase sales opportunities.
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Whether you're looking to get more phone calls, website visits, bookings or product sales, the right advertising strategy can help you reach people actively searching for what you offer.
            </p>
            <p className="mt-6 text-lg font-semibold text-white">
              Let's turn searches into opportunities and opportunities into customers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services/google-ads/packages" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Explore Our Packages <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-3xl bg-blue-500/10 blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">Campaign planning</p>
                  <h2 className="mt-1 text-xl font-semibold">Built around your goals</h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                  <GoogleAdsIcon className="h-7 w-7" />
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  ["Calls", "Connect with customers"],
                  ["Enquiries", "Capture intent"],
                  ["Bookings", "Drive appointments"],
                  ["Sales", "Promote products"],
                ].map(([label, detail], index) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className={`mb-4 h-1 w-10 rounded-full ${["bg-blue-400", "bg-green-400", "bg-amber-300", "bg-red-400"][index]}`} />
                    <p className="text-lg font-semibold">{label}</p>
                    <p className="mt-1 text-sm leading-5 text-slate-400">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-blue-500/10 px-4 py-3 text-sm text-blue-100">
                <Target className="h-5 w-5 shrink-0 text-blue-300" />
                <span>Campaign objectives selected to fit your business.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-700">More than visibility</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              Your Business Deserves More Than Just Online Visibility.
            </h2>
            <p className="mt-6 leading-7 text-slate-600">
              Having a website is a great start, but having potential customers discover it is what creates opportunities for growth.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Without a proper advertising strategy, your business could be missing out on people who are already looking for your products or services.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Google Ads allows your business to appear across Google's advertising network and reach relevant audiences based on their searches, interests and location.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h3 className="text-xl font-bold text-slate-900">With the right campaign strategy, we can help you:</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-700">Campaign types</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">How We Help Your Business Grow</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {campaignTypes.map(({ number, icon: Icon, title, description, color }) => (
              <article key={number} className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-400">{number}</span>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-green-700">A thoughtful process</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              What Makes Our Google Ads Management Different?
            </h2>
            <p className="mt-6 leading-7 text-slate-600">
              We believe successful advertising starts with understanding your business, your customers and your goals.
            </p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {approach.map(([title, description], index) => (
              <div key={title} className="grid gap-2 py-5 sm:grid-cols-[2rem_1fr] sm:gap-4">
                <span className="text-sm font-bold text-blue-700">0{index + 1}</span>
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-slate-950 py-16 text-white md:py-20">
        <div className="container-custom flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-amber-300">Google Ads packages</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Our Google Ads Packages</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Whether you're a small business getting started with online advertising or an established company looking to expand your reach, we have a package to suit your advertising needs.
            </p>
            <p className="mt-3 text-slate-300">Choose a package that matches your goals and let's get your business moving.</p>
          </div>
          <Link href="/services/google-ads/packages" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-300">
            View Packages <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-700">Who we work with</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">Who Can Benefit From Google Ads?</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Google Ads can be useful for businesses across different industries. If your customers are searching for what you offer on Google, there may be an opportunity to reach them through advertising.
            </p>
          </div>
          <ul className="grid content-start gap-x-8 sm:grid-cols-2">
            {industries.map((industry) => (
              <li key={industry} className="flex items-center gap-3 border-b border-slate-200 py-4 text-slate-700">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-green-700 py-16 text-white md:py-20">
        <div className="container-custom flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold md:text-4xl">Ready to Attract More Customers?</h2>
            <p className="mt-4 leading-7 text-white/90">Don't let potential customers pass your business by. Let's create a Google Ads strategy that puts your business in front of the right audience and gives you more opportunities to grow.</p>
            <p className="mt-4 font-semibold">Your next customer could be one Google search away.</p>
            <p className="mt-3 text-sm text-white/80">Contact Ajibola Joseph to discuss your advertising goals and find the right package for your business.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-slate-900 transition hover:bg-slate-100">
            Start Your Google Ads Campaign <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}