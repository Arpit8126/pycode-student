'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Terminal,
  Copy,
  Check,
  Sun,
  Moon,
  ChevronRight,
  Search,
  Key,
  Globe,
  ShieldCheck,
  FolderTree,
  Flame,
  Share2,
  Code2,
  Trophy,
  ExternalLink,
  AlertTriangle,
  Layers,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react'

const BASE_URL = 'https://pycode-student.vercel.app'

type Lang = 'curl' | 'javascript' | 'python' | 'json' | 'typescript'

interface CodeTab {
  id: string
  label: string
  lang: Lang
  code: string
}

// Lightweight syntax highlighter so code blocks look like real IDE code in both dark and light themes
function highlightLine(line: string, lang: Lang, isDark: boolean): React.ReactNode {
  const cComment = isDark ? 'text-[#6a737d] italic' : 'text-[#6e7781] italic'
  const cString = isDark ? 'text-[#9ecbff]' : 'text-[#0a3069]'
  const cKeyword = isDark ? 'text-[#ff7b72]' : 'text-[#cf222e]'
  const cKey = isDark ? 'text-[#79c0ff]' : 'text-[#0550ae]'
  const cFunc = isDark ? 'text-[#d2a8ff]' : 'text-[#8250df]'
  const cNum = isDark ? 'text-[#f2cc60]' : 'text-[#953800]'
  const cFlag = isDark ? 'text-[#ffa657]' : 'text-[#bc4c00]'

  const trimmed = line.trimStart()
  if (
    (lang === 'python' || lang === 'curl') &&
    trimmed.startsWith('#')
  ) {
    return <span className={cComment}>{line}</span>
  }
  if ((lang === 'javascript' || lang === 'typescript') && trimmed.startsWith('//')) {
    return <span className={cComment}>{line}</span>
  }

  // Tokenize strings, JSON keys, keywords, numbers, flags, and identifiers
  const tokenRegex =
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|default|async|await|const|let|var|return|if|else|try|catch|function|def|with|as|for|in|true|false|null|None|True|False)\b|\b(?:fetch|print|json|dumps|encodeURIComponent|NextResponse|URL|get|post|curl)\b|\s--?[a-zA-Z-]+|\b\d+\b|\/\/.*$|#.*$)/g

  const parts: React.ReactNode[] = []
  let lastIdx = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index))
    }
    const token = match[0]
    const after = line.slice(match.index + token.length)

    if (token.startsWith('//') || token.startsWith('#')) {
      parts.push(
        <span key={match.index} className={cComment}>
          {token}
        </span>
      )
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      const isJsonKey = lang === 'json' && /^\s*:/.test(after)
      parts.push(
        <span key={match.index} className={isJsonKey ? cKey : cString}>
          {token}
        </span>
      )
    } else if (token.trim().startsWith('-')) {
      parts.push(
        <span key={match.index} className={cFlag}>
          {token}
        </span>
      )
    } else if (/^\d+$/.test(token)) {
      parts.push(
        <span key={match.index} className={cNum}>
          {token}
        </span>
      )
    } else if (
      /^(import|from|export|default|async|await|const|let|var|return|if|else|try|catch|function|def|with|as|for|in|true|false|null|None|True|False)$/.test(
        token
      )
    ) {
      parts.push(
        <span key={match.index} className={cKeyword}>
          {token}
        </span>
      )
    } else {
      parts.push(
        <span key={match.index} className={cFunc}>
          {token}
        </span>
      )
    }

    lastIdx = match.index + token.length
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx))
  }

  return parts.length > 0 ? parts : line
}

function CopyIconButton({
  text,
  isDark,
  title = 'Copy',
}: {
  text: string
  isDark: boolean
  title?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? 'Copied!' : title}
      aria-label={copied ? 'Copied!' : title}
      className={`p-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono ${
        copied
          ? 'text-emerald-400 bg-emerald-500/10'
          : isDark
          ? 'text-zinc-400 hover:text-zinc-100 hover:bg-white/10'
          : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70'
      }`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  )
}

