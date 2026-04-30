'use client'

export default function EmailPreview() {
  return (
    <>
      <style>{`
        .email-preview-section {
          padding: 100px 0;
        }
        .email-preview-section .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          text-align: center;
        }
        .section-label {
          font-size: 13px;
          font-weight: 700;
          color: #ff9900;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }
        .section-title {
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1.2;
          margin-bottom: 16px;
          color: #0f1111;
        }
        .section-desc {
          font-size: 16px;
          color: #565959;
          max-width: 560px;
          line-height: 1.7;
          margin: 0 auto;
        }

        /* ── EMAIL MOCKUP ── */
        .email-mockup {
          max-width: 560px;
          margin: 48px auto 0;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.13);
          border: 1px solid #e5e7eb;
          text-align: left;
        }

        /* browser bar */
        .em-bar {
          background: #1a1a1a;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .em-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        /* email header */
        .em-header {
          background: linear-gradient(135deg, #131921 0%, #232f3e 100%);
          padding: 24px 28px 20px;
        }
        .em-brand {
          font-size: 13px;
          font-weight: 700;
          color: #ff9900;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        .em-title {
          font-size: 20px;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.4px;
        }

        /* email body */
        .em-body {
          background: #ffffff;
          padding: 24px 28px;
        }
        .em-stat-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 16px;
        }
        .em-stat {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 14px 8px;
          text-align: center;
        }
        .em-stat.highlight {
          background: rgba(255,153,0,0.08);
          border-color: rgba(255,153,0,0.25);
        }
        .em-stat .val {
          font-size: 26px;
          font-weight: 800;
          color: #0f1111;
          line-height: 1;
        }
        .em-stat.highlight .val {
          color: #ff9900;
        }
        .em-stat .lbl {
          font-size: 12px;
          color: #888;
          margin-top: 4px;
        }

        /* email footer */
        .em-footer {
          background: #f9fafb;
          border-top: 1px solid #f3f4f6;
          padding: 14px 28px;
          font-size: 12px;
          color: #888;
          text-align: center;
          line-height: 1.6;
        }
      `}</style>

      <section className="email-preview-section">
        <div className="container">
          <div className="section-label">Email Reports</div>
          <div className="section-title">Beautifully formatted, instantly actionable</div>
          <p className="section-desc">
            Every notification arrives as a clean, data-rich email — not a wall of text. Scan in seconds, act in minutes.
          </p>

          <div className="email-mockup">
            {/* Browser bar */}
            <div className="em-bar">
              <div className="em-dot" style={{ background: '#ff5f57' }} />
              <div className="em-dot" style={{ background: '#ffbd2e' }} />
              <div className="em-dot" style={{ background: '#28c940' }} />
            </div>

            {/* Email header */}
            <div className="em-header">
              <div className="em-brand">eCommNotify</div>
              <div className="em-title">Product Listing Report</div>
            </div>

            {/* Email body */}
            <div className="em-body">
              <p style={{ fontSize: 13, color: '#565959', marginBottom: 16 }}>
                Hello <strong>Kaka Light &amp; Sons</strong>, here is your listing status for <strong>24 Apr 2026</strong>
              </p>

              <div className="em-stat-row">
                <div className="em-stat"><div className="val">103</div><div className="lbl">Total</div></div>
                <div className="em-stat highlight"><div className="val">81</div><div className="lbl">Active</div></div>
                <div className="em-stat"><div className="val">22</div><div className="lbl">Inactive</div></div>
                <div className="em-stat"><div className="val">0</div><div className="lbl">Draft</div></div>
              </div>

              {/* OOS alert */}
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', marginTop: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Out of Stock (4)
                </div>
                <div style={{ fontSize: 12, color: '#b91c1c', marginTop: 6, fontFamily: 'monospace' }}>
                  B08CH55VFP · B08PNQV7DQ · B07TY3PF1B · B0DVCBVS5S
                </div>
              </div>
            </div>

            {/* Email footer */}
            <div className="em-footer">
              Automated report from eCommNotify · A product by Loombiz Consultants Pvt Ltd
            </div>
          </div>
        </div>
      </section>
    </>
  )
}