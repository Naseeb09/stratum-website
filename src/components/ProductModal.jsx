import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductModal({ product, isOpen, onClose }) {
  const { addToCart } = useApp();
  const [isZoomed, setIsZoomed] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (!isZoomed) {
      controls.start({ x: 0, y: 0, scale: 1 });
    } else {
      controls.start({ scale: 2 });
    }
  }, [isZoomed, controls]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.8, y: 100, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              backgroundColor: 'var(--bg)',
              width: '95%',
              maxWidth: '1200px',
              height: '85vh',
              display: 'flex',
              position: 'relative',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              borderRadius: '4px'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              style={{ 
                position: 'absolute', 
                top: '30px', 
                right: '30px', 
                zIndex: 20,
                backgroundColor: 'var(--bg)',
                padding: '10px',
                borderRadius: '50%',
                border: '1px solid var(--border)'
              }}
            >
              <X size={20} />
            </button>

            <div 
              style={{ 
                flex: 1.2, 
                backgroundColor: '#000', 
                overflow: 'hidden', 
                position: 'relative', 
                cursor: isZoomed ? 'zoom-out' : 'zoom-in' 
              }}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <motion.img 
                src={product.img} 
                alt={product.name} 
                animate={controls}
                drag={isZoomed}
                dragConstraints={{ left: -300, right: 300, top: -300, bottom: 300 }}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover'
                }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>

            <div style={{ 
              flex: 1, 
              padding: '80px 60px', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center',
              backgroundColor: 'var(--bg)'
            }}>
              <div className="mono" style={{ 
                color: 'var(--accent)', 
                marginBottom: '15px',
                fontSize: '0.8rem',
                letterSpacing: '0.3em' 
              }}>
                [ {product.id} // SYSTEM UPGRADE ]
              </div>
              
              <h2 style={{ 
                fontSize: '4.5rem', 
                lineHeight: 0.9, 
                marginBottom: '30px',
                letterSpacing: '-0.04em' 
              }}>
                {product.name}
              </h2>
              
              <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '50px' }}>
                {product.price}
              </div>
              
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '40px', marginBottom: '50px' }}>
                <p style={{ 
                  color: 'var(--text-dim)', 
                  lineHeight: 1.8, 
                  fontSize: '0.95rem',
                  maxWidth: '450px'
                }}>
                  Engineered with proprietary 3-layer laminated fabric. Features fully taped seams, YKK AquaGuard® zippers, and a modular attachment system for urban adaptability.
                </p>
              </div>

              <div style={{ marginBottom: '60px' }}>
                <div className="mono" style={{ fontSize: '0.6rem', opacity: 0.4, marginBottom: '15px' }}>SELECT DIMENSION</div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <motion.button 
                      key={size} 
                      whileHover={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
                      whileTap={{ scale: 0.95 }}
                      style={{ 
                        padding: '12px 24px', 
                        border: '1px solid var(--border)',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        transition: 'background-color 0.3s ease, color 0.3s ease'
                      }} className="mono"
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.button 
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                whileHover={{ 
                  backgroundColor: '#fff', 
                  color: '#000',
                  scale: 1.02
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#fff',
                  padding: '24px',
                  width: '100%',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px',
                  borderRadius: '2px',
                  transition: 'background-color 0.3s ease, color 0.3s ease'
                }}
                className="mono"
              >
                DEPLOY TO BAG <ChevronRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
