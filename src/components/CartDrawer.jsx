import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useEffect, useState } from 'react';

export default function CartDrawer() {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen } = useApp();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      setIsOpening(true);
      const timer = setTimeout(() => setIsOpening(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isCartOpen]);

  const total = cart.reduce((acc, item) => acc + parseFloat(item.price.replace('$', '')), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(5px)',
              zIndex: 1000
            }}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '500px',
              backgroundColor: 'var(--bg)',
              borderLeft: '1px solid var(--border)',
              zIndex: 1001,
              display: 'flex',
              flexDirection: 'column',
              padding: '40px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontSize: '2rem' }}>YOUR BAG <span style={{ color: 'var(--accent)', fontSize: '1rem' }}>({cart.length})</span></h2>
              <button onClick={() => setIsCartOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {isOpening ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  className="mono"
                >
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    SYNCHRONIZING BAG...
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ flex: 1, overflowY: 'auto', paddingRight: '10px' }}
                >
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', marginTop: '100px', opacity: 0.5 }} className="mono">
                      YOUR BAG IS EMPTY.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                      {cart.map((item, i) => (
                        <motion.div
                          key={item.cartId}
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          style={{
                            display: 'flex',
                            gap: '20px',
                            paddingBottom: '20px',
                            borderBottom: '1px solid var(--border)'
                          }}
                        >
                          <div style={{ width: '80px', height: '100px', backgroundColor: '#000' }}>
                            <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent)', marginBottom: '5px' }}>{item.id}</div>
                            <div style={{ fontWeight: 900, fontSize: '0.9rem', marginBottom: '5px' }}>{item.name}</div>
                            <div className="mono" style={{ fontSize: '0.8rem' }}>{item.price}</div>
                          </div>
                          <button onClick={() => removeFromCart(item.cartId)} style={{ opacity: 0.5 }}>
                            <Trash2 size={16} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {cart.length > 0 && (
              <div style={{ marginTop: '40px', borderTop: '2px solid var(--accent)', paddingTop: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span className="mono">TOTAL</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 900 }}>${total.toFixed(2)}</span>
                </div>
                <button
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--accent)',
                    color: '#fff',
                    padding: '20px',
                    fontWeight: 'bold',
                    fontSize: '1rem'
                  }}
                  className="mono"
                >
                  CHECKOUT
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
