import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section style={{ 
      padding: '0',
      minHeight: '40vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: 'var(--bg)'
    }}>
      <div style={{ 
        width: '100%', 
        overflow: 'hidden', 
        display: 'flex', 
        justifyContent: 'center' 
      }}>
        <motion.h1
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          whileHover={{ 
            color: 'var(--text)',
            transition: { duration: 0.3 }
          }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          style={{
            fontSize: '19.5vw',
            lineHeight: 0.8,
            color: 'var(--accent)',
            margin: '0',
            width: '100%',
            textAlign: 'center',
            fontWeight: 900,
            letterSpacing: '-0.06em',
            whiteSpace: 'nowrap',
            cursor: 'default',
            userSelect: 'none',
          }}
        >
          STRATUM
        </motion.h1>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        style={{
          width: '100%',
          padding: '60px 40px',
          display: 'flex',
          justifyContent: 'center',
          maxWidth: '800px',
          margin: '0 auto'
        }}
      >
        <div style={{ fontSize: '1.5rem', lineHeight: 1.4, color: 'var(--text)', textAlign: 'center' }}>
          ENGINEERED FOR THE MODERN ANOMALY. WE FUSE TACTICAL FUNCTIONALITY WITH FUTURISTIC AESTHETICS TO REDEFINE THE URBAN LANDSCAPE.
        </div>
      </motion.div>

      <div style={{
        marginTop: '20px',
        borderTop: '1px solid var(--border)',
        width: '100%',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '100px'
      }} className="mono">
        <div style={{ color: 'var(--accent)' }}>[ SEASON SS26 ]</div>
        <div style={{ opacity: 0.5 }}>STRATUM STUDIOS // ALL RIGHTS RESERVED</div>
        <div style={{ color: 'var(--accent)' }}>[ DROP 01 ]</div>
      </div>
    </section>
  );
}
