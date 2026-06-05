import { motion } from 'framer-motion';

const FooterLink = ({ children }) => (
  <motion.li 
    whileHover={{ x: 10, color: 'var(--accent)' }}
    style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
  >
    {children}
  </motion.li>
);

export default function Footer() {
  return (
    <footer style={{
      padding: '80px 40px 40px',
      borderTop: '1px solid var(--border)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '60px'
    }}>
      <div>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: 'var(--accent)' }}>STRATUM</h2>
        <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-dim)', lineHeight: 2 }}>
          © 2026 STRATUM INDUSTRIES <br />
          ALL RIGHTS RESERVED <br />
          <span style={{ color: 'var(--text)' }}>BUILT BY GLITCHTED TECH</span>
        </div>
      </div>
      
      <div className="mono" style={{ fontSize: '0.6rem' }}>
        <div style={{ marginBottom: '20px', color: 'var(--accent)' }}>// NAVIGATION</div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <FooterLink>Shop</FooterLink>
          <FooterLink>Collections</FooterLink>
          <FooterLink>Archive</FooterLink>
          <FooterLink>Sizing Guide</FooterLink>
        </ul>
      </div>

      <div className="mono" style={{ fontSize: '0.6rem' }}>
        <div style={{ marginBottom: '20px', color: 'var(--accent)' }}>// LEGAL</div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <FooterLink>Terms of Service</FooterLink>
          <FooterLink>Privacy Policy</FooterLink>
          <FooterLink>Shipping & Returns</FooterLink>
          <FooterLink>Cookie Policy</FooterLink>
        </ul>
      </div>

      <div style={{ textAlign: 'right' }} className="mono">
        <div style={{ fontSize: '0.6rem', marginBottom: '20px', color: 'var(--accent)' }}>// CONNECT</div>
        <motion.div whileHover={{ scale: 1.1, color: 'var(--accent)' }} style={{ fontSize: '1rem', fontWeight: 900, cursor: 'pointer' }}>INSTAGRAM</motion.div>
        <motion.div whileHover={{ scale: 1.1, color: 'var(--accent)' }} style={{ fontSize: '1rem', fontWeight: 900, cursor: 'pointer' }}>TWITTER / X</motion.div>
      </div>

      <div style={{ 
        gridColumn: '1 / -1', 
        marginTop: '40px', 
        paddingTop: '20px', 
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        opacity: 0.5
      }} className="mono">
        <span style={{ fontSize: '0.5rem' }}>GLOBAL STOCKISTS: LDN / NYC / TYO / PAR</span>
        <span style={{ fontSize: '0.5rem' }}>STRATUM® 52.5200° N, 13.4050° E</span>
      </div>
    </footer>
  );
}
