'use client'

const MP_COLORS: Record<string, string> = { AMZ: '#ff9900', FK: '#2874f0', MS: '#a855f7' }

const SELLERS = [
  { id: 'S1', name: 'Seller Account 1', mps: ['AMZ','FK','MS'], status: 'live' },
  { id: 'S2', name: 'Seller Account 2', mps: ['AMZ','FK'], status: 'live' },
  { id: 'S3', name: 'Seller Account 3', mps: ['MS'], status: 'live' },
  { id: 'S4', name: 'Seller Account 4', mps: ['AMZ','FK'], status: 'warn' },
  { id: 'S5', name: 'Seller Account 5', mps: ['FK','MS'], status: 'live' },
]

const ALERT_DATA = [
  { label: 'Daily sales', count: 16, color: '#ff9900' },
  { label: 'Hijack detect', count: 2, color: '#ef4444' },
  { label: 'Listing health', count: 8, color: '#f59e0b' },
  { label: 'Review alerts', count: 4, color: '#3b82f6' },
  { label: 'Sales drop', count: 2, color: '#06b6d4' },
]
const MAX_ALERT = 16

const TEAM = [
  { initials: 'TL', name: 'Team Member A', role: 'Team lead', sellers: 5, color: '#ff9900' },
  { initials: 'AM', name: 'Team Member B', role: 'Acct. mgr', sellers: 3, color: '#3b82f6' },
  { initials: 'AM', name: 'Team Member C', role: 'Acct. mgr', sellers: 2, color: '#22c55e' },
  { initials: 'BD', name: 'Team Member D', role: 'BDE', sellers: 2, color: '#a855f7' },
]

const SCHEDULES = [
  { name: 'Daily sales report', days: [1,2,3,4,5], channels: ['#3b82f6', '#22c55e'] },
  { name: 'Hijack monitor', days: [0,1,2,3,4,5,6], channels: ['#22c55e'] },
  { name: 'Weekly summary', days: [0], channels: ['#3b82f6'] },
]
const DAY_LABELS = ['S','M','T','W','T','F','S']

const LOGS = [
  { dot: '#22c55e', text: 'Daily sales report sent → 5 sellers', time: '8:01 AM' },
  { dot: '#f59e0b', text: 'WhatsApp delivery delayed (retry)', time: '8:03 AM' },
  { dot: '#ef4444', text: 'Hijack alert: S4 — Buy Box lost', time: '9:47 AM' },
]

const cardBase: React.CSSProperties = {
  background: 'white',
  border: '1px solid #e5e7eb',
  borderRadius: 20,
  padding: 24,
}

