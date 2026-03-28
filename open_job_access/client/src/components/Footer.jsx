import { MapPin, Mail } from 'lucide-react';
import coinImg from '../assets/coin.png';

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/openjobaccess',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/openjobaccess',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/openjobaccessofficial',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://whatsapp.com/channel/0029Varptic89ina2PNiBs0h',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:contact@openjobaccess.com',
    icon: <Mail size={18} />,
  },
];

export function SocialLinks({ size = 'md', centered = false, showLabels = false }) {
  const iconSize = size === 'lg' ? '42px' : '36px';
  const fontSize = size === 'lg' ? '0.8rem' : '0.72rem';

  return (
    <div style={{
      display: 'flex', gap: size === 'lg' ? '0.875rem' : '0.625rem',
      flexWrap: 'wrap',
      justifyContent: centered ? 'center' : 'flex-start',
      alignItems: 'center',
    }}>
      {socials.map(s => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
          title={s.label}
          style={{
            display: 'flex', flexDirection: showLabels ? 'column' : 'row',
            alignItems: 'center', gap: showLabels ? '0.35rem' : '0',
            textDecoration: 'none',
          }}>
          <div style={{
            width: iconSize, height: iconSize,
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            background: 'var(--bg-card)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-muted)',
            transition: 'all 0.25s ease',
            cursor: 'pointer',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-lightest)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.transform = ''; }}>
            {s.icon}
          </div>
          {showLabels && (
            <span style={{ fontSize, color: 'var(--text-faint)', fontWeight: '500' }}>{s.label}</span>
          )}
        </a>
      ))}
    </div>
  );
}

/* ── Reusable brand logo ── */
function BrandLogo({ size = 34 }) {
  return (
    <img
      src={coinImg}
      alt="Open Job Access"
      style={{
        width: `${size}px`, height: `${size}px`,
        borderRadius: '9px', objectFit: 'cover', flexShrink: 0,
      }}
    />
  );
}

export { BrandLogo };

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-card)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(2.5rem,5vw,3.5rem) 1.5rem 1.5rem' }}>
        {/* Top grid: Brand + Links + Contact */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr',
          gap: '2.5rem', marginBottom: '2.5rem',
        }} className="footer-top-grid">
          {/* Column 1: Brand */}
          <div className="footer-col footer-brand-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
              <BrandLogo size={36} />
              <span style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-heading)', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                Open Job Access
              </span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '300px', marginBottom: '1.25rem' }}>
              Connecting talented individuals with trusted companies since 2022. Genuine, verified job openings for real career growth.
            </p>
            <div className="footer-social-wrap">
              <SocialLinks />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-heading)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { label: 'Home', href: '/' },
                { label: 'Explore Jobs', href: '/jobs/explore' },
                { label: 'About Us', href: '/jobs' },
              ].map(link => (
                <a key={link.label} href={link.href} style={{
                  color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem',
                  fontWeight: '500', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="footer-col footer-contact-col">
            <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-heading)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <MapPin size={15} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  We are a virtual organization, embracing flexible work arrangements.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <Mail size={15} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <a href="mailto:support@openjobaccess.com" style={{
                  fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                  support@openjobaccess.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border)', marginBottom: '1.25rem' }} />

        {/* Bottom bar */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '0.5rem',
          alignItems: 'center', textAlign: 'center',
        }} className="footer-bottom">
          <p style={{ fontSize: '0.775rem', color: 'var(--text-faint)' }}>
            ©️ 2026 Open Job Access. All rights reserved.
          </p>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-faint)', opacity: 0.7 }}>
            Powered by Open Job Access
          </p>
        </div>
      </div>

      <style>{`
        /* Mobile: center all footer columns */
        .footer-col {
          text-align: center;
        }
        .footer-brand-col > div:first-child {
          justify-content: center;
        }
        .footer-brand-col > p {
          margin-left: auto;
          margin-right: auto;
        }
        .footer-brand-col .social-links-wrapper {
          justify-content: center;
        }
        .footer-contact-col > div {
          align-items: center;
        }
        .footer-contact-col > div > div {
          justify-content: center;
          text-align: center;
        }
        .footer-social-wrap {
          display: flex;
          justify-content: center;
        }

        @media (min-width: 768px) {
          .footer-top-grid {
            grid-template-columns: 2fr 1fr 1.5fr !important;
          }
          .footer-bottom {
            flex-direction: row !important;
            justify-content: space-between !important;
          }
          /* Desktop: left-align everything */
          .footer-col {
            text-align: left;
          }
          .footer-brand-col > div:first-child {
            justify-content: flex-start;
          }
          .footer-brand-col > p {
            margin-left: 0;
            margin-right: 0;
          }
          .footer-contact-col > div {
            align-items: flex-start;
          }
          .footer-contact-col > div > div {
            justify-content: flex-start;
            text-align: left;
          }
          .footer-social-wrap {
            justify-content: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
