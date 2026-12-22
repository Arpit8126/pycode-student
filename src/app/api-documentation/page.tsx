'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  BookOpen,
  Key,
  Shield,
  Terminal,
  Code2,
  Share2,
  Trophy,
  FileCode2,
  Copy,
  Check,
  Sun,
  Moon,
  ExternalLink,
  Layers,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Globe,
  Cpu,
  FolderTree,
  Flame,
} from 'lucide-react'

const BASE_URL = 'https://pycode-student.vercel.app'

interface CopyButtonProps {
  text: string
  label?: string
}

function CopyButton({ text, label = 'Copy' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-hairline bg-canvas hover:bg-surface-soft text-[11px] font-mono font-semibold text-muted hover:text-ink transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-semantic-success" />
          <span className="text-semantic-success">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}

function CodeBlock({ title, code, language = 'bash' }: { title?: string; code: string; language?: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface-soft overflow-hidden">
      <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between bg-canvas/60">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted">
            {title || language}
          </span>
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-ink select-text">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function MethodBadge({ method }: { method: 'GET' | 'POST' | 'GET / POST' }) {
  const styles =
    method === 'POST'
      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
      : method === 'GET / POST'
      ? 'bg-primary/10 text-primary border-primary/25'
      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'

  return (
    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ${styles}`}>
      {method}
    </span>
  )
}

function AuthBadge({ required }: { required: boolean }) {
  return required ? (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-[10px] font-mono font-bold uppercase tracking-wider">
      <Key className="w-3 h-3" />
      API Key Required
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-hairline bg-surface-soft text-muted text-[10px] font-mono font-bold uppercase tracking-wider">
      <Globe className="w-3 h-3" />
      Public Endpoint
    </span>
  )
}

const SECTIONS = [
  { id: 'overview', label: 'Overview & Base URL' },
  { id: 'authentication', label: 'Authentication & Security' },
  { id: 'features', label: 'Available Features' },
  { id: 'user-data', label: '1. Student Sync & Data API' },
  { id: 'share', label: '2. Code & Folder Share API' },
  { id: 'questions', label: '3. Question Bank API' },
  { id: 'codeathons', label: '4. Codeathons Directory API' },
  { id: 'leaderboard', label: '5. Codeathon Leaderboard API' },
  { id: 'deeplinks', label: '6. Editor & UI Deep-Links' },
  { id: 'errors', label: 'Errors & Deployment Guide' },
]

export default function ApiDocumentationPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const isLight = !document.documentElement.classList.contains('dark')
    setTheme(isLight ? 'light' : 'dark')
  }, [])

  const toggleTheme = () => {
    const isDarkNow = document.documentElement.classList.contains('dark')
    if (isDarkNow) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setTheme('light')
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setTheme('dark')
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink font-sans select-text">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-sm sm:text-base text-ink truncate">
                  PyCode × Pookiz API Docs
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-surface-soft border border-hairline text-[10px] font-mono font-bold uppercase tracking-wider text-muted">
                  v1.0
                </span>
              </div>
              <p className="text-[11px] text-muted truncate hidden sm:block">
                Complete integration reference & feature deployment guide
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-full border border-hairline bg-surface-soft hover:bg-surface-card text-muted hover:text-ink transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:opacity-90 text-on-primary text-xs font-bold transition-all"
            >
              <span>Open PyCode</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col lg:flex-row gap-8">
        {/* Sticky Table of Contents */}
        <aside className="lg:w-64 shrink-0">
          <div className="lg:sticky lg:top-24 rounded-2xl border border-hairline bg-surface-soft/60 p-4 space-y-2">
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted px-2 pb-1">
              Documentation Index
            </p>
            <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    activeSection === sec.id
                      ? 'bg-primary text-on-primary font-semibold shadow-sm'
                      : 'text-body hover:text-ink hover:bg-surface-card'
                  }`}
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Documentation Content */}
        <main className="flex-1 min-w-0 space-y-12 pb-16">
          {/* Overview */}
          <section id="overview" className="scroll-mt-24 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-mono font-bold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              Integration Reference
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Pookiz &amp; PyCode Integration API
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed max-w-3xl">
              This documentation covers every endpoint, payload schema, authentication rule, and UI deep-link
              available for integrating external portals (such as <strong>Pookiz</strong> mentorship, student
              dashboards, and LMS platforms) with <strong>PyCode Student</strong>. If you have been issued an
              API key, this guide provides everything needed to deploy every feature end-to-end.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted">
                  Production Base URL
                </span>
                <div className="flex items-center justify-between gap-2">
                  <code className="text-xs font-mono font-bold text-primary break-all">{BASE_URL}</code>
                  <CopyButton text={BASE_URL} />
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted">
                  Format &amp; CORS
                </span>
                <p className="text-xs font-semibold text-ink">JSON (UTF-8) · CORS Enabled (`*`)</p>
                <p className="text-[11px] text-muted">Supports GET, POST, OPTIONS preflight</p>
              </div>
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted">
                  Authentication
                </span>
                <p className="text-xs font-semibold text-ink">`x-api-key` / `Bearer` / `?api_key=`</p>
                <p className="text-[11px] text-muted">Required on protected mentorship endpoints</p>
              </div>
            </div>
          </section>

          {/* Authentication */}
          <section id="authentication" className="scroll-mt-24 space-y-4 pt-6 border-t border-hairline">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-ink">Authentication &amp; Security</h2>
            </div>
            <p className="text-sm text-body leading-relaxed">
              Protected Pookiz / Mentorship endpoints (<code>/api/mentorship/*</code>) require your secret API
              key. Public read-only endpoints (<code>/api/questions</code>, <code>/api/codeathons</code>, and{' '}
              <code>/api/codeathons/[id]/leaderboard</code>) do not require an API key.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-xs font-bold text-ink">Option 1: Custom Header (Recommended)</span>
                <code className="block text-xs font-mono text-primary bg-canvas p-2 rounded-lg border border-hairline">
                  x-api-key: YOUR_API_KEY
                </code>
              </div>
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-xs font-bold text-ink">Option 2: Bearer Token</span>
                <code className="block text-xs font-mono text-primary bg-canvas p-2 rounded-lg border border-hairline">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-1.5">
                <span className="text-xs font-bold text-ink">Option 3: Query Parameter</span>
                <code className="block text-xs font-mono text-primary bg-canvas p-2 rounded-lg border border-hairline">
                  ?api_key=YOUR_API_KEY
                </code>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex items-start gap-3 text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-ink">
                <strong>Security Best Practice:</strong> Always store your API key in server-side environment
                variables (for example <code>PYCODE_API_KEY</code>) and proxy calls to{' '}
                <code>/api/mentorship/*</code> through your backend/API route. Never hardcode or expose your real
                API key inside public browser JavaScript bundles or Git repositories.
              </div>
            </div>
          </section>

          {/* Features Overview */}
          <section id="features" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-ink">What Features Can Be Deployed via API</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <div className="flex items-center gap-2 text-ink font-bold text-sm">
                  <FolderTree className="w-4 h-4 text-primary" />
                  <span>1. Live Student Workspace &amp; File Tree Sync</span>
                </div>
                <p className="text-xs text-body leading-relaxed">
                  Pull any registered student&apos;s saved Python files, nested folder hierarchy, source code, and
                  last-modified timestamps—plus pre-generated short share links and ownership-verified editor links.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <div className="flex items-center gap-2 text-ink font-bold text-sm">
                  <Flame className="w-4 h-4 text-primary" />
                  <span>2. Activity Heatmap, Streaks &amp; Solved History</span>
                </div>
                <p className="text-xs text-body leading-relaxed">
                  Sync daily submission counts, current and longest coding streaks, total submissions, and every
                  accepted practice solution with code, test-case pass counts, and direct practice URLs.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <div className="flex items-center gap-2 text-ink font-bold text-sm">
                  <Share2 className="w-4 h-4 text-primary" />
                  <span>3. One-Click Code &amp; Folder Sharing</span>
                </div>
                <p className="text-xs text-body leading-relaxed">
                  Generate persistent short UUID share URLs (with automatic Base64 offline fallback) either from a
                  student&apos;s saved workspace or from raw code snippets pushed directly from your platform.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <div className="flex items-center gap-2 text-ink font-bold text-sm">
                  <Code2 className="w-4 h-4 text-primary" />
                  <span>4. Curriculum Question Bank Embedding</span>
                </div>
                <p className="text-xs text-body leading-relaxed">
                  Embed PyCode&apos;s complete Python, NumPy, Pandas, and Matplotlib/Seaborn curriculum on your own
                  site with category filters, difficulty filters, search, pagination, HTML descriptions, and launch URLs.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-2 md:col-span-2">
                <div className="flex items-center gap-2 text-ink font-bold text-sm">
                  <Trophy className="w-4 h-4 text-primary" />
                  <span>5. Codeathon Listings, Attempt Tracking &amp; Live Leaderboards</span>
                </div>
                <p className="text-xs text-body leading-relaxed">
                  Display upcoming, live, and ended codeathons, check whether a specific student has attempted or been
                  disqualified, link directly into the proctored exam runner, and render ranked leaderboards with
                  test-case accuracy and completion times.
                </p>
              </div>
            </div>
          </section>

          {/* 1. Student Sync API */}
          <section id="user-data" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <MethodBadge method="GET / POST" />
                  <AuthBadge required={true} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-ink pt-1">
                  1. Student Sync &amp; Data API
                </h2>
                <code className="text-xs font-mono text-primary">/api/mentorship/user-data</code>
              </div>
            </div>

            <p className="text-sm text-body leading-relaxed">
              Retrieves a complete snapshot of a student&apos;s PyCode account using their registered email address:
              profile details, coding statistics, Python terminal workspace files &amp; folders (notebooks{' '}
              <code>.ipynb</code> and dataset files <code>.csv</code>, <code>.json</code>, <code>.parquet</code>,{' '}
              <code>.xlsx</code>, <code>.sqlite</code> are automatically excluded), daily heatmap &amp; streaks, solved
              practice problems, past codeathon results, and active/upcoming codeathons.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-soft border-b border-hairline font-mono uppercase text-[10px] text-muted">
                  <tr>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Required</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">email</td>
                    <td className="px-4 py-3 font-mono">Query (GET) or JSON Body (POST)</td>
                    <td className="px-4 py-3 font-semibold text-ink">Yes</td>
                    <td className="px-4 py-3 text-body">Student&apos;s registered PyCode email address (case-insensitive).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">x-api-key</td>
                    <td className="px-4 py-3 font-mono">Header (or Bearer / ?api_key=)</td>
                    <td className="px-4 py-3 font-semibold text-ink">Yes</td>
                    <td className="px-4 py-3 text-body">Your Pookiz/PyCode API secret key.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="cURL & Server-Side Fetch Example"
              code={`curl -X GET "${BASE_URL}/api/mentorship/user-data?email=student@example.com" \\
  -H "x-api-key: YOUR_API_KEY"

# Or via POST:
curl -X POST "${BASE_URL}/api/mentorship/user-data" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"email": "student@example.com"}'`}
            />

            <CodeBlock
              title="200 OK — Response Structure"
              language="json"
              code={`{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "student@example.com",
    "username": "arpit",
    "full_name": "Arpit Pandey",
    "bio": "Python & Data Science learner",
    "avatar_url": "https://...",
    "created_at": "2026-08-01T10:00:00.000Z",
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
    "folders": ["dsa", "dsa/arrays"],
    "folder_details": [
      {
        "name": "dsa",
        "files_count": 3,
        "open_editor_url": "${BASE_URL}/editor?folder=dsa&owner=student%40example.com",
        "edit_url": "${BASE_URL}/editor?folder=dsa&owner=student%40example.com",
        "copy_url": "${BASE_URL}/editor?share=<uuid>",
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
        "edit_url": "${BASE_URL}/editor?file=dsa%2Fbinary_search.py&owner=student%40example.com",
        "copy_url": "${BASE_URL}/editor?share=<uuid>",
        "share_url": "${BASE_URL}/editor?share=<uuid>"
      }
    ],
    "file_tree": [
      {
        "type": "folder",
        "name": "dsa",
        "children": [
          {
            "type": "file",
            "name": "binary_search.py",
            "path": "dsa/binary_search.py",
            "code": "...",
            "open_editor_url": "...",
            "share_url": "..."
          }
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
        "category": "python-lists-arrays",
        "difficulty": "easy",
        "points": 100,
        "code": "...",
        "passed_cases": 5,
        "total_cases": 5,
        "solved_at": "2026-11-28T09:15:00.000Z",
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
        "test_description": "",
        "score": 1800,
        "score_percentage": 90,
        "status": "completed",
        "is_disqualified": false,
        "warnings_count": 0,
        "started_at": "2026-11-29T10:00:00.000Z",
        "completed_at": "2026-11-29T11:12:00.000Z",
        "questions_answered": 18,
        "student_details": {},
        "attempt_url": "${BASE_URL}/codeathons/quiz-uuid/attempt",
        "leaderboard_url": "${BASE_URL}/api/codeathons/quiz-uuid/leaderboard"
      }
    ],
    "available_codeathons": [
      {
        "id": "quiz-uuid-2",
        "title": "Weekly Python Challenge",
        "difficulty": "medium",
        "total_questions": 10,
        "timings": {
          "start_time": "2026-12-01T10:00:00.000Z",
          "end_time": "2026-12-01T12:00:00.000Z",
          "duration_minutes": 90
        },
        "status": "upcoming",
        "status_label": "Coming Soon",
        "is_live": false,
        "is_upcoming": true,
        "has_already_attempted": false,
        "attempt_url": "${BASE_URL}/codeathons/quiz-uuid-2/attempt",
        "leaderboard_url": "${BASE_URL}/api/codeathons/quiz-uuid-2/leaderboard"
      }
    ]
  }
}`}
            />
          </section>

          {/* 2. Share API */}
          <section id="share" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <MethodBadge method="POST" />
                <AuthBadge required={true} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink pt-1">
                2. Code &amp; Folder Share Link Generator
              </h2>
              <code className="text-xs font-mono text-primary">/api/mentorship/share</code>
            </div>

            <p className="text-sm text-body leading-relaxed">
              Creates a persistent shareable PyCode link (<code>/editor?share=&lt;uuid&gt;</code>) along with an
              offline Base64 fallback URL (<code>/editor?share_data=...</code>). Supports two modes:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-primary">
                  Mode A — Share Saved Student Workspace
                </h3>
                <p className="text-xs text-body leading-relaxed">
                  Pass <code>email</code> plus either <code>file_name</code> (exact saved path, e.g.{' '}
                  <code>dsa/two_sum.py</code>) or <code>folder_name</code> (shares all non-notebook Python files in
                  that folder).
                </p>
              </div>
              <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-primary">
                  Mode B — Share Direct Code Payload
                </h3>
                <p className="text-xs text-body leading-relaxed">
                  Pass <code>direct_files</code> (array of <code>{`{ name, code, format? }`}</code>) with optional{' '}
                  <code>sender_name</code> and <code>title</code>. Does not require the user to have a PyCode account.
                </p>
              </div>
            </div>

            <CodeBlock
              title="Mode A & Mode B Request Examples"
              code={`# Mode A: Share a student's saved folder
curl -X POST "${BASE_URL}/api/mentorship/share" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -d '{
    "email": "student@example.com",
    "folder_name": "dsa"
  }'

# Mode B: Share direct code snippets from Pookiz
curl -X POST "${BASE_URL}/api/mentorship/share" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -d '{
    "sender_name": "Mentor Alex",
    "title": "Starter Solution Pack",
    "direct_files": [
      {
        "name": "solution.py",
        "code": "print(\\"Hello from Pookiz!\\")",
        "format": "terminal"
      }
    ]
  }'`}
            />

            <CodeBlock
              title="200 OK — Response"
              language="json"
              code={`{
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
}`}
            />
          </section>

          {/* 3. Questions API */}
          <section id="questions" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <MethodBadge method="GET" />
                <AuthBadge required={false} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink pt-1">
                3. Curriculum Question Bank API
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-mono text-primary">
                <span>/api/questions</span>
                <span className="hidden sm:inline text-muted">·</span>
                <span>/api/questions/[id]</span>
              </div>
            </div>

            <p className="text-sm text-body leading-relaxed">
              Fetch the full curriculum question catalog (sorted by difficulty rank then ID), filter by topic or
              category, search keywords, paginate results, or retrieve a single question by ID. Every item includes
              pre-formatted HTML problem statements, starter code, dataset identifiers, and direct{' '}
              <code>start_url</code> / <code>practice_url</code> launch links.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-soft border-b border-hairline font-mono uppercase text-[10px] text-muted">
                  <tr>
                    <th className="px-4 py-3">Query Param</th>
                    <th className="px-4 py-3">Example</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">id</td>
                    <td className="px-4 py-3 font-mono">?id=102</td>
                    <td className="px-4 py-3 text-body">Return a single question object directly (or use <code>/api/questions/102</code>).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">topic / core_python</td>
                    <td className="px-4 py-3 font-mono">?topic=core-python</td>
                    <td className="px-4 py-3 text-body">Set to <code>core-python</code>, <code>python-only</code>, or <code>core_python=true</code> to exclude NumPy, Pandas, and Matplotlib/Seaborn.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">category</td>
                    <td className="px-4 py-3 font-mono">?category=pandas</td>
                    <td className="px-4 py-3 text-body">Filter by category slug (see list below) or <code>all</code>.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">difficulty</td>
                    <td className="px-4 py-3 font-mono">?difficulty=medium</td>
                    <td className="px-4 py-3 text-body">Filter by <code>easy</code>, <code>medium</code>, <code>hard</code>, or <code>all</code>.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">search</td>
                    <td className="px-4 py-3 font-mono">?search=binary</td>
                    <td className="px-4 py-3 text-body">Case-insensitive search across question title and description.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">limit &amp; offset</td>
                    <td className="px-4 py-3 font-mono">?limit=20&amp;offset=0</td>
                    <td className="px-4 py-3 text-body">Optional pagination slice over the sorted results.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl border border-hairline bg-surface-soft space-y-2">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted">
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
                    className="px-2.5 py-1 rounded-lg bg-canvas border border-hairline text-[11px] font-mono text-primary"
                  >
                    {cat}
                  </code>
                ))}
              </div>
            </div>

            <CodeBlock
              title="Example Requests & Response"
              code={`# List filtered questions
curl "${BASE_URL}/api/questions?topic=core-python&difficulty=easy&limit=10&offset=0"

# Fetch single question by ID
curl "${BASE_URL}/api/questions/102"`}
            />
          </section>

          {/* 4. Codeathons Directory API */}
          <section id="codeathons" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <MethodBadge method="GET" />
                <AuthBadge required={false} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink pt-1">
                4. Codeathons Directory API
              </h2>
              <code className="text-xs font-mono text-primary">/api/codeathons</code>
            </div>

            <p className="text-sm text-body leading-relaxed">
              Lists scheduled exams/codeathons with live status computation (<code>live</code>, <code>upcoming</code>,{' '}
              <code>ended</code>), timing windows, duration limits, creator info, direct attempt links, and optional
              per-student attempt status when <code>email</code> is supplied.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-soft border-b border-hairline font-mono uppercase text-[10px] text-muted">
                  <tr>
                    <th className="px-4 py-3">Query Param</th>
                    <th className="px-4 py-3">Values</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">status</td>
                    <td className="px-4 py-3 font-mono">all | live | upcoming | ended</td>
                    <td className="px-4 py-3 text-body">Filter codeathons by current schedule status.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">email</td>
                    <td className="px-4 py-3 font-mono">student@example.com</td>
                    <td className="px-4 py-3 text-body">Attaches <code>user_attempt</code> (score, completion, disqualification, warnings) to each codeathon.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-primary">limit</td>
                    <td className="px-4 py-3 font-mono">number (e.g. 20)</td>
                    <td className="px-4 py-3 text-body">Caps the number of quizzes fetched from the database.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="Example Request & Response"
              code={`curl "${BASE_URL}/api/codeathons?status=live&email=student@example.com"`}
            />
          </section>

          {/* 5. Leaderboard API */}
          <section id="leaderboard" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <MethodBadge method="GET" />
                <AuthBadge required={false} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink pt-1">
                5. Codeathon Leaderboard API
              </h2>
              <code className="text-xs font-mono text-primary">/api/codeathons/[id]/leaderboard</code>
            </div>

            <p className="text-sm text-body leading-relaxed">
              Returns ranked leaderboard entries for a specific codeathon UUID along with codeathon metadata. Rankings
              automatically sort: <strong>non-disqualified participants first</strong> → <strong>score DESC</strong> →{' '}
              <strong>test-case accuracy DESC</strong> → <strong>time taken ASC</strong>. Supports optional{' '}
              <code>?limit=</code> query parameter.
            </p>

            <CodeBlock
              title="200 OK — Sample Leaderboard Response"
              language="json"
              code={`{
  "success": true,
  "codeathon": {
    "id": "quiz-uuid",
    "title": "BCA 1st Year",
    "total_questions": 20,
    "status": "ended",
    "total_participants": 42,
    "attempt_url": "${BASE_URL}/codeathons/quiz-uuid/attempt"
  },
  "leaderboard": [
    {
      "rank": 1,
      "attempt_id": "attempt-uuid",
      "user_id": "user-uuid",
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
      "is_disqualified": false,
      "started_at": "2026-11-30T10:00:00.000Z",
      "completed_at": "2026-11-30T10:35:40.000Z"
    }
  ]
}`}
            />
          </section>

          {/* 6. Deep-Links */}
          <section id="deeplinks" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="flex items-center gap-2.5">
              <ExternalLink className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-ink">6. Editor, Practice &amp; Exam Deep-Links</h2>
            </div>
            <p className="text-sm text-body leading-relaxed">
              Every API response returns ready-to-use URLs so your portal can launch students directly into the right
              PyCode workspace, coding problem, or proctored exam:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-soft border-b border-hairline font-mono uppercase text-[10px] text-muted">
                  <tr>
                    <th className="px-4 py-3">URL Pattern</th>
                    <th className="px-4 py-3">Behavior in PyCode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/editor?share=&lt;uuid&gt;</td>
                    <td className="px-4 py-3 text-body">Opens a shared file or folder in sandbox mode with a sender banner (guests allowed).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/editor?share_data=&lt;base64&gt;</td>
                    <td className="px-4 py-3 text-body">Stateless Base64 fallback share link that loads files directly in the editor.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/editor?file=&lt;path&gt;&amp;owner=&lt;email&gt;</td>
                    <td className="px-4 py-3 text-body">Opens the student&apos;s workspace file; shows an account-mismatch prompt if logged into a different email.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/editor?folder=&lt;name&gt;&amp;owner=&lt;email&gt;</td>
                    <td className="px-4 py-3 text-body">Opens all files inside the student&apos;s folder with ownership verification.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/practice/&lt;question_id&gt;</td>
                    <td className="px-4 py-3 text-body">Launches the interactive Python/Data Science challenge sandbox for that question ID.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-primary">/codeathons/&lt;quiz_id&gt;/attempt</td>
                    <td className="px-4 py-3 text-body">Enforces scheduled start/end times, fullscreen guard, and launches the proctored exam.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. Errors & Deployment Guide */}
          <section id="errors" className="scroll-mt-24 space-y-5 pt-6 border-t border-hairline">
            <div className="flex items-center gap-2.5">
              <FileCode2 className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-ink">Errors &amp; Full Deployment Checklist</h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-soft border-b border-hairline font-mono uppercase text-[10px] text-muted">
                  <tr>
                    <th className="px-4 py-3">HTTP Status</th>
                    <th className="px-4 py-3">Meaning</th>
                    <th className="px-4 py-3">Recommended Handling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-semantic-success">200 OK</td>
                    <td className="px-4 py-3 text-body">Request succeeded (<code>success: true</code>).</td>
                    <td className="px-4 py-3 text-body">Render workspace, heatmap, questions, or share link.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-amber-500">400 Bad Request</td>
                    <td className="px-4 py-3 text-body">Missing required param (e.g. <code>email</code>, <code>file_name</code>/<code>folder_name</code>, or empty workspace).</td>
                    <td className="px-4 py-3 text-body">Validate inputs before requesting; prompt user if they have no saved scripts.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-error">401 Unauthorized</td>
                    <td className="px-4 py-3 text-body">Missing or invalid API key on <code>/api/mentorship/*</code>.</td>
                    <td className="px-4 py-3 text-body">Check <code>x-api-key</code> header and server environment variable.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-amber-500">404 Not Found</td>
                    <td className="px-4 py-3 text-body">Email not registered on PyCode (<code>not_found: true</code>), file/folder missing, or invalid question/quiz ID.</td>
                    <td className="px-4 py-3 text-body">If <code>not_found: true</code>, prompt student to sign up on PyCode with that email.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-bold text-error">500 Server Error</td>
                    <td className="px-4 py-3 text-body">Unexpected server error.</td>
                    <td className="px-4 py-3 text-body">Log <code>error</code> field and retry safely.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="Next.js Server Proxy Route Example (Recommended Production Pattern)"
              language="typescript"
              code={`// app/api/pookiz/pycode-sync/route.ts (runs server-side only)
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const email = new URL(req.url).searchParams.get('email')
  if (!email) {
    return NextResponse.json({ error: 'email is required' }, { status: 400 })
  }

  const res = await fetch(
    \`${BASE_URL}/api/mentorship/user-data?email=\${encodeURIComponent(email)}\`,
    {
      headers: {
        'x-api-key': process.env.PYCODE_API_KEY!, // Stored securely on server
      },
      cache: 'no-store',
    }
  )

  const data = await res.json()
  return NextResponse.json(data, { status: res.status })
}`}
            />

            <div className="p-5 rounded-2xl border border-hairline bg-surface-soft space-y-3">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-semantic-success" />
                <span>End-to-End Deployment Steps</span>
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-body leading-relaxed">
                <li>
                  Store your issued API key in your backend environment as <code>PYCODE_API_KEY</code> (never in{' '}
                  <code>NEXT_PUBLIC_*</code>).
                </li>
                <li>
                  Create a backend proxy route (like above) to call <code>/api/mentorship/user-data</code> and{' '}
                  <code>/api/mentorship/share</code> with the <code>x-api-key</code> header.
                </li>
                <li>
                  Match students by email; when <code>not_found: true</code> is returned, show a button linking to{' '}
                  <code>{BASE_URL}/signup</code>.
                </li>
                <li>
                  Render <code>workspace.file_tree</code>, <code>heatmap.daily_counts</code>, and{' '}
                  <code>tests_and_assessments</code> directly using the returned <code>open_editor_url</code>,{' '}
                  <code>share_url</code>, <code>practice_url</code>, and <code>attempt_url</code> links.
                </li>
                <li>
                  For curriculum &amp; live codeathon widgets, call <code>/api/questions</code>,{' '}
                  <code>/api/codeathons</code>, and <code>/api/codeathons/[id]/leaderboard</code> directly.
                </li>
              </ol>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