export default function AgencySection() {
  return (
    <section style={{ background: '#f8f9fa', padding: '100px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ color: '#ff9900', fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
            Built for Agencies
          </div>
          <h2 style={{ fontSize: 42, fontWeight: 800, letterSpacing: -1, color: '#0f1111', marginBottom: 16 }}>
            Manage 5 sellers or 500
          </h2>
          <p style={{ color: '#565959', fontSize: 16, maxWidth: 560, margin: '0 auto' }}>
            Purpose-built for e-commerce consultancies and account management agencies.
          </p>
        </div>

        {/* Top hero row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 24, marginBottom: 24 }}>

          {/* Hero card */}
          <div style={{ background: '#131921', borderRadius: 24, padding: 32, border: '1px solid rgba(255,153,0,0.15)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 999, padding: '5px 14px', marginBottom: 20 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              <span style={{ color: '#fff', fontSize: 12, fontWeight: 600, letterSpacing: 0.3 }}>Multi-client operations center</span>
            </div>
            <h3 style={{ color: '#fff', fontSize: 30, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.5, maxWidth: 420, marginBottom: 14 }}>
              One workspace for every seller account.
            </h3>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, maxWidth: 480, marginBottom: 28 }}>
              Monitor marketplace health, manage teams, automate reports, and track alerts across Amazon, Flipkart, and Meesho — all from a centralized agency dashboard.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
              {[
                { label: 'Seller accounts', value: '500+', color: '#ff9900' },
                { label: 'Daily alerts', value: '12.4K', color: '#22c55e' },
                { label: 'Reports sent', value: '3.2K', color: '#3b82f6' },
                { label: 'Team members', value: '48', color: '#a855f7' },
              ].map(m => (
                <div key={m.label} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '14px 12px' }}>
                  <div style={{ color: m.color, fontWeight: 800, fontSize: 22, marginBottom: 4 }}>{m.value}</div>
                  <div style={{ color: '#94a3b8', fontSize: 11, lineHeight: 1.4 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Workflows card */}
            <div style={cardBase}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 14 }}>Automated workflows</div>
              {[
                { title: 'Daily sales summaries', sub: 'Scheduled at 8:00 AM', color: '#3b82f6' },
                { title: 'Hijack monitoring', sub: '24×7 real-time tracking', color: '#ef4444' },
                { title: 'Low stock warnings', sub: 'Threshold-based alerts', color: '#f59e0b' },
              ].map((item, i, arr) => (
                <div key={item.title} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, marginBottom: i < arr.length - 1 ? 12 : 0, borderBottom: i < arr.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0f1111', marginBottom: 2 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Marketplace coverage card */}
            <div style={cardBase}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 14 }}>Marketplace coverage</div>
              {[
                { name: 'Amazon India', sellers: '212 sellers', color: '#ff9900', pct: '82%' },
                { name: 'Flipkart', sellers: '184 sellers', color: '#2874f0', pct: '68%' },
                { name: 'Meesho', sellers: '104 sellers', color: '#a855f7', pct: '44%' },
              ].map((mp, i, arr) => (
                <div key={mp.name} style={{ marginBottom: i < arr.length - 1 ? 14 : 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#0f1111' }}>{mp.name}</span>
                    <span style={{ fontSize: 12, color: '#666' }}>{mp.sellers}</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 999, background: '#f3f4f6', overflow: 'hidden' }}>
                    <div style={{ width: mp.pct, height: '100%', borderRadius: 999, background: mp.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 4-card row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>

          {/* Card 1 — Seller list */}
          <div style={cardBase}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 16 }}>Active sellers</div>
            {SELLERS.map((s, i) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: i < SELLERS.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                <div style={{ width: 30, height: 30, background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10, color: '#565959', flexShrink: 0 }}>
                  {s.id}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 12, color: '#0f1111', marginBottom: 3 }}>{s.name}</div>
                  <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                    {s.mps.map(mp => (
                      <span key={mp} style={{ background: MP_COLORS[mp] + '20', color: MP_COLORS[mp], borderRadius: 4, padding: '1px 5px', fontSize: 9, fontWeight: 700 }}>{mp}</span>
                    ))}
                  </div>
                </div>
                <span style={{ width: 7, height: 7, background: s.status === 'warn' ? '#f59e0b' : '#22c55e', borderRadius: '50%', flexShrink: 0 }} />
              </div>
            ))}
          </div>

          {/* Card 2 — Alert distribution */}
          <div style={cardBase}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 16 }}>Alert distribution</div>
            {ALERT_DATA.map(a => (
              <div key={a.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: '#0f1111', fontWeight: 500 }}>{a.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: a.color }}>{a.count}</span>
                </div>
                <div style={{ height: 8, background: '#f3f4f6', borderRadius: 5 }}>
                  <div style={{ height: 8, background: a.color, borderRadius: 5, width: `${(a.count / MAX_ALERT) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Card 3 — Team */}
          <div style={cardBase}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 16 }}>Team & access</div>
            {TEAM.map((m, i) => (
              <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < TEAM.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                <div style={{ width: 32, height: 32, background: m.color + '18', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10, color: m.color, flexShrink: 0 }}>
                  {m.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 12, color: '#0f1111' }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: '#888' }}>{m.role}</div>
                </div>
                <span style={{ fontSize: 11, color: '#565959', background: '#f3f4f6', borderRadius: 6, padding: '2px 7px', whiteSpace: 'nowrap' }}>{m.sellers} sellers</span>
              </div>
            ))}
          </div>

          {/* Card 4 — Schedules & logs */}
          <div style={cardBase}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ff9900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>Schedules & log</div>
            {SCHEDULES.map((sch, i) => (
              <div key={sch.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#0f1111', marginBottom: 4 }}>{sch.name}</div>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {DAY_LABELS.map((d, di) => (
                      <span key={di} style={{ width: 17, height: 17, borderRadius: 3, fontSize: 9, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: sch.days.includes(di) ? '#ff9900' : '#f3f4f6', color: sch.days.includes(di) ? '#131921' : '#bbb' }}>{d}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 3 }}>
                  {sch.channels.map((c, ci) => <span key={ci} style={{ width: 8, height: 8, background: c, borderRadius: '50%', display: 'inline-block' }} />)}
                </div>
              </div>
            ))}
            <div style={{ fontSize: 11, fontWeight: 700, color: '#888', margin: '10px 0 8px' }}>Recent deliveries</div>
            {LOGS.map((l, i) => (
              <div key={i} style={{ display: 'flex', gap: 7, alignItems: 'flex-start', marginBottom: 5 }}>
                <span style={{ width: 7, height: 7, background: l.dot, borderRadius: '50%', flexShrink: 0, marginTop: 3 }} />
                <span style={{ flex: 1, fontSize: 11, color: '#0f1111', lineHeight: 1.4 }}>{l.text}</span>
                <span style={{ fontSize: 10, color: '#888', whiteSpace: 'nowrap' }}>{l.time}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}