function TabbedCodeCard({
  tabs,
  isDark,
  title,
}: {
  tabs: CodeTab[]
  isDark: boolean
  title?: string
}) {
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id || '')
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0]
  const lines = activeTab.code.split('\n')

  return (
    <div
      className={`rounded-2xl border overflow-hidden shadow-sm ${
        isDark
          ? 'bg-[#16171a] border-[#2b2c30]'
          : 'bg-[#f8f9fb] border-[#e2e5ea]'
      }`}
    >
      {/* Top tab header matching AI Studio code card */}
      <div
        className={`flex items-center justify-between px-4 border-b ${
          isDark
            ? 'bg-[#1b1c20] border-[#2b2c30]'
            : 'bg-[#eef0f4] border-[#e2e5ea]'
        }`}
      >
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {title && (
            <span
              className={`text-[11px] font-mono font-semibold mr-3 py-2.5 shrink-0 ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              {title}
            </span>
          )}
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? isDark
                      ? 'border-zinc-100 text-zinc-100'
                      : 'border-zinc-900 text-zinc-900 font-semibold'
                    : isDark
                    ? 'border-transparent text-zinc-400 hover:text-zinc-200'
                    : 'border-transparent text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
        <div className="pl-2 shrink-0">
          <CopyIconButton text={activeTab.code} isDark={isDark} title="Copy code" />
        </div>
      </div>

      {/* Code body with subtle line numbers */}
      <div
        className={`p-4 overflow-x-auto font-mono text-[12.5px] leading-6 select-text ${
          isDark ? 'text-zinc-200 bg-[#121316]' : 'text-zinc-800 bg-[#ffffff]'
        }`}
      >
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td
                  className={`select-none pr-4 text-right align-top w-8 text-[11px] ${
                    isDark ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {idx + 1}
                </td>
                <td className="whitespace-pre">{highlightLine(line, activeTab.lang, isDark)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MethodPill({ method, isDark }: { method: 'GET' | 'POST' | 'GET / POST'; isDark: boolean }) {
  const cls =
    method === 'POST'
      ? isDark
        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        : 'bg-amber-50 text-amber-700 border-amber-200'
      : method === 'GET / POST'
      ? isDark
        ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
        : 'bg-sky-50 text-sky-700 border-sky-200'
      : isDark
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200'

  return (
    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-bold ${cls}`}>
      {method}
    </span>
  )
}

function AuthPill({ required, isDark }: { required: boolean; isDark: boolean }) {
  return required ? (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
        isDark
          ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
          : 'bg-violet-50 text-violet-700 border-violet-200'
      }`}
    >
      <Key className="w-3 h-3" />
      API Key Required
    </span>
  ) : (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
        isDark
          ? 'bg-zinc-800 text-zinc-300 border-zinc-700'
          : 'bg-zinc-100 text-zinc-700 border-zinc-300'
      }`}
    >
      <Globe className="w-3 h-3" />
      Public Endpoint
    </span>
  )
}

const NAV_GROUPS = [
  {
    title: 'GET STARTED',
    items: [
      { id: 'overview', label: 'Overview' },
      { id: 'authentication', label: 'API keys & auth' },
      { id: 'features', label: 'Available features' },
    ],
  },
  {
    title: 'PROTECTED APIS',
    items: [
      { id: 'user-data', label: 'Student sync & data' },
      { id: 'share', label: 'Code & folder share' },
    ],
  },
  {
    title: 'PUBLIC APIS',
    items: [
      { id: 'questions', label: 'Question bank' },
      { id: 'codeathons', label: 'Codeathons list' },
      { id: 'leaderboard', label: 'Leaderboard' },
    ],
  },
  {
    title: 'DEPLOYMENT',
    items: [
      { id: 'deeplinks', label: 'Editor & UI deep-links' },
      { id: 'deployment', label: 'Errors & deployment' },
    ],
  },
]

export default function ApiDocumentationPage() {
  const [isDark, setIsDark] = useState(true)
  const [topTab, setTopTab] = useState<'docs' | 'reference' | 'deeplinks'>('docs')
  const [activeId, setActiveId] = useState('overview')
  const [filterQuery, setFilterQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const filterInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        filterInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filteredGroups = useMemo(() => {
    const q = filterQuery.trim().toLowerCase()
    if (!q) return NAV_GROUPS
    return NAV_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((i) => i.label.toLowerCase().includes(q)),
    })).filter((g) => g.items.length > 0)
  }, [filterQuery])

  const scrollTo = (id: string) => {
    setActiveId(id)
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Theme tokens independent of main PyCode warm-cream theme
  const bgPage = isDark ? 'bg-[#131314] text-[#e4e4e7]' : 'bg-[#ffffff] text-[#18181b]'
  const bgSidebar = isDark ? 'bg-[#131314] border-[#27272a]' : 'bg-[#f8f9fa] border-[#e4e4e7]'
  const bgHeader = isDark ? 'bg-[#131314]/95 border-[#27272a]' : 'bg-[#ffffff]/95 border-[#e4e4e7]'
  const bgCard = isDark ? 'bg-[#1b1c1f] border-[#2b2c31]' : 'bg-[#f8f9fb] border-[#e2e5ea]'
  const textMuted = isDark ? 'text-[#9ca3af]' : 'text-[#52525b]'
  const borderSubtle = isDark ? 'border-[#27272a]' : 'border-[#e4e4e7]'
  const tableHead = isDark ? 'bg-[#1b1c1f] text-zinc-400' : 'bg-[#f3f4f6] text-zinc-600'

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-200 select-text ${bgPage}`}>
      {/* Top Studio Header */}
      <header className={`sticky top-0 z-40 h-14 border-b backdrop-blur-md px-4 lg:px-6 flex items-center justify-between ${bgHeader}`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1.5 rounded-lg border ${borderSubtle} cursor-pointer`}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <Link href="/api-documentation" className="flex items-center gap-2.5">
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-black ${
                isDark ? 'bg-white text-black' : 'bg-zinc-900 text-white'
              }`}
            >
              Py
            </div>
            <span className="font-semibold text-sm tracking-tight">PyCode Developer Docs</span>
          </Link>
        </div>

        {/* Center Navigation Tabs (AI Studio style) */}
        <nav className="hidden md:flex items-center gap-6 h-full">
          {[
            { id: 'docs' as const, label: 'Docs', target: 'overview' },
            { id: 'reference' as const, label: 'API reference', target: 'user-data' },
            { id: 'deeplinks' as const, label: 'Deep-links', target: 'deeplinks' },
          ].map((tab) => {
            const active = topTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTopTab(tab.id)
                  scrollTo(tab.target)
                }}
                className={`h-full px-1 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                  active
                    ? isDark
                      ? 'border-white text-white'
                      : 'border-zinc-900 text-zinc-900'
                    : isDark
                    ? 'border-transparent text-zinc-400 hover:text-zinc-200'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark or light theme"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? 'border-[#2e2f34] bg-[#1e1f23] text-zinc-200 hover:bg-[#2a2b30]'
                : 'border-zinc-300 bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
            }`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-zinc-700" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <Link
            href="/practice"
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-opacity hover:opacity-90 ${
              isDark
                ? 'bg-[#25262b] text-zinc-100 border border-[#34353b]'
                : 'bg-zinc-900 text-white'
            }`}
          >
            Open PyCode
          </Link>
        </div>
      </header>

      <div className="flex max-w-[1440px] mx-auto">
        {/* Left Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-14 left-0 z-30 block' : 'hidden'
          } lg:block w-64 shrink-0 border-r lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] overflow-y-auto p-3.5 space-y-5 ${bgSidebar}`}
        >
          {/* Filter Box */}
          <div className="relative">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${textMuted}`} />
            <input
              ref={filterInputRef}
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter"
              className={`w-full pl-8 pr-8 py-1.5 rounded-lg border text-xs focus:outline-none ${
                isDark
                  ? 'bg-[#1b1c1f] border-[#2d2e33] text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500'
                  : 'bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500'
              }`}
            />
            <span
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                isDark ? 'border-zinc-700 text-zinc-500' : 'border-zinc-300 text-zinc-400'
              }`}
            >
              /
            </span>
          </div>

          {/* Nav Groups */}
          <div className="space-y-5">
            {filteredGroups.map((group) => (
              <div key={group.title} className="space-y-1">
                <p className={`px-3 text-[10px] font-mono font-semibold tracking-wider uppercase mb-1.5 ${textMuted}`}>
                  {group.title}
                </p>
                {group.items.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        isActive
                          ? isDark
                            ? 'bg-[#26272b] text-white font-medium'
                            : 'bg-zinc-200/80 text-zinc-900 font-semibold'
                          : isDark
                          ? 'text-zinc-400 hover:text-zinc-100 hover:bg-[#1d1e22]'
                          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-5 sm:px-10 lg:px-14 py-10 space-y-16">
          {/* HERO SECTION (Matching AI Studio Welcome Split) */}
          <section id="overview" className="scroll-mt-20 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <div className="xl:col-span-6 space-y-5">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Welcome to PyCode API
              </h1>
              <button
                type="button"
                onClick={() => scrollTo('authentication')}
                className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${textMuted} hover:underline`}
              >
                <span>Integration Architecture</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <p className={`text-sm sm:text-[15px] leading-relaxed ${textMuted}`}>
                Connect any external web portal, LMS, or student mentorship platform directly to{' '}
                <strong className={isDark ? 'text-zinc-100' : 'text-zinc-900'}>PyCode</strong>. Sync a student&apos;s
                saved Python files and folder tree, track coding streaks and heatmaps, generate instant share links,
                embed the full Python &amp; Data Science question bank, and render live codeathon leaderboards.
              </p>

              {/* Base URL copy bar */}
              <div
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border ${bgCard}`}
              >
                <div className="min-w-0">
                  <span className={`block text-[10px] font-mono uppercase tracking-wider ${textMuted}`}>
                    Base URL
                  </span>
                  <code className="text-xs font-mono font-semibold break-all">{BASE_URL}</code>
                </div>
                <CopyIconButton text={BASE_URL} isDark={isDark} title="Copy Base URL" />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo('user-data')}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90 ${
                    isDark ? 'bg-white text-[#131314]' : 'bg-zinc-900 text-white'
                  }`}
                >
                  Get Started
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('authentication')}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    isDark
                      ? 'bg-[#222327] border-[#34353b] text-zinc-100 hover:bg-[#2c2d33]'
                      : 'bg-zinc-100 border-zinc-300 text-zinc-900 hover:bg-zinc-200'
                  }`}
                >
                  API Auth Guide
                </button>
              </div>
            </div>

            <div className="xl:col-span-6">
              <TabbedCodeCard
                isDark={isDark}
                tabs={[
                  {
                    id: 'curl',
                    label: 'cURL',
                    lang: 'curl',
                    code: `# Fetch complete student workspace, heatmap, and assessments
curl -X GET "${BASE_URL}/api/mentorship/user-data?email=student@example.com" \\
  -H "x-api-key: YOUR_API_KEY"

# Fetch public Python curriculum questions
curl -X GET "${BASE_URL}/api/questions?topic=core-python&limit=10"`,
                  },
                  {
                    id: 'js',
                    label: 'JavaScript',
                    lang: 'javascript',
                    code: `const res = await fetch(
  "${BASE_URL}/api/mentorship/user-data?email=" + encodeURIComponent("student@example.com"),
  {
    headers: {
      "x-api-key": process.env.PYCODE_API_KEY,
    },
  }
);

const data = await res.json();
console.log(data.workspace.files, data.heatmap.current_streak);`,
                  },
                  {
                    id: 'py',
                    label: 'Python',
                    lang: 'python',
                    code: `import os
import requests

response = requests.get(
    "${BASE_URL}/api/mentorship/user-data",
    params={"email": "student@example.com"},
    headers={"x-api-key": os.environ["PYCODE_API_KEY"]},
)
data = response.json()
print(data["user"]["stats"])`,
                  },
                ]}
              />
            </div>
          </section>

          {/* AUTHENTICATION SECTION */}
          <section id="authentication" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h2 className="text-2xl font-bold tracking-tight">Authentication &amp; Security</h2>
              </div>
              <p className={`text-sm leading-relaxed max-w-3xl ${textMuted}`}>
                PyCode exposes two categories of endpoints: <strong>Protected APIs</strong> (require your issued API key
                to read/share private student workspace data) and <strong>Public APIs</strong> (CORS-enabled read-only
                endpoints for questions, codeathons, and leaderboards).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: '1. x-api-key Header (Recommended)',
                  snippet: 'x-api-key: YOUR_API_KEY',
                  desc: 'Cleanest option for backend-to-backend requests.',
                },
                {
                  title: '2. Authorization Bearer',
                  snippet: 'Authorization: Bearer YOUR_API_KEY',
                  desc: 'Standard bearer token header format.',
                },
                {
                  title: '3. Query Parameter',
                  snippet: '?api_key=YOUR_API_KEY',
                  desc: 'Supported fallback when custom headers cannot be set.',
                },
              ].map((opt) => (
                <div key={opt.title} className={`p-4 rounded-2xl border space-y-2.5 ${bgCard}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{opt.title}</span>
                    <CopyIconButton text={opt.snippet} isDark={isDark} />
                  </div>
                  <code
                    className={`block p-2.5 rounded-lg font-mono text-xs border ${
                      isDark
                        ? 'bg-[#121316] border-[#2b2c30] text-sky-300'
                        : 'bg-white border-zinc-200 text-sky-700'
                    }`}
                  >
                    {opt.snippet}
                  </code>
                  <p className={`text-xs ${textMuted}`}>{opt.desc}</p>
                </div>
              ))}
            </div>

            <div
              className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
                isDark
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong>Keep your API key server-side:</strong> Store your key in a backend environment variable (e.g.{' '}
                <code className="font-mono font-bold">PYCODE_API_KEY</code>) and proxy{' '}
                <code className="font-mono">/api/mentorship/*</code> calls through your server. Never place your key in
                client-side browser code (<code className="font-mono">NEXT_PUBLIC_*</code>) or public repositories.
              </div>
            </div>
          </section>

          {/* FEATURES OVERVIEW */}
          <section id="features" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-sky-400" />
                <h2 className="text-2xl font-bold tracking-tight">Everything You Can Deploy With PyCode API</h2>
              </div>
              <p className={`text-sm ${textMuted}`}>
                Every feature below is fully documented on this page with request payloads, response schemas, and
                copy-ready code examples.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  icon: FolderTree,
                  title: 'Student Workspace & File Tree',
                  desc: 'Sync saved Python files, nested folder hierarchy, code content, last-modified dates, and ownership-protected editor URLs.',
                  target: 'user-data',
                },
                {
                  icon: Flame,
                  title: 'Heatmaps, Streaks & Solved Code',
                  desc: 'Pull daily submission activity counts, current/longest streaks, and every accepted practice problem with source code.',
                  target: 'user-data',
                },
                {
                  icon: Share2,
                  title: 'Code & Folder Share Links',
                  desc: 'Generate persistent short UUID share URLs (with automatic Base64 fallback) from student files or raw code snippets.',
                  target: 'share',
                },
                {
                  icon: Code2,
                  title: 'Curriculum Question Bank',
                  desc: 'Embed 11 Python, NumPy, Pandas, and Matplotlib/Seaborn categories with filters, HTML descriptions, and launch links.',
                  target: 'questions',
                },
                {
                  icon: Trophy,
                  title: 'Codeathons & Live Leaderboards',
                  desc: 'List live, upcoming, and ended exams with per-student status, plus ranked leaderboards sorted by score, accuracy, and time.',
                  target: 'leaderboard',
                },
                {
                  icon: ExternalLink,
                  title: 'Seamless UI Deep-Links',
                  desc: 'Launch students directly into shared sandboxes, owned workspace files, practice problems, or proctored exams.',
                  target: 'deeplinks',
                },
              ].map((card) => {
                const Icon = card.icon
                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => scrollTo(card.target)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer hover:-translate-y-0.5 ${bgCard}`}
                  >
                    <Icon className="w-5 h-5 text-sky-400 mb-3" />
                    <h3 className="text-sm font-semibold mb-1.5">{card.title}</h3>
                    <p className={`text-xs leading-relaxed ${textMuted}`}>{card.desc}</p>
                  </button>
                )
              })}
            </div>
          </section>

          {/* 1. STUDENT SYNC API */}
          <section id="user-data" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <MethodPill method="GET / POST" isDark={isDark} />
                  <AuthPill required={true} isDark={isDark} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">1. Student Sync &amp; Data API</h2>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/mentorship/user-data</span>
                  <CopyIconButton text={`${BASE_URL}/api/mentorship/user-data`} isDark={isDark} />
                </div>
                <p className={`text-sm leading-relaxed ${textMuted}`}>
                  Fetches a complete synced snapshot for any registered PyCode student by <code>email</code>. Returns:
                </p>
                <ul className={`space-y-2 text-xs leading-relaxed ${textMuted}`}>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>user &amp; stats:</strong> profile
                      metadata, avatar, solved count, total submissions, test count, current &amp; longest streaks.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>workspace:</strong> Python
                      terminal scripts (automatically filters out <code>.ipynb</code> and dataset files), nested{' '}
                      <code>file_tree</code>, <code>folder_details</code>, <code>open_editor_url</code>, and short{' '}
                      <code>share_url</code> links.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>heatmap:</strong>{' '}
                      <code>daily_counts</code> map (<code>YYYY-MM-DD</code>), streaks, and accepted{' '}
                      <code>solved_questions</code> with code &amp; test-case counts.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>tests_and_assessments:</strong>{' '}
                      <code>past_attempts</code> (scores, warnings, disqualification) plus live/upcoming{' '}
                      <code>available_codeathons</code>.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="xl:col-span-7 space-y-4">
                <TabbedCodeCard
                  isDark={isDark}
                  tabs={[
                    {
                      id: 'req-curl',
                      label: 'cURL',
                      lang: 'curl',
                      code: `curl -X GET "${BASE_URL}/api/mentorship/user-data?email=student@example.com" \\
  -H "x-api-key: YOUR_API_KEY"`,
                    },
                    {
                      id: 'req-post',
                      label: 'JavaScript (POST)',
                      lang: 'javascript',
                      code: `const res = await fetch("${BASE_URL}/api/mentorship/user-data", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY",
  },
  body: JSON.stringify({ email: "student@example.com" }),
});
const payload = await res.json();`,
                    },
                    {
                      id: 'res-json',
                      label: 'Response JSON',
                      lang: 'json',
                      code: `{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "student@example.com",
    "username": "arpit",
    "full_name": "Arpit Pandey",
    "stats": {
      "questions_solved_count": 24,
      "total_submissions": 58,
      "tests_attempted_count": 3,
      "current_streak_days": 5,
      "longest_streak_days": 12
    }
  },
  "workspace": {
    "total_files": 6,
    "folders": ["dsa"],
    "folder_details": [
      {
        "name": "dsa",
        "files_count": 3,
        "open_editor_url": "${BASE_URL}/editor?folder=dsa&owner=student%40example.com",
        "share_url": "${BASE_URL}/editor?share=<uuid>"
      }
    ],
    "files": [
      {
        "name": "dsa/binary_search.py",
        "filename": "binary_search.py",
        "folder": "dsa",
        "code": "def binary_search(arr, target): ...",
        "last_modified": "2026-11-28T12:30:00.000Z",
        "open_editor_url": "${BASE_URL}/editor?file=dsa%2Fbinary_search.py&owner=student%40example.com",
        "share_url": "${BASE_URL}/editor?share=<uuid>"
      }
    ],
    "file_tree": [
      {
        "type": "folder",
        "name": "dsa",
        "children": [
          { "type": "file", "name": "binary_search.py", "path": "dsa/binary_search.py" }
        ]
      }
    ]
  },
  "heatmap": {
    "daily_counts": { "2026-11-28": 4, "2026-11-29": 2 },
    "current_streak": 5,
    "longest_streak": 12,
    "solved_questions": [
      {
        "question_id": 102,
        "title": "Remove Duplicates",
        "difficulty": "easy",
        "passed_cases": 5,
        "total_cases": 5,
        "practice_url": "${BASE_URL}/practice/102"
      }
    ]
  },
  "tests_and_assessments": {
    "total_attempts": 1,
    "past_attempts": [
      {
        "test_id": "quiz-uuid",
        "test_title": "BCA 1st Year",
        "score": 1800,
        "score_percentage": 90,
        "status": "completed",
        "attempt_url": "${BASE_URL}/codeathons/quiz-uuid/attempt",
        "leaderboard_url": "${BASE_URL}/api/codeathons/quiz-uuid/leaderboard"
      }
    ],
    "available_codeathons": []
  }
}`,
                    },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 2. SHARE API */}
          <section id="share" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <MethodPill method="POST" isDark={isDark} />
                  <AuthPill required={true} isDark={isDark} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">2. Code &amp; Folder Share API</h2>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/mentorship/share</span>
                  <CopyIconButton text={`${BASE_URL}/api/mentorship/share`} isDark={isDark} />
                </div>
                <p className={`text-sm leading-relaxed ${textMuted}`}>
                  Generates a clean short share link (<code>/editor?share=&lt;uuid&gt;</code>) and an offline Base64
                  fallback link (<code>/editor?share_data=...</code>). Supports two modes:
                </p>
                <div className={`p-4 rounded-xl border space-y-2 text-xs ${bgCard}`}>
                  <p className="font-semibold">Mode A — From Student Workspace</p>
                  <p className={textMuted}>
                    Send <code>email</code> plus either <code>file_name</code> (exact path like{' '}
                    <code>dsa/two_sum.py</code>) or <code>folder_name</code> (shares all Python files inside that
                    folder).
                  </p>
                </div>
                <div className={`p-4 rounded-xl border space-y-2 text-xs ${bgCard}`}>
                  <p className="font-semibold">Mode B — Direct Code Snippets</p>
                  <p className={textMuted}>
                    Send <code>direct_files</code> (<code>[{`{ name, code, format? }`}]</code>) with optional{' '}
                    <code>sender_name</code> and <code>title</code>. Works even if no student account exists.
                  </p>
                </div>
              </div>

              <div className="xl:col-span-7">
                <TabbedCodeCard
                  isDark={isDark}
                  tabs={[
                    {
                      id: 'mode-a',
                      label: 'Mode A (Workspace)',
                      lang: 'javascript',
                      code: `const res = await fetch("${BASE_URL}/api/mentorship/share", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_API_KEY",
  },
  body: JSON.stringify({
    email: "student@example.com",
    folder_name: "dsa", // or use file_name: "dsa/two_sum.py"
  }),
});
const { share_url, open_editor_url, fallback_url } = await res.json();`,
                    },
                    {
                      id: 'mode-b',
                      label: 'Mode B (Direct Files)',
                      lang: 'python',
                      code: `import requests

res = requests.post(
    "${BASE_URL}/api/mentorship/share",
    headers={"x-api-key": "YOUR_API_KEY"},
    json={
        "sender_name": "Mentor Alex",
        "title": "Starter Kit",
        "direct_files": [
            {
                "name": "main.py",
                "code": "def solve():\\n    print('Ready!')\\n\\nsolve()",
                "format": "terminal",
            }
        ],
    },
)
print(res.json()["share_url"])`,
                    },
                    {
                      id: 'share-res',
                      label: 'Response JSON',
                      lang: 'json',
                      code: `{
  "success": true,
  "share_id": "9f8c2e10-4b11-4f3a-b7c1-8d2e11122334",
  "share_url": "${BASE_URL}/editor?share=9f8c2e10-4b11-4f3a-b7c1-8d2e11122334",
  "copy_url": "${BASE_URL}/editor?share=9f8c2e10-4b11-4f3a-b7c1-8d2e11122334",
  "open_editor_url": "${BASE_URL}/editor?folder=dsa&owner=student%40example.com",
  "fallback_url": "${BASE_URL}/editor?share_data=...",
  "sender_name": "Arpit Pandey",
  "item_type": "folder",
  "title": "dsa",
  "file_count": 3
}`,
                    },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 3. QUESTIONS API */}
          <section id="questions" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <MethodPill method="GET" isDark={isDark} />
                <AuthPill required={false} isDark={isDark} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">3. Curriculum Question Bank API</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/questions</span>
                  <CopyIconButton text={`${BASE_URL}/api/questions`} isDark={isDark} />
                </div>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/questions/[id]</span>
                  <CopyIconButton text={`${BASE_URL}/api/questions/102`} isDark={isDark} />
                </div>
              </div>
              <p className={`text-sm leading-relaxed max-w-3xl ${textMuted}`}>
                Query the complete Python &amp; Data Science curriculum. Filter by category, difficulty, keyword search,
                or <code>topic=core-python</code> (excludes NumPy, Pandas, and Matplotlib/Seaborn), with optional{' '}
                <code>limit</code> &amp; <code>offset</code> pagination. Every question includes pre-formatted HTML
                descriptions, starter code, dataset names, and direct <code>practice_url</code> links.
              </p>
            </div>

            <div className={`overflow-x-auto rounded-2xl border ${borderSubtle}`}>
              <table className="w-full text-left text-xs">
                <thead className={`border-b ${borderSubtle} font-mono uppercase text-[10px] ${tableHead}`}>
                  <tr>
                    <th className="px-4 py-3">Query Param</th>
                    <th className="px-4 py-3">Example</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${borderSubtle}`}>
                  {[
                    ['id', '?id=102', 'Fetch a single question object directly (or call /api/questions/102).'],
                    ['topic / core_python', '?topic=core-python', 'Use core-python, python-only, or core_python=true to exclude NumPy/Pandas/Matplotlib.'],
                    ['category', '?category=pandas', 'Filter by any category slug below or "all".'],
                    ['difficulty', '?difficulty=easy', 'Filter by easy, medium, hard, or "all".'],
                    ['search', '?search=matrix', 'Case-insensitive match in question title or description.'],
                    ['limit & offset', '?limit=20&offset=0', 'Paginate sorted results (sorted by difficulty then ID).'],
                  ].map(([p, ex, d]) => (
                    <tr key={p}>
                      <td className="px-4 py-3 font-mono font-semibold text-sky-400">{p}</td>
                      <td className="px-4 py-3 font-mono">{ex}</td>
                      <td className={`px-4 py-3 ${textMuted}`}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={`p-4 rounded-2xl border space-y-2 ${bgCard}`}>
              <p className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${textMuted}`}>
                Supported Category Slugs
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'python-ifelse',
                  'python-loops',
                  'python-patterns',
                  'python-strings',
                  'python-lists-arrays',
                  'python-dicts',
                  'python-oop',
                  'python-basics',
                  'numpy',
                  'pandas',
                  'matplotlib-seaborn',
                ].map((cat) => (
                  <code
                    key={cat}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono ${
                      isDark ? 'bg-[#121316] border-[#2b2c30] text-sky-300' : 'bg-white border-zinc-200 text-sky-700'
                    }`}
                  >
                    {cat}
                  </code>
                ))}
              </div>
            </div>

            <TabbedCodeCard
              isDark={isDark}
              tabs={[
                {
                  id: 'q-curl',
                  label: 'cURL',
                  lang: 'curl',
                  code: `curl "${BASE_URL}/api/questions?topic=core-python&difficulty=easy&limit=10&offset=0"
curl "${BASE_URL}/api/questions/102"`,
                },
                {
                  id: 'q-js',
                  label: 'JavaScript',
                  lang: 'javascript',
                  code: `const res = await fetch("${BASE_URL}/api/questions?category=pandas&limit=20");
const { total_questions, filtered_count, categories, questions } = await res.json();`,
                },
                {
                  id: 'q-res',
                  label: 'Response JSON',
                  lang: 'json',
                  code: `{
  "success": true,
  "total_questions": 280,
  "filtered_count": 45,
  "limit": 10,
  "offset": 0,
  "categories": [
    {
      "id": "python-lists-arrays",
      "name": "5. Lists & Array Algorithms",
      "total_questions": 30
    }
  ],
  "questions": [
    {
      "id": 102,
      "title": "Remove Duplicates",
      "difficulty": "easy",
      "points": 100,
      "category": "python-lists-arrays",
      "description": "<div>...</div>",
      "starter_code": "def unique_elements(nums):\\n    pass",
      "dataset_name": null,
      "start_url": "${BASE_URL}/practice/102",
      "practice_url": "${BASE_URL}/practice/102"
    }
  ]
}`,
                },
              ]}
            />
          </section>

          {/* 4. CODEATHONS DIRECTORY API */}
          <section id="codeathons" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <MethodPill method="GET" isDark={isDark} />
                  <AuthPill required={false} isDark={isDark} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">4. Codeathons Directory API</h2>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/codeathons</span>
                  <CopyIconButton text={`${BASE_URL}/api/codeathons`} isDark={isDark} />
                </div>
                <p className={`text-sm leading-relaxed ${textMuted}`}>
                  Returns scheduled codeathons with computed status (<code>live</code>, <code>upcoming</code>, or{' '}
                  <code>ended</code>), timing windows, duration limits, total questions, and direct{' '}
                  <code>attempt_url</code> / <code>leaderboard_url</code> links. Pass <code>?email=</code> to include{' '}
                  <code>user_attempt</code> status for a specific student.
                </p>
                <ul className={`text-xs space-y-1.5 font-mono ${textMuted}`}>
                  <li>• status=all | live | upcoming | ended</li>
                  <li>• email=student@example.com (optional)</li>
                  <li>• limit=20 (optional)</li>
                </ul>
              </div>

              <div className="xl:col-span-7">
                <TabbedCodeCard
                  isDark={isDark}
                  tabs={[
                    {
                      id: 'c-curl',
                      label: 'cURL',
                      lang: 'curl',
                      code: `curl "${BASE_URL}/api/codeathons?status=live&email=student@example.com"`,
                    },
                    {
                      id: 'c-res',
                      label: 'Response JSON',
                      lang: 'json',
                      code: `{
  "success": true,
  "total_codeathons": 5,
  "filtered_count": 1,
  "live_count": 1,
  "upcoming_count": 2,
  "codeathons": [
    {
      "id": "77d92eea-929e-4181-a7c3-7a0db6901b72",
      "title": "BCA 1st Year",
      "difficulty": "medium",
      "creator_name": "Prof. Sharma",
      "total_questions": 20,
      "timings": {
        "start_time": "2026-11-30T10:00:00.000Z",
        "end_time": "2026-11-30T18:00:00.000Z",
        "duration_minutes": 100
      },
      "status": "live",
      "status_label": "Live Now",
      "is_live": true,
      "attempt_url": "${BASE_URL}/codeathons/77d92eea-929e-4181-a7c3-7a0db6901b72/attempt",
      "leaderboard_url": "${BASE_URL}/api/codeathons/77d92eea-929e-4181-a7c3-7a0db6901b72/leaderboard",
      "user_attempt": null
    }
  ]
}`,
                    },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 5. LEADERBOARD API */}
          <section id="leaderboard" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <MethodPill method="GET" isDark={isDark} />
                  <AuthPill required={false} isDark={isDark} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">5. Codeathon Leaderboard API</h2>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs ${bgCard}`}>
                  <span>/api/codeathons/[id]/leaderboard</span>
                  <CopyIconButton text={`${BASE_URL}/api/codeathons/QUIZ_ID/leaderboard`} isDark={isDark} />
                </div>
                <p className={`text-sm leading-relaxed ${textMuted}`}>
                  Returns ranked completed attempts for a codeathon UUID. Entries are sorted automatically by:
                </p>
                <ol className={`list-decimal pl-5 text-xs space-y-1.5 ${textMuted}`}>
                  <li>Non-disqualified participants first</li>
                  <li>Highest total score (descending)</li>
                  <li>Highest test-case accuracy percentage (descending)</li>
                  <li>Fastest completion time in seconds (ascending)</li>
                </ol>
              </div>

              <div className="xl:col-span-7">
                <TabbedCodeCard
                  isDark={isDark}
                  tabs={[
                    {
                      id: 'l-curl',
                      label: 'cURL',
                      lang: 'curl',
                      code: `curl "${BASE_URL}/api/codeathons/77d92eea-929e-4181-a7c3-7a0db6901b72/leaderboard?limit=25"`,
                    },
                    {
                      id: 'l-res',
                      label: 'Response JSON',
                      lang: 'json',
                      code: `{
  "success": true,
  "codeathon": {
    "id": "77d92eea-929e-4181-a7c3-7a0db6901b72",
    "title": "BCA 1st Year",
    "total_questions": 20,
    "status": "ended",
    "total_participants": 42
  },
  "leaderboard": [
    {
      "rank": 1,
      "username": "arpit",
      "full_name": "Arpit Pandey",
      "roll_number": "BCA2026001",
      "course": "BCA",
      "section": "A",
      "score": 1950,
      "score_percentage": 98,
      "accuracy": 96,
      "passed_cases": 94,
      "total_cases": 98,
      "time_taken_seconds": 2140,
      "time_taken_formatted": "35m 40s",
      "warnings_count": 0,
      "is_disqualified": false
    }
  ]
}`,
                    },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 6. DEEP-LINKS */}
          <section id="deeplinks" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-5`}>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-sky-400" />
                <h2 className="text-2xl font-bold tracking-tight">6. Editor, Practice &amp; Exam Deep-Links</h2>
              </div>
              <p className={`text-sm ${textMuted}`}>
                Use the URLs returned by the APIs above to launch students directly into the exact PyCode experience:
              </p>
            </div>

            <div className={`overflow-x-auto rounded-2xl border ${borderSubtle}`}>
              <table className="w-full text-left text-xs">
                <thead className={`border-b ${borderSubtle} font-mono uppercase text-[10px] ${tableHead}`}>
                  <tr>
                    <th className="px-4 py-3">Deep-Link Route</th>
                    <th className="px-4 py-3">Behavior</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${borderSubtle}`}>
                  {[
                    ['/editor?share=<uuid>', 'Opens a shared file or folder with a sender banner (guests allowed).'],
                    ['/editor?share_data=<base64>', 'Stateless Base64 fallback share link that loads code directly into tabs.'],
                    ['/editor?file=<path>&owner=<email>', 'Opens a student workspace file; prompts account switch if logged in with a different email.'],
                    ['/editor?folder=<name>&owner=<email>', 'Opens all files in a student folder with ownership verification.'],
                    ['/practice/<question_id>', 'Opens the interactive Python/Data Science problem sandbox for that question ID.'],
                    ['/codeathons/<quiz_id>/attempt', 'Enforces scheduled start/end times, fullscreen proctoring, and launches the exam runner.'],
                  ].map(([route, desc]) => (
                    <tr key={route}>
                      <td className="px-4 py-3 font-mono text-sky-400 whitespace-nowrap">{route}</td>
                      <td className={`px-4 py-3 ${textMuted}`}>{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. ERRORS & DEPLOYMENT */}
          <section id="deployment" className={`scroll-mt-20 pt-10 border-t ${borderSubtle} space-y-6`}>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <h2 className="text-2xl font-bold tracking-tight">Errors &amp; Production Deployment</h2>
              </div>
              <p className={`text-sm ${textMuted}`}>
                Recommended server-side proxy pattern and HTTP error handling for production apps.
              </p>
            </div>

            <div className={`overflow-x-auto rounded-2xl border ${borderSubtle}`}>
              <table className="w-full text-left text-xs">
                <thead className={`border-b ${borderSubtle} font-mono uppercase text-[10px] ${tableHead}`}>
                  <tr>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Meaning</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${borderSubtle}`}>
                  {[
                    ['200 OK', 'Request succeeded (success: true).', 'Render returned workspace, heatmap, or leaderboard data.'],
                    ['400 Bad Request', 'Missing email, file_name/folder_name, or empty workspace.', 'Validate payload before calling API.'],
                    ['401 Unauthorized', 'Missing or invalid API key on /api/mentorship/*.', 'Verify PYCODE_API_KEY and x-api-key header.'],
                    ['404 Not Found', 'Email not registered on PyCode (not_found: true) or missing item.', 'Prompt the student to register at /signup with that email.'],
                    ['500 Server Error', 'Unexpected server error.', 'Log response error field and retry safely.'],
                  ].map(([code, mean, act]) => (
                    <tr key={code}>
                      <td className="px-4 py-3 font-mono font-semibold">{code}</td>
                      <td className={`px-4 py-3 ${textMuted}`}>{mean}</td>
                      <td className={`px-4 py-3 ${textMuted}`}>{act}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <TabbedCodeCard
              isDark={isDark}
              title="Recommended Server Proxy"
              tabs={[
                {
                  id: 'next',
                  label: 'Next.js App Router',
                  lang: 'typescript',
                  code: `// app/api/pycode/sync/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const email = new URL(req.url).searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "email is required" }, { status: 400 });
  }

  const res = await fetch(
    \`${BASE_URL}/api/mentorship/user-data?email=\${encodeURIComponent(email)}\`,
    {
      headers: { "x-api-key": process.env.PYCODE_API_KEY! },
      cache: "no-store",
    }
  );

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}`,
                },
                {
                  id: 'express',
                  label: 'Node / Express',
                  lang: 'javascript',
                  code: `app.get("/api/pycode/sync", async (req, res) => {
  const { email } = req.query;
  const upstream = await fetch(
    "${BASE_URL}/api/mentorship/user-data?email=" + encodeURIComponent(email),
    { headers: { "x-api-key": process.env.PYCODE_API_KEY } }
  );
  const data = await upstream.json();
  return res.status(upstream.status).json(data);
});`,
                },
              ]}
            />
          </section>
        </main>
      </div>
    </div>
  )
}
