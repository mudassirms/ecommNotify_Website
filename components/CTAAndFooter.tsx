'use client'

export function CTASection() {
  return (
    <section
      id="contact"
      style={{
        textAlign: 'center',
        padding: '100px 24px',
        background: 'linear-gradient(180deg, #fff 0%, #fff8f0 100%)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            color: '#ff9900',
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: 2,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Get Started
        </div>

        <h2
          style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 900,
            letterSpacing: -1.5,
            marginBottom: 16,
          }}
        >
          Stop losing sales to
          <br />
          things you didn&apos;t know about
        </h2>

        <p
          style={{
            fontSize: 17,
            color: '#565959',
            marginBottom: 36,
            maxWidth: 480,
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.7,
          }}
        >
          Join agencies and sellers across India who trust eCommNotify to watch
          their business 24/7.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {/* Email Button */}
          <a
            href="mailto:connect@loombiz.com"
            style={{
              background: '#ff9900',
              color: '#131921',
              padding: '16px 28px',
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 15,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e68900'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ff9900'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            📧 info@loombiz.com
          </a>

          {/* Phone Button */}
          <a
            href="tel:+919206397885"
            style={{
              background: '#131921',
              color: '#fff',
              padding: '16px 28px',
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 15,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#232f3e'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#131921'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            📞 +91 9206397885
          </a>
        </div>

        <p style={{ marginTop: 20, fontSize: 13, color: '#888' }}>
          No credit card required · Free setup · Cancel anytime
        </p>

        <p style={{ marginTop: 40, fontSize: 12, color: '#aaa' }}>
          A product by{' '}
          <strong style={{ color: '#565959' }}>
            Loombiz
          </strong>
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer
      style={{
        background: '#131921',
        padding: '40px 0',
        color: 'rgba(255,255,255,0.5)',
        borderTop: '3px solid #ff9900',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 ',
          padding: '0 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        {/* LEFT — Logo + Text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start', // ensures left alignment
            gap: 6,
            marginRight: 'auto', // pushes it to left edge
          }}
        >
          <img
            src="/assets/ecomm-logo-2.png"
            alt="eCommNotify logo"
            style={{
              height: 48,
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />

          <span style={{ fontSize: 12 }}>
            A product by{' '}
            <strong style={{ color: 'rgba(255,255,255,0.7)' }}>
              Loombiz Consultants Pvt Ltd
            </strong>
          </span>
        </div>

        {/* CENTER — Links */}
        <div style={{ display: 'flex', marginLeft: 'auto', gap: 24 }}>
          {[
            { label: 'info@loombiz.com', href: 'mailto:info@loombiz.com' },
            { label: '+91 9206397885', href: 'tel:+919206397885' },
            { label: 'loombiz.com', href: 'https://www.loombiz.com', target: '_blank' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.target}
              rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
              style={{
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                fontSize: 13,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ff9900')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/*  · © 2026" */}
        <div style={{ fontSize: 12 }}>
          {' '} © 2026 All rights reserved.
        </div>
      </div>
    </footer>
  )
}