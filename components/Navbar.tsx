'use client'

export default function Navbar() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: '#131921',
        borderBottom: '3px solid #ff9900',
        width: '100%',
      }}
    >
      {/* INNER */}
      <div
        style={{
          width: '100%',
          padding: '0 24px', // 🔥 more breathing than 16px
          height: 64, // 🔥 slightly taller (feels premium)
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* LOGO */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/assets/ecomm-logo-2.png"
            alt="eCommNotify logo"
            style={{
              height: 50, // 🔥 slightly bigger
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        {/* LINKS */}
        <div
          className="hide-mobile"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 32, // 🔥 better spacing
            marginLeft: 'auto',
          }}
        >
          {[
            ['Marketplaces', '#marketplaces'],
            ['Notifications', '#notifications'],
            ['How It Works', '#how-it-works'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              style={{
                color: '#ccc',
                textDecoration: 'none',
                fontSize: 15, // 🔥 slightly bigger
                fontWeight: 600, // 🔥 stronger
                letterSpacing: 0.2,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = '#ff9900')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = '#ccc')
              }
            >
              {label}
            </a>
          ))}

          {/* CTA */}
          <a
            href="#contact"
            style={{
              background: '#ff9900',
              color: '#131921',
              padding: '10px 26px', // 🔥 bigger button
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 800,
              textDecoration: 'none',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = '#febd69')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = '#ff9900')
            }
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  )
}