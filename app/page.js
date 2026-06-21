"use client"
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── FAQ Data ───────────────────────────────────────────────
const faqs = [
  { q: "What is Linktree?", a: "Linktree is a free tool that lets you share multiple links from your social media bio. Instead of choosing one link, you get one link that goes to all your important content." },
  { q: "Is Linktree free?", a: "Yes! Linktree offers a free plan with unlimited links. Our Pro plans unlock advanced customization, analytics, and more." },
  { q: "How do I get started?", a: "Simply type your handle in the box above, click 'Get started for free', and follow the setup wizard. You'll have your page live in minutes." },
  { q: "Can I customize my Linktree?", a: "Absolutely. Choose from dozens of themes, customize colors and fonts, add images and videos, and make your page truly yours." },
  { q: "What analytics does Linktree offer?", a: "Track link clicks, unique views, and audience demographics. Pro users get advanced insights including device breakdowns and traffic sources." },
];

// ─── Pricing Plans ──────────────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    color: "bg-white border-2 border-gray-200",
    btn: "bg-gray-900 text-white hover:bg-gray-700",
    features: ["Unlimited links", "Basic customization", "Link thumbnails", "Priority support"],
  },
  {
    name: "Starter",
    price: "$5",
    period: "/ month",
    color: "bg-[#c5e222] border-2 border-[#c5e222]",
    btn: "bg-gray-900 text-white hover:bg-gray-700",
    badge: "Most popular",
    features: ["Everything in Free", "Custom backgrounds", "Email list building", "Remove Linktree branding", "Advanced analytics"],
  },
  {
    name: "Pro",
    price: "$9",
    period: "/ month",
    color: "bg-gray-900 text-white border-2 border-gray-900",
    btn: "bg-[#c5e222] text-gray-900 hover:bg-yellow-300",
    features: ["Everything in Starter", "Priority support", "Custom domain", "SEO settings", "Commerce tools", "Audience insights"],
  },
];

// ─── Feature Cards ──────────────────────────────────────────
const features = [
  {
    emoji: "🔗",
    title: "All your links in one place",
    desc: "Share links to all your social profiles, content, website and more from one simple page.",
    bg: "bg-[#e8f5e9]",
    accent: "#1c3a12",
  },
  {
    emoji: "🎨",
    title: "Beautiful, customizable themes",
    desc: "Stand out with stunning themes. Customize colors, fonts and backgrounds to match your brand.",
    bg: "bg-[#e8e6ff]",
    accent: "#3d2c8d",
  },
  {
    emoji: "📊",
    title: "Powerful analytics",
    desc: "Track every click and view. Understand your audience and optimize your content strategy.",
    bg: "bg-[#fff3e0]",
    accent: "#e65100",
  },
  {
    emoji: "🛍️",
    title: "Sell products & services",
    desc: "Turn your Linktree into a storefront. Accept payments and sell digital products with ease.",
    bg: "bg-[#fce4ec]",
    accent: "#880e4f",
  },
  {
    emoji: "📧",
    title: "Grow your email list",
    desc: "Capture email addresses directly from your Linktree page and grow your newsletter subscribers.",
    bg: "bg-[#e3f2fd]",
    accent: "#0d47a1",
  },
  {
    emoji: "🌐",
    title: "Connect every platform",
    desc: "Works seamlessly with Instagram, TikTok, YouTube, Twitter, Facebook and every platform you love.",
    bg: "bg-[#c5e222]/30",
    accent: "#1c3a12",
  },
];

// ─── Stat Counter ────────────────────────────────────────────
function StatCounter({ end, label, prefix = "", suffix = "" }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true)
        let start = 0
        const step = end / 60
        const timer = setInterval(() => {
          start += step
          if (start >= end) { setCount(end); clearInterval(timer) }
          else setCount(Math.floor(start))
        }, 16)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, started])

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-black text-[#1c3a12] mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-600 font-medium text-lg">{label}</div>
    </div>
  )
}

