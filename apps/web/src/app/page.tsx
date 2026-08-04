import { 
  BookOpen, 
  MessageSquare, 
  FileText, 
  Sparkles, 
  ArrowRight,
  Layers,
  Cpu
} from 'lucide-react';

export default function Index() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      {/* Header / Navbar */}
      <header className="border-b border-slate-800 bg-[#0d1322]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-tight">AI Documentation Workspace</span>
              <span className="ml-2 text-xs font-semibold px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">MCP v1</span>
            </div>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#architecture" className="hover:text-blue-400 transition-colors">Architecture</a>
            <a href="#status" className="hover:text-blue-400 transition-colors">System Status</a>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-all shadow-md shadow-blue-600/20">
              Launch Workspace
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 flex flex-col gap-16">
        <section className="text-center flex flex-col items-center gap-6 max-w-3xl mx-auto pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" /> Model Context Protocol (MCP) Grounded RAG
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Learn Deeply with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">AI-Guided Docs</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            An open-source, domain-scoped developer workspace. Natural language documentation chat with ground-truth citations, interactive notes, topic progress tracking, and auto-generated quizzes.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#features" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2">
              Explore Monorepo Features <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="px-6 py-3 bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80 font-semibold rounded-xl transition-all">
              View Source Code
            </a>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#0f172a]/70 border border-slate-800/80 rounded-2xl flex flex-col gap-4 hover:border-blue-500/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Grounded RAG Chat</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ask questions about Model Context Protocol. Streams answers with direct citations linked back to indexed source document chunks.
            </p>
          </div>

          <div className="p-6 bg-[#0f172a]/70 border border-slate-800/80 rounded-2xl flex flex-col gap-4 hover:border-blue-500/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Contextual Notes</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Capture insights tied to documentation passages. Auto-saves notes with custom tags and chunk reference links.
            </p>
          </div>

          <div className="p-6 bg-[#0f172a]/70 border border-slate-800/80 rounded-2xl flex flex-col gap-4 hover:border-blue-500/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Progress & Quizzes</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track mastery across MCP topics. Auto-generates comprehension quizzes using Gemini AI models and records attempt history.
            </p>
          </div>
        </section>

        {/* Workspace Architecture Status */}
        <section id="architecture" className="p-8 bg-[#0d1322] border border-slate-800 rounded-3xl flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-blue-400" />
              <h2 className="text-xl font-bold text-white">Nx Monorepo Architecture</h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Issue 01 Scaffolded & Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="p-4 bg-[#131b2e] border border-slate-800 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-400">Frontend App</span>
              <span className="font-bold text-white">apps/web</span>
              <span className="text-xs text-blue-400 font-mono">Next.js 16 (App Router)</span>
            </div>

            <div className="p-4 bg-[#131b2e] border border-slate-800 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-400">Backend REST API</span>
              <span className="font-bold text-white">apps/api</span>
              <span className="text-xs text-blue-400 font-mono">NestJS 11 + Prisma 7</span>
            </div>

            <div className="p-4 bg-[#131b2e] border border-slate-800 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-400">UI Component Library</span>
              <span className="font-bold text-white">libs/ui</span>
              <span className="text-xs text-blue-400 font-mono">shadcn/ui (base-nova)</span>
            </div>

            <div className="p-4 bg-[#131b2e] border border-slate-800 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-400">Vector Database</span>
              <span className="font-bold text-white">Supabase Postgres</span>
              <span className="text-xs text-blue-400 font-mono">pgvector (768-dim)</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>AI Documentation Workspace &bull; Built with Nx, Next.js, NestJS, Prisma, and Supabase pgvector</p>
      </footer>
    </div>
  );
}
