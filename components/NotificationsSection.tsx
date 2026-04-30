'use client'
import { useState } from 'react'

const ALERTS = [
  {
    icon: '📊', title: 'Daily Sales', sub: 'Every morning', accent: '#ff9900',
    badge: 'DAILY',
  },
  {
    icon: '🛡️', title: 'Hijack Detection', sub: 'Real-time alert', accent: '#ef4444',
    badge: 'LIVE', ping: true,
  },
  {
    icon: '📦', title: 'Listing Health', sub: 'Daily digest', accent: '#f59e0b',
    badge: 'DAILY',
  },
  {
    icon: '⚠️', title: 'Policy Warnings', sub: 'On detection', accent: '#a855f7',
    badge: 'INSTANT',
  },
  {
    icon: '⭐', title: 'Reviews', sub: 'Instant notify', accent: '#3b82f6',
    badge: 'INSTANT',
  },
  {
    icon: '📨', title: 'Review Requests', sub: 'Auto-send', accent: '#22c55e',
    badge: 'AUTO',
  },
  {
    icon: '📉', title: 'Sales Drop', sub: 'Threshold alert', accent: '#06b6d4',
    badge: 'ALERT',
  },
]

function AlertContent({ index }: { index: number }) {
  const Bar = ({ pct, color, label }: { pct: number; color: string; label: string }) => (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
        <span style={{ fontSize: 12, color: '#565959' }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color }}>{pct}%</span>
      </div>
      <div style={{ height: 8, background: '#f3f4f6', borderRadius: 4 }}>
        <div style={{ height: 8, background: color, borderRadius: 4, width: `${pct}%`, transition: 'width 0.5s ease' }} />
      </div>
    </div>
  )

  if (index === 0) return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { v: '48', l: 'Orders', c: '#0f1111' },
          { v: '₹51K', l: 'Revenue', c: '#ff9900', bg: 'rgba(255,153,0,0.08)' },
          { v: '3', l: 'Returns', c: '#ef4444' },
          { v: '₹18K', l: 'Pending', c: '#22c55e', bg: 'rgba(34,197,94,0.08)' },
        ].map(s => (
          <div key={s.l} style={{ background: s.bg || '#f9fafb', borderRadius: 10, padding: '12px', border: '1px solid #e5e7eb' }}>
            <div style={{ fontWeight: 800, fontSize: 22, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#565959', marginBottom: 10 }}>Sales by Marketplace</div>
      <Bar pct={58} color="#ff9900" label="Amazon" />
      <Bar pct={42} color="#2874f0" label="Flipkart" />
      <Bar pct={20} color="#a855f7" label="Meesho" />
    </div>
  )

  if (index === 1) return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, padding: '14px 16px', marginBottom: 20 }}>
        <div style={{ color: '#ef4444', fontWeight: 700, fontSize: 14 }}>🚨 Buy Box Hijacked</div>
        <div style={{ color: '#565959', fontSize: 13, marginTop: 4 }}>Competitor undercut by ₹45 · 2 ASINs affected</div>
      </div>
      <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f9fafb' }}>
              {['ASIN', 'Your Price', 'Competitor', 'Δ'].map(h => (
                <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 700, color: '#565959', borderBottom: '1px solid #e5e7eb' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { asin: 'B08N5T3X1A', yours: '₹1,299', comp: '₹1,254', delta: '-₹45' },
              { asin: 'B09K2LP8FR', yours: '₹899', comp: '₹872', delta: '-₹27' },
            ].map(r => (
              <tr key={r.asin} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: 12 }}>{r.asin}</td>
                <td style={{ padding: '10px 12px' }}>{r.yours}</td>
                <td style={{ padding: '10px 12px', color: '#ef4444', fontWeight: 600 }}>{r.comp}</td>
                <td style={{ padding: '10px 12px', color: '#ef4444', fontWeight: 700 }}>{r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  if (index === 2) return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 20 }}>
        {[
          { v: '215', l: 'Total', c: '#0f1111' },
          { v: '181', l: 'Active', c: '#22c55e' },
          { v: '4', l: 'OOS', c: '#ef4444' },
          { v: '7', l: 'Low Stock', c: '#f59e0b' },
        ].map(s => (
          <div key={s.l} style={{ background: '#f9fafb', borderRadius: 10, padding: 10, border: '1px solid #e5e7eb', textAlign: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: 20, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: '#888' }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '12px 16px' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 12, color: '#ef4444', lineHeight: 1.8 }}>
          OUT OF STOCK ASINs:<br />
          B08N5T3X1A · Wireless Earbuds<br />
          B09K2LP8FR · Phone Case Set<br />
          B07X4RD2MN · LED Strip Pack<br />
          B0BXPQ49NK · Foam Roller
        </div>
      </div>
    </div>
  )

  if (index === 3) return (
    <div style={{ padding: '20px 24px' }}>
      {[
        { icon: '🚨', title: 'Suppressed Listing', desc: 'B08N5T3X1A suppressed — missing required attribute', color: '#ef4444' },
        { icon: '⚠️', title: 'High Return Rate', desc: 'Category: Electronics · 12.4% return rate (threshold: 10%)', color: '#f59e0b' },
        { icon: '📋', title: 'Stranded Inventory', desc: '6 units stranded in FBA · Action required within 7 days', color: '#a855f7' },
      ].map(w => (
        <div key={w.title} style={{ background: 'white', border: `1px solid ${w.color}30`, borderLeft: `4px solid ${w.color}`, borderRadius: 10, padding: '14px 16px', marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: '#0f1111', marginBottom: 4 }}>{w.icon} {w.title}</div>
          <div style={{ fontSize: 13, color: '#565959' }}>{w.desc}</div>
        </div>
      ))}
    </div>
  )

  if (index === 4) return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#3b82f6' }}>4.3</div>
          <div style={{ color: '#f59e0b', fontSize: 18 }}>★★★★☆</div>
          <div style={{ fontSize: 11, color: '#888' }}>Avg Rating</div>
        </div>
        <div style={{ flex: 1 }}>
          {[5,4,3,2,1].map((star, i) => {
            const pcts = [48,30,12,6,4]
            return (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: '#888', width: 10 }}>{star}</span>
                <span style={{ color: '#f59e0b', fontSize: 12 }}>★</span>
                <div style={{ flex: 1, height: 8, background: '#f3f4f6', borderRadius: 4 }}>
                  <div style={{ height: 8, background: '#3b82f6', borderRadius: 4, width: `${pcts[i]}%` }} />
                </div>
                <span style={{ fontSize: 11, color: '#888', width: 24 }}>{pcts[i]}%</span>
              </div>
            )
          })}
        </div>
      </div>
      <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '12px 14px' }}>
        <div style={{ color: '#ef4444', fontWeight: 700, fontSize: 13 }}>⭐ New 1-star review</div>
        <div style={{ color: '#565959', fontSize: 12, marginTop: 4 }}>"Product stopped working after 2 weeks" — 3 minutes ago</div>
      </div>
    </div>
  )

  if (index === 5) return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 20 }}>
        {[{ v: '31', l: 'Sent', c: '#22c55e' }, { v: '12', l: 'Not Eligible', c: '#888' }, { v: '5', l: 'Reviews Got', c: '#3b82f6' }].map(s => (
          <div key={s.l} style={{ background: '#f9fafb', borderRadius: 10, padding: 12, textAlign: 'center', border: '1px solid #e5e7eb' }}>
            <div style={{ fontWeight: 800, fontSize: 22, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: '#888' }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#565959', marginBottom: 10 }}>Compliance Checklist</div>
      {['Amazon ToS compliant', 'No incentivized reviews', 'Auto-throttle enabled', 'Opt-out honored'].map(c => (
        <div key={c} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
          <div style={{ width: 18, height: 18, background: '#22c55e', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>✓</span>
          </div>
          <span style={{ fontSize: 13, color: '#0f1111' }}>{c}</span>
        </div>
      ))}
    </div>
  )

  // Sales Drop
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
  const vals = [142,138,155,148,161,143,89]
  const maxV = 170
  return (
    <div style={{ padding: '20px 24px' }}>
      <div style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 10, padding: '12px 16px', marginBottom: 20 }}>
        <div style={{ color: '#06b6d4', fontWeight: 700, fontSize: 14 }}>📉 Sales Drop Detected</div>
        <div style={{ color: '#565959', fontSize: 13, marginTop: 4 }}>Sunday orders dropped 45% vs 7-day avg</div>
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 100, marginBottom: 4 }}>
        {vals.map((v, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div style={{ width: '100%', background: i === 6 ? '#ef4444' : '#06b6d4', borderRadius: '3px 3px 0 0', height: `${(v / maxV) * 100}%`, transition: 'height 0.5s ease' }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {days.map(d => <div key={d} style={{ flex: 1, textAlign: 'center', fontSize: 11, color: '#888' }}>{d}</div>)}
      </div>
    </div>
  )
}

export default function NotificationsSection() {
  const [selected, setSelected] = useState(0)

  return (
    <section id="notifications" style={{ background: 'white', padding: '100px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>

        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ color: '#ff9900', fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
            Notifications
          </div>
          <h2 style={{ fontSize: 42, fontWeight:800, letterSpacing: -1.5, color: '#0f1111', marginBottom: 16 }}>
            7 critical alerts, fully automated
          </h2>
          <p style={{ color: '#565959', fontSize: 16, maxWidth: 560, margin: '0 auto' }}>
            Every notification includes detailed ASIN-level data, actionable insights, and is delivered via your preferred channel.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 0, border: '1px solid #e5e7eb', borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }} className="stack-mobile">

          {/* Sidebar */}
          <div style={{ background: '#f9fafb', borderRight: '1px solid #e5e7eb' }}>
            {ALERTS.map((a, i) => (
              <div key={i} onClick={() => setSelected(i)} style={{
                padding: '14px 18px', cursor: 'pointer', borderBottom: '1px solid #e5e7eb',
                background: selected === i ? 'white' : 'transparent',
                borderLeft: selected === i ? `3px solid ${a.accent}` : '3px solid transparent',
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{a.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: '#0f1111', display: 'flex', alignItems: 'center', gap: 6 }}>
                      {a.title}
                      {a.ping && <span className="pulse-dot" style={{ width: 7, height: 7, background: '#ef4444', borderRadius: '50%', display: 'inline-block' }} />}
                    </div>
                    <div style={{ fontSize: 12, color: '#888' }}>{a.sub}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div style={{ background: 'white', display: 'flex', flexDirection: 'column' }}>
            {/* Top bar */}
            <div style={{ background: '#131921', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="pulse-dot" style={{ width: 8, height: 8, background: '#22c55e', borderRadius: '50%', display: 'inline-block' }} />
              <span style={{ color: 'white', fontWeight: 700, fontSize: 15, flex: 1 }}>{ALERTS[selected].title}</span>
              <span style={{ background: ALERTS[selected].accent, color: 'white', borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 700 }}>
                {ALERTS[selected].badge}
              </span>
              <span style={{ color: '#a0aec0', fontSize: 12 }}>eCommNotify</span>
            </div>

            {/* Content */}
            <div style={{ flex: 1, transition: 'opacity 0.2s' }}>
              <AlertContent index={selected} />
            </div>

            {/* Footer */}
            <div style={{ borderTop: '1px solid #e5e7eb', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#888', fontSize: 13 }}>Delivered via</span>
              {[
                { label: '✉️ Email', bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
                { label: '💬 WhatsApp', bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
                { label: '📱 SMS', bg: 'rgba(168,85,247,0.1)', color: '#a855f7' },
              ].map(ch => (
                <span key={ch.label} style={{ background: ch.bg, color: ch.color, borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
                  {ch.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
