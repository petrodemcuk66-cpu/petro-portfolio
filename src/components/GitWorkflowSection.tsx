import { useState } from "react";

export default function GitWorkflowSection() {
  const [currentCommit, setCurrentCommit] = useState(1);

  const commits = [
    {
      id: 1,
      title: "feat: initial analysis & spec mapping",
      desc: "Архітектурний аналіз та визначення структур даних.",
      diff: `--- a/docs/spec.md
+++ b/docs/spec.md
@@ -0,0 +1,15 @@
+# Architecture Specification
+
+## Core Systems
+- C++ Native Layer for critical path
+- Python AsyncIO middleware
+- Next.js SSR Frontend
+
+## Data Models
+struct ProcessNode {
+    uint64_t id;
+    std::string state;
+    std::vector<uint64_t> dependencies;
+};`
    },
    {
      id: 2,
      title: "db: schema setup & index creation",
      desc: "Проектування реляційної бази даних.",
      diff: `--- a/db/schema.sql
+++ b/db/schema.sql
@@ -0,0 +1,12 @@
+CREATE TABLE users (
+    id SERIAL PRIMARY KEY,
+    uuid VARCHAR(64) UNIQUE NOT NULL,
+    created_at TIMESTAMP DEFAULT NOW()
+);
+
+CREATE TABLE events (
+    id SERIAL PRIMARY KEY,
+    user_id INTEGER REFERENCES users(id),
+    payload JSONB NOT NULL
+);
+CREATE INDEX idx_events_user ON events(user_id);`
    },
    {
      id: 3,
      title: "core: async execution and scaling",
      desc: "Оптимізація парсингу через AsyncIO.",
      diff: `--- a/src/core.py
+++ b/src/core.py
@@ -12,8 +12,8 @@
-def fetch_data(url):
-    response = requests.get(url)
-    return response.json()
+async def fetch_data(session, url):
+    async with session.get(url) as response:
+        return await response.json()
 
-def process_all(urls):
-    return [fetch_data(u) for u in urls]
+async def process_all(urls):
+    async with aiohttp.ClientSession() as session:
+        tasks = [fetch_data(session, u) for u in urls]
+        return await asyncio.gather(*tasks)`
    },
    {
      id: 4,
      title: "deploy: containerization & VPS release",
      desc: "Підготовка Docker-образів для production.",
      diff: `--- a/Dockerfile
+++ b/Dockerfile
@@ -0,0 +1,10 @@
+FROM python:3.11-slim
+
+WORKDIR /app
+COPY requirements.txt .
+RUN pip install --no-cache-dir -r requirements.txt
+
+COPY . .
+
+EXPOSE 8000
+CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]`
    }
  ];

  return (
    <section id="git-workflow" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-16 text-center">Інженерний процес у commits</h2>
        
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Timeline */}
          <div className="lg:col-span-5 relative">
            <div className="absolute left-6 top-4 bottom-4 w-px bg-[#1e293b]" />
            <div className="space-y-8 relative">
              {commits.map((commit, idx) => {
                const isActive = currentCommit === commit.id;
                return (
                  <div 
                    key={commit.id} 
                    className="flex items-start gap-6 cursor-pointer group"
                    onMouseEnter={() => setCurrentCommit(commit.id)}
                    data-testid={`commit-timeline-${commit.id}`}
                  >
                    <div className="relative z-10 flex-shrink-0 mt-1">
                      <div className={`w-3 h-3 rounded-full transition-all duration-300 ${isActive ? 'bg-[#10b981] shadow-[0_0_10px_#10b981]' : 'bg-[#1e293b] group-hover:bg-slate-500'}`} />
                    </div>
                    <div>
                      <div className={`text-sm font-mono mb-1 transition-colors ${isActive ? 'text-[#10b981]' : 'text-slate-500'}`}>
                        commit {commit.id}a{8 - commit.id}f
                      </div>
                      <div className={`font-bold mb-2 transition-colors ${isActive ? 'text-white' : 'text-slate-400'}`}>
                        {commit.title}
                      </div>
                      <div className="text-slate-500 text-sm">
                        {commit.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Diff Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden shadow-2xl">
              <div className="bg-[#020617] border-b border-[#1e293b] px-4 py-3 flex items-center justify-between">
                <div className="text-xs font-mono text-slate-400">git show {currentCommit}a{8 - currentCommit}f</div>
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#1e293b]" />
                  <span className="w-3 h-3 rounded-full bg-[#1e293b]" />
                  <span className="w-3 h-3 rounded-full bg-[#1e293b]" />
                </div>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="text-sm font-mono leading-relaxed">
                  {commits.find(c => c.id === currentCommit)?.diff.split('\n').map((line, i) => {
                    let colorClass = "text-slate-300";
                    if (line.startsWith('+') && !line.startsWith('+++')) colorClass = "text-[#10b981]";
                    else if (line.startsWith('-') && !line.startsWith('---')) colorClass = "text-red-400";
                    else if (line.startsWith('@')) colorClass = "text-[#0ea5e9]";
                    else if (line.startsWith('---') || line.startsWith('+++')) colorClass = "text-slate-500 font-bold";
                    
                    return (
                      <div key={i} className={colorClass}>
                        {line}
                      </div>
                    );
                  })}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
