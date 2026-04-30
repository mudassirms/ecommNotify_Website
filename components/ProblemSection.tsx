'use client'

export default function ProblemSection() {
  return (
    <>
      <style>{`
        @keyframes wobble-a {
          0%,100% { transform: rotate(-8deg); }
          50% { transform: rotate(-11deg) translateY(-4px); }
        }
        @keyframes wobble-b {
          0%,100% { transform: rotate(7deg); }
          50% { transform: rotate(10deg) translateY(-5px); }
        }
        @keyframes wobble-c {
          0%,100% { transform: rotate(5deg); }
          50% { transform: rotate(7deg) translateY(-3px); }
        }
        @keyframes wobble-d {
          0%,100% { transform: rotate(-6deg); }
          50% { transform: rotate(-9deg) translateY(-4px); }
        }
        @keyframes sweat-anim {
          0%,100% { opacity:0; transform:translateY(0); }
          40% { opacity:0.9; }
          80% { opacity:0; transform:translateY(14px); }
        }
        @keyframes pulse-dot {
          0%,100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .wobble-a { animation: wobble-a 3.2s ease-in-out infinite; }
        .wobble-b { animation: wobble-b 2.8s ease-in-out infinite 0.4s; }
        .wobble-c { animation: wobble-c 3.5s ease-in-out infinite 0.8s; }
        .wobble-d { animation: wobble-d 3s ease-in-out infinite 1.2s; }
        .sweat-a { animation: sweat-anim 2.5s ease-in-out infinite; }
        .sweat-b { animation: sweat-anim 2.5s ease-in-out infinite 0.8s; }
        .pulse-dot { animation: pulse-dot 2s infinite; }
        .problem-scene {
          position: relative;
          max-width: 780px;
          margin: 0 auto;
          height: 400px;
        }
        .tab-card {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e5e5e5;
          padding: 14px 18px;
          box-shadow: 0 6px 24px rgba(0,0,0,0.07);
        }
        .problem-solution-row {
          display: flex;
          align-items: center;
          gap: 48px;
          margin-top: 48px;
          flex-wrap: wrap;
        }
        @media (max-width: 900px) {
          .problem-scene {
            height: 460px !important;
          }
          .problem-scene .tab-card {
            transform: none !important;
            animation: none !important;
          }
          .problem-solution-row {
            flex-direction: column !important;
          }
        }
           section { padding: 100px 0; }
    .section-label { font-size: 13px; font-weight: 700; color: var(--amazon-orange); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px; }
    .section-title { font-size: clamp(32px, 4vw, 44px); font-weight: 800; letter-spacing: -1px; line-height: 1.2; margin-bottom: 16px; color: var(--text-primary); }
    .section-desc { font-size: 16px; color: var(--text-secondary); max-width: 560px; line-height: 1.7; }

      `}</style>

      <section style={{ padding: '100px 0 80px', background: 'linear-gradient(180deg, #fff 0%, var(--amazon-bg) 100%)', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-label">The Problem</div>
            <div className="section-title">Every morning feels like this</div>
            <p className="section-desc" style={{ margin: '0 auto' }}>Juggling four portals, four logins, four dashboards — while alerts pile up and problems go unnoticed.</p>
          </div>

          <div className="problem-scene" style={{ position: 'relative', maxWidth: 780, margin: '0 auto', height: 400 }}>

            {/* Amazon tab — top left */}
            <div className="tab-card wobble-a" style={{ position: 'absolute', top: 18, left: 0, transform: 'rotate(-8deg)', background: '#fff', borderRadius: 14, border: '1px solid #e5e5e5', borderTop: '3px solid #ff9900', padding: '14px 18px', width: 152, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#ff9900', flexShrink: 0 }}></div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0f1111' }}>Amazon India</span>
              </div>
              <div style={{ fontSize: 9, color: '#888', fontFamily: 'monospace', marginBottom: 10 }}>sellercentral.in</div>
              <div style={{ display: 'flex', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#0f1111', lineHeight: 1 }}>103</div>
                  <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>listings</div>
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#ef4444', lineHeight: 1 }}>4</div>
                  <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>OOS</div>
                </div>
              </div>
            </div>

            {/* Flipkart tab — top right */}
            <div className="tab-card wobble-b" style={{ position: 'absolute', top: 8, right: 0, transform: 'rotate(7deg)', background: '#fff', borderRadius: 14, border: '1px solid #e5e5e5', borderTop: '3px solid #2874f0', padding: '14px 18px', width: 148, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#2874f0', flexShrink: 0 }}></div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0f1111' }}>Flipkart</span>
              </div>
              <div style={{ fontSize: 9, color: '#888', fontFamily: 'monospace', marginBottom: 10 }}>seller.flipkart.com</div>
              <div style={{ display: 'flex', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#0f1111', lineHeight: 1 }}>67</div>
                  <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>listings</div>
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#ef4444', lineHeight: 1 }}>2</div>
                  <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>alerts</div>
                </div>
              </div>
            </div>

            {/* Meesho tab — bottom left */}
            <div className="tab-card wobble-c" style={{ position: 'absolute', bottom: 108, left: 14, transform: 'rotate(5deg)', background: '#fff', borderRadius: 14, border: '1px solid #e5e5e5', borderTop: '3px solid #a855f7', padding: '14px 18px', width: 140, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#a855f7', flexShrink: 0 }}></div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0f1111' }}>Meesho</span>
              </div>
              <div style={{ fontSize: 9, color: '#888', fontFamily: 'monospace', marginBottom: 10 }}>supplier.meesho.com</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#0f1111', lineHeight: 1 }}>45</div>
                <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>catalog items</div>
              </div>
            </div>

            {/* Shopify tab — bottom right */}
            <div className="tab-card wobble-d" style={{ position: 'absolute', bottom: 92, right: 8, transform: 'rotate(-6deg)', background: '#fff', borderRadius: 14, border: '1px solid #e5e5e5', borderTop: '3px solid #96bf48', padding: '14px 18px', width: 142, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#96bf48', flexShrink: 0 }}></div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0f1111' }}>Shopify</span>
              </div>
              <div style={{ fontSize: 9, color: '#888', fontFamily: 'monospace', marginBottom: 10 }}>admin.shopify.com</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#0f1111', lineHeight: 1 }}>31</div>
                <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>products</div>
              </div>
            </div>

            {/* Time wasted badge */}
            <div style={{ position: 'absolute', top: 130, left: 28, background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '10px 16px', zIndex: 5, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 2 }}>time wasted</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#ef4444', lineHeight: 1.1 }}>2 hrs</div>
              <div style={{ fontSize: 10, color: '#565959', marginTop: 2 }}>daily tab-switching</div>
            </div>

            {/* Clock badge */}
            <div style={{ position: 'absolute', top: 140, right: 20, background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '10px 16px', zIndex: 5, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 2 }}>every morning</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0f1111', lineHeight: 1.1 }}>9:00 AM</div>
              <div style={{ fontSize: 10, color: '#ef4444', fontWeight: 700, marginTop: 2 }}>still checking tabs</div>
            </div>

            {/* Desk */}
            <div style={{ position: 'absolute', bottom: 48, left: 30, right: 30, height: 3, background: '#c8c2b6', borderRadius: 2 }}></div>
            <div style={{ position: 'absolute', bottom: 30, left: 24, right: 24, height: 20, background: '#e8e3d8', borderRadius: 6, border: '1px solid #d5cfc3' }}></div>

            {/* Person SVG — exact copy from HTML */}
            <svg width="180" height="245" viewBox="0 0 180 245" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
              <rect x="66" y="162" width="48" height="76" rx="9" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.8"/>
              <rect x="50" y="196" width="80" height="18" rx="6" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.8"/>
              <line x1="56" y1="214" x2="46" y2="242" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round"/>
              <line x1="124" y1="214" x2="134" y2="242" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round"/>
              <rect x="50" y="134" width="80" height="74" rx="16" fill="#374151" stroke="#1f2937" strokeWidth="0.5"/>
              <rect x="12" y="132" width="52" height="18" rx="9" fill="#374151" stroke="#1f2937" strokeWidth="0.5"/>
              <rect x="116" y="132" width="52" height="18" rx="9" fill="#374151" stroke="#1f2937" strokeWidth="0.5"/>
              <rect x="78" y="120" width="24" height="22" rx="7" fill="#fde68a" stroke="#d97706" strokeWidth="0.5"/>
              <ellipse cx="90" cy="96" rx="35" ry="37" fill="#fde68a" stroke="#d97706" strokeWidth="0.8"/>
              <ellipse cx="90" cy="63" rx="35" ry="15" fill="#1f2937"/>
              <rect x="55" y="61" width="12" height="22" rx="6" fill="#1f2937"/>
              <rect x="113" y="61" width="12" height="22" rx="6" fill="#1f2937"/>
              <ellipse cx="76" cy="97" rx="8" ry="5.5" fill="white"/>
              <ellipse cx="76" cy="98.5" rx="5" ry="3.5" fill="#1f2937"/>
              <rect x="68" y="92" width="16" height="8" rx="3" fill="#fde68a"/>
              <ellipse cx="104" cy="97" rx="8" ry="5.5" fill="white"/>
              <ellipse cx="104" cy="98.5" rx="5" ry="3.5" fill="#1f2937"/>
              <rect x="96" y="92" width="16" height="8" rx="3" fill="#fde68a"/>
              <line x1="67" y1="85" x2="81" y2="89" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="99" y1="89" x2="113" y2="85" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M 76 116 Q 90 110 104 116" fill="none" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round"/>
              <ellipse cx="68" cy="106" rx="10" ry="6" fill="#fca5a5" opacity="0.3"/>
              <ellipse cx="112" cy="106" rx="10" ry="6" fill="#fca5a5" opacity="0.3"/>
              <ellipse cx="120" cy="82" rx="5.5" ry="8" fill="#93c5fd" opacity="0.85" className="sweat-a"/>
              <ellipse cx="130" cy="97" rx="4.5" ry="6.5" fill="#93c5fd" opacity="0.7" className="sweat-b"/>
              <line x1="130" y1="72" x2="143" y2="65" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
              <line x1="135" y1="86" x2="149" y2="83" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.75"/>
              <line x1="134" y1="100" x2="148" y2="102" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.65"/>
              <circle cx="152" cy="55" r="5" fill="white" stroke="#e5e5e5" strokeWidth="0.8" opacity="0.9"/>
              <circle cx="163" cy="45" r="8" fill="white" stroke="#e5e5e5" strokeWidth="0.8" opacity="0.95"/>
              <circle cx="148" cy="38" r="14" fill="white" stroke="#e5e5e5" strokeWidth="0.8"/>
              <text x="148" y="44" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ef4444" fontFamily="Inter, sans-serif">?</text>
            </svg>
          </div>

          {/* Pain tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 40 }}>
            <span style={{ fontSize: 12, fontWeight: 700, padding: '8px 18px', borderRadius: 20, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' }}>⏱️ 2 hours wasted every morning</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: '8px 18px', borderRadius: 20, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' }}>🚨 Hijacks spotted too late</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: '8px 18px', borderRadius: 20, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' }}>📉 Stockouts tank rankings</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: '8px 18px', borderRadius: 20, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' }}>🔐 4 separate logins daily</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: '8px 18px', borderRadius: 20, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' }}>🔔 Alerts buried in portals</span>
          </div>

          {/* Transition arrow */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 56 }}>
            <div style={{ width: 2, height: 36, background: 'linear-gradient(to bottom, #e5e5e5, var(--amazon-orange))' }}></div>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--amazon-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: 'var(--amazon-dark)', boxShadow: '0 8px 32px rgba(255,153,0,0.3)' }}>FIX</div>
            <div style={{ width: 2, height: 36, background: 'linear-gradient(to bottom, var(--amazon-orange), #22c55e)' }}></div>
          </div>

          {/* Solution row */}
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="problem-solution-row" style={{ display: 'flex', alignItems: 'center', gap: 48, marginTop: 48, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <h3 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.5px', marginBottom: 16, color: 'var(--text-primary)' }}>
                One platform. Every marketplace. <span style={{ color: 'var(--amazon-orange)' }}>Automated.</span>
              </h3>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>
                Connect all your seller accounts in eCommNotify. We monitor your listings, orders, Buy Box, reviews, and policies across every marketplace — and alert you instantly when something needs attention.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '7px 16px', borderRadius: 8, background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>✅ All marketplaces in one view</span>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '7px 16px', borderRadius: 8, background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>✅ Real-time alerts</span>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '7px 16px', borderRadius: 8, background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>✅ Zero manual checking</span>
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ background: 'var(--amazon-dark)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--amazon-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: 'var(--amazon-dark)' }}>eN</div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>eCommNotify Dashboard</span>
                  <span style={{ marginLeft: 'auto', fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Live</span>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} className="pulse-dot"></span>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                    <div style={{ flex: 1, background: 'rgba(255,153,0,0.1)', border: '1px solid rgba(255,153,0,0.2)', borderRadius: 8, padding: 10, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#ff9900' }}>103</div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Amazon</div>
                    </div>
                    <div style={{ flex: 1, background: 'rgba(40,116,240,0.1)', border: '1px solid rgba(40,116,240,0.2)', borderRadius: 8, padding: 10, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#4d9fff' }}>67</div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Flipkart</div>
                    </div>
                    <div style={{ flex: 1, background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)', borderRadius: 8, padding: 10, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#a855f7' }}>45</div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Meesho</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '10px 12px', marginBottom: 6 }}>
                    <span style={{ fontSize: 14 }}>🛡️</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>All 103 ASINs safe</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Hijack scan · 2 min ago</div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: '#22c55e', background: 'rgba(34,197,94,0.1)', padding: '2px 8px', borderRadius: 4 }}>SAFE</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '10px 12px', marginBottom: 6 }}>
                    <span style={{ fontSize: 14 }}>📊</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>₹24,580 revenue today</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Daily sales · 9:00 AM</div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: '#ff9900', background: 'rgba(255,153,0,0.1)', padding: '2px 8px', borderRadius: 4 }}>12 orders</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 8, padding: '10px 12px' }}>
                    <span style={{ fontSize: 14 }}>⚠️</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#fca5a5' }}>3 products low stock</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Listing check · 5 min ago</div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: '#ef4444', background: 'rgba(239,68,68,0.1)', padding: '2px 8px', borderRadius: 4 }}>ACTION</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
    </>
  )
}