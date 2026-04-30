'use client'

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 0 60px',
        background:
          'linear-gradient(180deg, #131921 0%, #232f3e 55%, #37475a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bottom Fade */}
      <div
        style={{
          content: '',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: 'linear-gradient(to bottom, transparent, #ffffff)',
          zIndex: 1,
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          width: '100%',
          margin: '0 auto',
          padding: '0 32px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          className="stack-mobile"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'center',
          }}
        >
          {/* LEFT */}
          <div>
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
                background: 'rgba(255, 153, 0, 0.15)',
                color: '#ff9900',
                border: '1px solid rgba(255, 153, 0, 0.3)',
                marginBottom: 28,
                letterSpacing: '0.3px',
              }}
            >
              <span
                className="pulse-dot"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#ff9900',
                  display: 'inline-block',
                }}
              />
              Multi-Marketplace Seller Intelligence
            </div>

            {/* Heading */}
            <h1
              style={{
                fontSize: 52,
                fontWeight: 900,
                letterSpacing: -2,
                lineHeight: 1.1,
                color: '#ffffff',
                marginBottom: 20,
              }}
            >
              One Dashboard.
              <br />
              <span style={{ color: '#ff9900' }}>
                Every Marketplace.
              </span>
              <br />
              Zero Surprises.
            </h1>

            {/* Paragraph */}
            <p
              style={{
                fontSize: 17,
                color: '#a0aec0',
                lineHeight: 1.8,
                marginBottom: 36,
                maxWidth: 480,
              }}
            >
              Connect Amazon, Flipkart & Meesho — get real-time alerts for
              hijacks, sales drops, listing issues, and policy warnings before
              they cost you money.
            </p>

            {/* Buttons */}
            <div
              style={{
                display: 'flex',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <a
                href="#contact"
                style={{
                  background: '#ff9900',
                  color: '#131921',
                  padding: '14px 32px',
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 700,
                  textDecoration: 'none',
                  transition: 'all 0.25s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                Get Started Free →
              </a>

              <a
                href="#notifications"
                style={{
                  background: 'transparent',
                  color: '#ffffff',
                  padding: '14px 32px',
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: '2px solid rgba(255,255,255,0.2)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                View All Notifications
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="hide-mobile"
            style={{
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div
              style={{
                position: 'relative',
                height: 460,
              }}
            >
              {/* AMAZON */}
              <div
                className="hero-float"
                style={{
                  position: 'absolute',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 16,
                  padding: 24,
                  width: 280,
                  top: 20,
                  left: 0,
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'rgba(255, 153, 0, 0.2)',
                      color: '#ff9900',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    A
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      Amazon India
                    </div>

                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        marginTop: 2,
                        color: '#48bb78',
                      }}
                    >
                      ● Connected
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: 16,
                  }}
                >
                  {[
                    ['103', 'Listings'],
                    ['₹24K', 'Today'],
                    ['12', 'Orders'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: '#fff',
                        }}
                      >
                        {value}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: 'rgba(255,255,255,0.5)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FLIPKART */}
              <div
                className="hero-float"
                style={{
                  position: 'absolute',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 16,
                  padding: 24,
                  width: 280,
                  top: 140,
                  left: 160,
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'rgba(40, 116, 240, 0.2)',
                      color: '#2874f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    F
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      Flipkart
                    </div>

                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        marginTop: 2,
                        color: '#48bb78',
                      }}
                    >
                      ● Connected
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  {[
                    ['67', 'Listings'],
                    ['₹18K', 'Today'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: '#fff',
                        }}
                      >
                        {value}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: 'rgba(255,255,255,0.5)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MEESHO */}
              <div
                className="hero-float"
                style={{
                  position: 'absolute',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 16,
                  padding: 24,
                  width: 280,
                  top: 260,
                  left: 40,
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'rgba(109, 32, 119, 0.2)',
                      color: '#a855f7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    M
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      Meesho
                    </div>

                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        marginTop: 2,
                        color: '#48bb78',
                      }}
                    >
                      ● Connected
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  {[
                    ['45', 'Listings'],
                    ['₹9K', 'Today'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: '#fff',
                        }}
                      >
                        {value}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: 'rgba(255,255,255,0.5)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NOTIFICATION 1 */}
              <div
                style={{
                  position: 'absolute',
                  top: 60,
                  right: -20,
                  zIndex: 4,
                  background: '#fff',
                  borderRadius: 12,
                  padding: '16px 20px',
                  width: 240,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  borderLeft: '4px solid #ff9900',
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#ff9900',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  🛡️ Hijack Alert
                </div>

                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#0f1111',
                    marginTop: 4,
                  }}
                >
                  Buy Box lost on 2 ASINs
                </div>

                <div
                  style={{
                    fontSize: 11,
                    color: '#565959',
                    marginTop: 4,
                    lineHeight: 1.5,
                  }}
                >
                  Competitor undercut your price by ₹45 on B0G6ZXW...
                </div>

                <div
                  style={{
                    fontSize: 10,
                    color: '#888',
                    marginTop: 8,
                  }}
                >
                  Just now · Amazon India
                </div>
              </div>

              {/* NOTIFICATION 2 */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 40,
                  right: 10,
                  zIndex: 4,
                  background: '#fff',
                  borderRadius: 12,
                  padding: '14px 18px',
                  width: 220,
                  boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                  borderLeft: '4px solid #ef4444',
                  opacity: 0.9,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#ef4444',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  📦 Low Stock
                </div>

                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#0f1111',
                    marginTop: 4,
                  }}
                >
                  3 products below threshold
                </div>

                <div
                  style={{
                    fontSize: 10,
                    color: '#888',
                    marginTop: 6,
                  }}
                >
                  2 min ago · Flipkart
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}