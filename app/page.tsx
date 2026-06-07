export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A1628', color: '#ffffff' }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto">
        <span className="text-xl font-bold tracking-tight">nodiom</span>
        <div className="flex items-center gap-6 text-sm" style={{ color: '#94A3B8' }}>
          <a href="#cloud" className="hover:text-white transition-colors">Cloud</a>
          <a
            href="https://github.com/Synexiom-Labs/nodiom"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.npmjs.com/package/@synexiom-labs/nodiom"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full text-white text-sm font-medium transition-colors"
            style={{ backgroundColor: '#3B82F6' }}
          >
            npm install
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-6"
          style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}
        >
          Open source · MIT · Built for AI agents
        </div>
        <h1 className="text-5xl font-bold tracking-tight leading-tight mb-6">
          Address any node in your<br />
          <span style={{ color: '#3B82F6' }}>Markdown.</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-10" style={{ color: '#94A3B8' }}>
          Nodiom is a structured read/write engine for Markdown. Use path-like selectors
          to read, write, append, and delete any section — without regex or string hacking.
          Now with an MCP server so Claude agents can use it natively.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/Synexiom-Labs/nodiom"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg font-medium transition-colors"
            style={{ backgroundColor: '#3B82F6', color: '#ffffff' }}
          >
            View on GitHub
          </a>
          <code
            className="px-6 py-3 rounded-lg text-sm"
            style={{ backgroundColor: '#0F2340', color: '#60A5FA' }}
          >
            npm install @synexiom-labs/nodiom
          </code>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-6">

          {/* Before */}
          <div className="rounded-xl p-6" style={{ backgroundColor: '#0F2340' }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#EF4444' }} />
              <span className="text-sm font-medium" style={{ color: '#94A3B8' }}>Before — the usual way</span>
            </div>
            <pre className="text-sm leading-relaxed overflow-x-auto" style={{ color: '#E2E8F0' }}>{`const content = fs.readFileSync(
  'wiki.md', 'utf-8'
);

// Pray the regex holds
const updated = content.replace(
  /(## Tasks[\\s\\S]*?)(\\n##)/,
  \`$1- [ ] \${task}\\n$2\`
);

fs.writeFileSync('wiki.md', updated);`}</pre>
          </div>

          {/* After */}
          <div className="rounded-xl p-6" style={{ backgroundColor: '#0F2340', border: '1px solid #3B82F6' }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#22C55E' }} />
              <span className="text-sm font-medium" style={{ color: '#94A3B8' }}>After — with nodiom</span>
            </div>
            <pre className="text-sm leading-relaxed overflow-x-auto" style={{ color: '#E2E8F0' }}>{`import { Nodiom } from '@synexiom-labs/nodiom';

const doc = await Nodiom.fromFile('wiki.md');

doc.append(
  '## Tasks',
  \`- [ ] \${task}\`
);

await doc.save();`}</pre>
          </div>

        </div>
      </section>

      {/* Selectors */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Selectors that make sense</h2>
        <p className="text-center mb-12" style={{ color: '#94A3B8' }}>
          Address any location in a Markdown document the same way you'd address a DOM node.
        </p>
        <div className="rounded-xl p-8" style={{ backgroundColor: '#0F2340' }}>
          <pre className="text-sm leading-8 overflow-x-auto" style={{ color: '#E2E8F0' }}>{`"# Project Aurora"                        → H1 and all its content
"# Project Aurora > ## Tasks"             → H2 nested under H1
"# Project Aurora > ## Tasks > ### Active"→ H3 nested under H2
"## Tasks > li[0]"                        → First list item
"## Tasks > li[-1]"                       → Last list item
"## Notes > p[0]"                         → First paragraph
"## Architecture > table[0]"              → First table`}</pre>
        </div>
      </section>

      {/* MCP */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="rounded-xl p-8" style={{ backgroundColor: '#0F2340', border: '1px solid #1E3A5F' }}>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}
          >
            MCP Server
          </div>
          <h2 className="text-2xl font-bold mb-3">Works natively with Claude</h2>
          <p className="mb-6" style={{ color: '#94A3B8' }}>
            The MCP server gives Claude agents direct access to nodiom&apos;s 7 tools —
            <code className="mx-1 px-1 rounded text-xs" style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}>nodiom_tree</code>,
            <code className="mx-1 px-1 rounded text-xs" style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}>nodiom_read</code>,
            <code className="mx-1 px-1 rounded text-xs" style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}>nodiom_append</code>,
            <code className="mx-1 px-1 rounded text-xs" style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}>nodiom_write</code>,
            <code className="mx-1 px-1 rounded text-xs" style={{ backgroundColor: '#1E3A5F', color: '#60A5FA' }}>nodiom_delete</code> and more.
            No code required.
          </p>
          <pre className="text-sm p-4 rounded-lg overflow-x-auto" style={{ backgroundColor: '#0A1628', color: '#60A5FA' }}>
            {`claude mcp add -s user nodiom -- npx -y @synexiom-labs/nodiom-mcp`}
          </pre>
          <div className="mt-4">
            <a
              href="https://github.com/Synexiom-Labs/nodiom-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:underline"
              style={{ color: '#3B82F6' }}
            >
              View nodiom-mcp on GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* Cloud Waitlist */}
      <section id="cloud" className="max-w-5xl mx-auto px-6 py-16">
        <div
          className="rounded-xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #0F2340 100%)', border: '1px solid #3B82F6' }}
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ backgroundColor: '#3B82F6', color: '#ffffff' }}
          >
            Coming Soon
          </div>
          <h2 className="text-3xl font-bold mb-4">Nodiom Cloud</h2>
          <p className="text-lg max-w-xl mx-auto mb-8" style={{ color: '#94A3B8' }}>
            A hosted API for nodiom. Send your Markdown, get structured reads and mutations back.
            No local setup, no filesystem access required. Built for distributed multi-agent workflows.
          </p>
          <ul className="text-sm mb-10 space-y-2" style={{ color: '#94A3B8' }}>
            <li>✓ Stateless HTTP API — works in any serverless environment</li>
            <li>✓ MCP-compatible endpoint — agents connect directly</li>
            <li>✓ Distributed concurrency — no file locking limitations</li>
            <li>✓ Full audit log — see exactly which agent changed what</li>
          </ul>
          {/* Tally embed — replace TALLY_FORM_ID with your actual Tally form ID */}
          <a
            href="https://tally.so/r/KYGvkg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#3B82F6' }}
          >
            Join the waitlist
          </a>
          <p className="text-xs mt-4" style={{ color: '#64748B' }}>No spam. Just a heads-up when it launches.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-10 mt-8" style={{ borderTop: '1px solid #1E3A5F' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm" style={{ color: '#64748B' }}>
          <span>
            Built by{' '}
            <a
              href="https://synexiomlabs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Synexiom Labs Inc.
            </a>
          </span>
          <div className="flex gap-6">
            <a href="https://github.com/Synexiom-Labs/nodiom" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.npmjs.com/package/@synexiom-labs/nodiom" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">npm</a>
            <a href="https://github.com/Synexiom-Labs/nodiom-mcp" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">MCP Server</a>
          </div>
        </div>
      </footer>

    </div>
  );
}