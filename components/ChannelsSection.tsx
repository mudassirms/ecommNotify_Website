'use client'

const channels = [
  {
    title: 'Email',
    color: '#2874f0',
    bg: 'rgba(40,116,240,0.08)',
    description:
      'Rich HTML reports with detailed insights, tables, and attachments for deep analysis.',
    features: [
      'HTML reports',
      'Multiple recipients',
      'Attachments',
      'Scheduled & instant',
    ],
    icon: (
      <svg width="28" height="28" fill="none" stroke="#2874f0" strokeWidth="2">
        <rect x="3" y="6" width="22" height="14" rx="2" />
        <path d="M3 7l11 7 11-7" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.08)',
    description:
      'Real-time alerts delivered instantly with high visibility and engagement.',
    features: [
      'Instant delivery',
      'Read receipts',
      'Business API',
      'Mobile-first',
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="#22c55e">
        <path d="M16 .4C7.4.4.4 7.3.4 16c0 2.8.7 5.5 2.1 7.9L0 32l8.3-2.2c2.3 1.3 4.9 2 7.7 2 8.6 0 15.6-6.9 15.6-15.6C31.6 7.3 24.6.4 16 .4zm0 28.4c-2.4 0-4.7-.6-6.7-1.9l-.5-.3-4.9 1.3 1.3-4.8-.3-.5C3.6 20.7 3 18.4 3 16 3 9.4 9.4 3 16 3s13 6.4 13 13-6.4 12.8-13 12.8zm7.3-9.6c-.4-.2-2.5-1.2-2.9-1.4-.4-.1-.6-.2-.9.2-.3.4-1 1.4-1.2 1.7-.2.2-.4.3-.8.1-2.3-1.1-3.8-2-5.3-4.5-.4-.6.4-.6 1.1-2 .1-.2.1-.5 0-.7-.1-.2-.9-2.2-1.2-3-.3-.8-.6-.7-.9-.7h-.7c-.2 0-.6.1-.9.5s-1.2 1.2-1.2 2.9c0 1.7 1.2 3.3 1.4 3.5.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.2 1.5.2 2.1.1.6-.1 2.5-1 2.8-2 .3-1 .3-1.9.2-2.1-.1-.2-.3-.3-.7-.5z" />
      </svg>
    ),
  },
  {
    title: 'SMS',
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.08)',
    description:
      'Reliable critical alerts that work even without internet connectivity.',
    features: [
      'No internet needed',
      'High open rate',
      'Instant reach',
      'Critical alerts',
    ],
    icon: (
      <svg width="28" height="28" fill="none" stroke="#a855f7" strokeWidth="2">
        <path d="M21 15a4 4 0 01-4 4H7l-4 4V7a4 4 0 014-4h10a4 4 0 014 4z" />
        <path d="M17 8h.01M13 8h.01M9 8h.01" />
      </svg>
    ),
  },
]

export function ChannelsSection() {
  return (
    <section
      style={{
        background: '#f6f8fa',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 320,
          height: 320,
          background: 'rgba(255,153,0,0.08)',
          filter: 'blur(80px)',
          borderRadius: '50%',
        }}
      />

      <div
        style={{
          maxWidth: 1150,
          margin: '0 auto',
          padding: '0 24px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 64,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#ff9900',
              textTransform: 'uppercase',
              letterSpacing: 2,
              marginBottom: 14,
            }}
          >
            Delivery Channels
          </div>

          <h2
            style={{
              fontSize: 'clamp(34px, 5vw, 48px)',
              fontWeight: 800,
              letterSpacing: -1.5,
              lineHeight: 1.15,
              color: '#131921',
              marginBottom: 18,
            }}
          >
            Alerts where your team works
          </h2>

          <p
            style={{
              fontSize: 16,
              color: '#565959',
              maxWidth: 620,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Send notifications across Email, WhatsApp, and SMS with real-time
            delivery and marketplace-specific intelligence.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 28,
          }}
        >
          {channels.map((ch) => (
            <div
              key={ch.title}
              className="channel-card"
              style={{
                background: '#ffffff',
                borderRadius: 22,
                padding: 32,
                border: '1px solid #e3e6e6',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 4px 18px rgba(15,17,17,0.04)',
              }}
            >
              {/* Top accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: ch.color,
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: ch.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 22,
                }}
              >
                {ch.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  color: '#131921',
                  fontSize: 24,
                  fontWeight: 800,
                  marginBottom: 10,
                  letterSpacing: '-0.5px',
                }}
              >
                {ch.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: '#565959',
                  fontSize: 15,
                  lineHeight: 1.8,
                  marginBottom: 24,
                }}
              >
                {ch.description}
              </p>

              {/* Features */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {ch.features.map((f) => (
                  <div
                    key={f}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: ch.color,
                        flexShrink: 0,
                      }}
                    />

                    <span
                      style={{
                        color: '#232f3e',
                        fontSize: 14,
                        fontWeight: 500,
                      }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .channel-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255, 153, 0, 0.25);
          box-shadow: 0 20px 40px rgba(15, 17, 17, 0.08);
        }
      `}</style>
    </section>
  )
}