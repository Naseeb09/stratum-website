import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme, cart, setIsCartOpen } = useApp();

  return (
    <nav style={{
      width: '100%',
      padding: '30px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      backgroundColor: 'var(--bg)',
      zIndex: 100,
      transition: 'border 0.4s ease'
    }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent)' }} />
        <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent)' }} />
      </div>

      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        <motion.span 
          whileHover={{ color: 'var(--accent)', letterSpacing: '0.2em' }}
          className="mono" 
          style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
        >
          Shop
        </motion.span>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <motion.button 
              whileHover={{ scale: 1.5 }}
              onClick={() => toggleTheme('orange')}
              style={{ 
                width: '12px', height: '12px', borderRadius: '50%', 
                backgroundColor: '#FF3E00', border: theme === 'orange' ? '2px solid #fff' : 'none' 
              }} 
            />
            <motion.button 
              whileHover={{ scale: 1.5 }}
              onClick={() => toggleTheme('white')}
              style={{ 
                width: '12px', height: '12px', borderRadius: '50%', 
                backgroundColor: '#fff', border: theme === 'white' ? '2px solid #FF3E00' : '1px solid #000' 
              }} 
            />
            <motion.button 
              whileHover={{ scale: 1.5 }}
              onClick={() => toggleTheme('midnight')}
              style={{ 
                width: '12px', height: '12px', borderRadius: '50%', 
                backgroundColor: '#000', border: theme === 'midnight' ? '2px solid #fff' : '1px solid #333' 
              }} 
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsCartOpen(true)}
            className="mono" 
            style={{ display: 'flex', gap: '8px', cursor: 'pointer' }}
          >
            <span>Bag</span>
            <motion.span 
              animate={{ scale: cart.length > 0 ? [1, 1.2, 1] : 1 }}
              style={{ color: 'var(--accent)', fontWeight: 'bold' }}
            >
              ({cart.length})
            </motion.span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