// ─── FAQ Item ────────────────────────────────────────────────
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left text-gray-900 font-semibold text-lg hover:text-[#1c3a12] transition-colors"
      >
        {q}
        <span className={`ml-4 flex-shrink-0 w-7 h-7 rounded-full border-2 border-current flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3" stroke="currentColor" strokeWidth="2">
            <path d="M7 1v12M1 7h12" />
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ease-in-out ${open ? 'max-h-60 pb-5' : 'max-h-0'}`}>
        <p className="text-gray-600 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────
export default function Home() {
  const router = useRouter()
  const [handle, setHandle] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (handle.trim()) router.push(`/generate?handle=${handle.trim()}`)
  }

  return (
    <main className="overflow-x-hidden">

      {/* ── HERO SECTION ─────────────────────────────────── */}
      <section className="min-h-screen pt-32 pb-0" style={{ backgroundColor: '#c5e222' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">

          {/* Left */}
          <div className="flex-1 animate-fadeInUp">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-[#1c3a12] mb-6">
              A link in bio<br />built for you.
            </h1>
            <p className="text-[#1c3a12]/80 text-xl mb-10 max-w-lg leading-relaxed">
              Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className="flex-1 flex items-center bg-white rounded-full px-5 py-1 shadow-sm">
                <span className="text-gray-400 text-sm font-medium whitespace-nowrap">linktr.ee/</span>
                <input
                  id="handle-input"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="yourname"
                  className="flex-1 py-3 pl-1 text-gray-800 bg-transparent focus:outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-[#1c3a12] text-white rounded-full px-8 py-4 font-bold text-sm hover:bg-[#2d5a1b] transition-all duration-200 whitespace-nowrap shadow-lg hover:shadow-xl hover:scale-105 active:scale-100"
              >
                Get started for free
              </button>
            </form>
          </div>

          {/* Right – Phone Mockup */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fadeInUp delay-300">
            <div className="relative w-72 md:w-80 lg:w-96 animate-float">
              <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-4 border-white">
                <div className="bg-gray-100 h-6 flex items-center justify-center">
                  <div className="w-20 h-1.5 bg-gray-300 rounded-full"></div>
                </div>
                {/* Simulated Linktree profile inside phone */}
                <div className="bg-gradient-to-b from-[#f0f9f0] to-white min-h-[480px] px-6 pt-8 pb-6 flex flex-col items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#c5e222] to-[#1c3a12] flex items-center justify-center text-3xl shadow-lg">
                    🌿
                  </div>
                  <div className="text-center">
                    <div className="font-black text-gray-900 text-xl">@alex.creative</div>
                    <div className="text-gray-500 text-sm mt-1">Creator · Designer · Dreamer</div>
                  </div>
                  {/* Link Buttons */}
                  {["🎬 My YouTube Channel", "✍️ Latest Blog Post", "🛍️ Shop My Merch", "📸 Instagram Feed", "🎵 Spotify Playlist"].map((link, i) => (
                    <div key={i} className="w-full bg-[#1c3a12] text-white rounded-full px-5 py-3 text-sm font-semibold text-center cursor-pointer hover:bg-[#2d5a1b] transition-colors shadow-md">
                      {link}
                    </div>
                  ))}
                  <div className="flex gap-3 mt-2">
                    {["📘", "🐦", "📷", "▶️"].map((icon, i) => (
                      <div key={i} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-base cursor-pointer hover:bg-gray-200 transition-colors">
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-2xl p-3 shadow-xl flex items-center gap-2 animate-fadeInUp delay-400">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">👁️</div>
                <div>
                  <div className="text-xs text-gray-500">Total Views</div>
                  <div className="text-sm font-bold text-gray-900">24.6K</div>
                </div>
              </div>
              <div className="absolute -right-8 bottom-1/3 bg-white rounded-2xl p-3 shadow-xl flex items-center gap-2 animate-fadeInUp delay-500">
                <div className="w-8 h-8 bg-[#c5e222] rounded-full flex items-center justify-center text-sm">🔗</div>
                <div>
                  <div className="text-xs text-gray-500">Link Clicks</div>
                  <div className="text-sm font-bold text-gray-900">8,432</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="mt-20 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#1c3a12" />
          </svg>
        </div>
      </section>

      {/* ── STATS SECTION ────────────────────────────────── */}
      <section className="bg-[#1c3a12] py-20">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          <StatCounter end={70} suffix="M+" label="Active users" />
          <StatCounter end={5} prefix="$" suffix="B+" label="Revenue driven" />
          <StatCounter end={50} suffix="M+" label="Links shared daily" />
          <StatCounter end={190} suffix="+" label="Countries reached" />
        </div>
      </section>

      {/* ── FEATURES SECTION ─────────────────────────────── */}
      <section className="py-24 bg-[#eff0ec]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#1c3a12] mb-5">
              Everything you need,<br />in one link.
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Powerful features to help you grow your audience, share your content, and earn money — all from a single link.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className={`feature-card ${f.bg} rounded-3xl p-8 cursor-pointer`}>
                <div className="text-4xl mb-4">{f.emoji}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: f.accent }}>{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CUSTOMIZE SECTION ────────────────────────────── */}
      <section className="py-24 bg-[#3d2c8d] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-16">
          {/* Left */}
          <div className="flex-1 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              {[
                { bg: 'bg-[#c5e222]', emoji: '🎵', name: 'AMBER', sub: 'Fave local bands' },
                { bg: 'bg-[#1c3a12]', emoji: '🎧', name: 'BEATS', sub: 'Explore playlists' },
                { bg: 'bg-[#e8c1e8]', emoji: '🛍️', name: 'SHOP', sub: 'New arrivals' },
                { bg: 'bg-[#1a56e8]', emoji: '📺', name: 'WATCH', sub: 'Latest videos' },
              ].map((card, i) => (
                <div key={i} className={`${card.bg} rounded-3xl p-6 feature-card cursor-pointer`}>
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <div className="font-black text-white text-xl mb-1">{card.name}</div>
                  <div className="text-white/70 text-sm">{card.sub}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Right */}
          <div className="flex-1 order-1 lg:order-2 text-white">
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6" style={{ color: '#c5e222' }}>
              Create and customize your Linktree in minutes
            </h2>
            <p className="text-white/80 text-xl leading-relaxed mb-8">
              Connect all your content across social media, websites, stores and more in one link in bio. Customize every detail or let Linktree automatically enhance your profile.
            </p>
            <button className="bg-[#c5e222] text-[#1c3a12] font-bold px-8 py-4 rounded-full hover:bg-yellow-300 transition-all duration-200 hover:scale-105 shadow-lg">
              Customize your Linktree
            </button>
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ──────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#1c3a12] mb-4">Simple, transparent pricing</h2>
            <p className="text-gray-500 text-xl">Start free, upgrade when you're ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div key={i} className={`relative rounded-3xl p-8 feature-card ${plan.color}`}>
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1c3a12] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    {plan.badge}
                  </div>
                )}
                <div className={`text-sm font-bold uppercase tracking-wider mb-2 ${plan.name === 'Pro' ? 'text-gray-400' : 'text-gray-500'}`}>{plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`text-5xl font-black ${plan.name === 'Pro' ? 'text-white' : 'text-gray-900'}`}>{plan.price}</span>
                  <span className={`mb-2 ${plan.name === 'Pro' ? 'text-gray-400' : 'text-gray-500'}`}>{plan.period}</span>
                </div>
                <hr className={`my-6 ${plan.name === 'Pro' ? 'border-white/20' : 'border-gray-200'}`} />
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2 text-sm ${plan.name === 'Pro' ? 'text-white' : 'text-gray-700'}`}>
                      <svg className="w-4 h-4 flex-shrink-0 text-[#c5e222]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3.5 rounded-full font-bold text-sm transition-all duration-200 hover:scale-105 ${plan.btn}`}>
                  Get started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────── */}
      <section className="py-24 bg-[#3d2c8d] relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full opacity-20" style={{ background: '#0ea5a0', filter: 'blur(80px)', transform: 'translate(-30%, -30%)' }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-20" style={{ background: '#c5e222', filter: 'blur(80px)', transform: 'translate(30%, 30%)' }} />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            Jumpstart your corner of the internet today
          </h2>
          <p className="text-white/70 text-xl mb-10">Free forever. No credit card required.</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="flex-1 flex items-center bg-white rounded-full px-5 py-1">
              <span className="text-gray-400 text-sm font-medium whitespace-nowrap">linktr.ee/</span>
              <input
                id="cta-handle-input"
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="yourname"
                className="flex-1 py-3 pl-1 text-gray-800 bg-transparent focus:outline-none text-sm"
              />
            </div>
            <button type="submit" className="bg-[#c5e222] text-[#1c3a12] rounded-full px-8 py-4 font-bold text-sm hover:bg-yellow-300 transition-all duration-200 whitespace-nowrap hover:scale-105 shadow-lg">
              Claim your Linktree
            </button>
          </form>
        </div>
      </section>

      {/* ── FAQ SECTION ──────────────────────────────────── */}
      <section className="py-24 bg-[#eff0ec]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-black text-[#1c3a12] mb-12 text-center">Frequently asked questions</h2>
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
            {[
              {
                heading: "Company",
                links: ["The Linktree Blog", "Engineering Blog", "Marketplace", "What's New", "About", "Press", "Careers"],
              },
              {
                heading: "Community",
                links: ["Linktree for Enterprise", "Creator Report", "Charities", "Creator Directory", "Explore Templates"],
              },
              {
                heading: "Support",
                links: ["Help Topics", "Getting Started", "Linktree Pro", "Features & How-Tos", "FAQs", "Report a Violation"],
              },
              {
                heading: "Trust & Legal",
                links: ["Terms & Conditions", "Privacy Notice", "Cookie Notice", "Trust Center", "Cookies Preferences", "Transparency Report"],
              },
            ].map((col, i) => (
              <div key={i}>
                <h3 className="font-black text-gray-900 mb-5 text-base">{col.heading}</h3>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="footer-link text-gray-500 text-sm hover:text-gray-900">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <svg className='h-6' viewBox="0 0 1176 238" title="Linktree Logo" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 25.5326H33.7257V202.802H127.205V233.988H0V25.5326ZM160.564 25.5326C172.111 25.5326 181.642 34.469 181.642 45.9586C181.642 57.6307 172.111 66.9318 160.564 66.9318C148.833 66.9318 139.485 57.6307 139.485 45.9586C139.485 34.469 148.833 25.5326 160.564 25.5326ZM144.067 83.7103H176.51V233.988H144.067V83.7103ZM195.572 83.7103H228.015V104.501C237.546 88.6345 254.042 79.6981 275.854 79.6981C311.046 79.6981 333.041 107.054 333.041 150.46V233.988H300.598V153.378C300.598 125.292 288.318 109.425 265.956 109.425C241.579 109.425 228.015 126.021 228.015 156.113V233.988H195.572V83.7103ZM350.087 25.5326H382.53V157.39L443.016 83.8927H483.707L419.188 159.031L483.707 233.988H443.016L382.53 160.673V233.988H350.087V25.5326ZM496.354 45.4114H529.347V83.7103H567.838V110.519H529.347V187.847C529.347 197.695 535.395 203.713 544.743 203.713H566.372V233.988H540.344C512.117 233.988 496.354 217.392 496.354 187.847V45.4114ZM584.5 83.7103H614.577V102.313C622.642 88.0873 636.022 79.6981 652.519 79.6981C657.468 79.6981 660.217 79.8805 663.883 81.1571V111.249C661.683 110.702 658.384 110.155 651.786 110.155C627.958 110.155 614.761 130.034 614.761 164.503V233.988H582.318V83.7103H584.5ZM739.582 79.6981C775.324 79.6981 813.999 101.218 813.999 162.314V166.691H697.792C700.358 193.5 715.938 208.273 741.965 208.273C760.661 208.273 776.607 198.242 780.09 184.199H813.082C809.783 214.291 778.44 238 741.965 238C695.226 238 665.899 207.726 665.899 158.667C665.899 115.261 694.309 79.6981 739.582 79.6981ZM779.54 139.882C774.958 121.28 760.294 109.608 739.766 109.608C719.97 109.608 706.04 121.644 700.541 139.882H779.54ZM902.162 79.6981C937.904 79.6981 976.578 101.218 976.578 162.314V166.691H860.372C862.938 193.5 878.517 208.273 904.545 208.273C923.241 208.273 939.187 198.242 942.669 184.199H975.662C972.363 214.291 941.02 238 904.545 238C857.805 238 828.479 207.726 828.479 158.667C828.479 115.261 856.706 79.6981 902.162 79.6981ZM941.936 139.882C937.354 121.28 922.691 109.608 901.979 109.608C882.183 109.608 868.253 121.644 862.754 139.882H941.936ZM984.643 79.1509H1042.56L1001.32 40.1226L1024.05 16.9609L1063.28 57.0835V0H1097.37V57.0835L1136.59 16.9609L1159.32 40.1226L1118.08 79.1509H1176V111.431H1117.71L1159.14 151.554L1136.41 174.169L1080.14 117.815L1023.87 174.169L1001.14 151.554L1042.56 111.431H984.277V79.1509H984.643ZM1063.46 157.572H1097.55V234.17H1063.46V157.572Z" fill="#1c3a12" />
            </svg>
            <p className="text-gray-400 text-sm">© 2026 Linktree Clone. Made with ❤️</p>
            <div className="flex gap-4">
              {["🐦", "📸", "📘", "💼"].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-base">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
