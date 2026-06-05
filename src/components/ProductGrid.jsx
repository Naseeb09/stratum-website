import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductModal from './ProductModal';

const products = [
  { id: 'ST-COM-01', name: 'TECH-FUSE COMBO', price: '$420', img: '/products/combo/1.png', category: 'COMBOS' },
  { id: 'ST-COM-02', name: 'URBAN HYBRID SUIT', price: '$450', img: '/products/combo/2.png', category: 'COMBOS' },
  { id: 'ST-COM-03', name: 'TACTICAL ENSEMBLE', price: '$480', img: '/products/combo/3.png', category: 'COMBOS' },
  { id: 'ST-COM-04', name: 'CORE MODULAR SET', price: '$390', img: '/products/combo/4.png', category: 'COMBOS' },
  { id: 'ST-PNT-03', name: 'ARTICULATED TROUSERS', price: '$310', img: '/products/pants/3.png', category: 'PANTS' },
  { id: 'ST-PNT-04', name: 'STEALTH JOGGERS', price: '$240', img: '/products/pants/4.png', category: 'PANTS' },
  { id: 'ST-PNT-05', name: 'REINFORCED SHELL PANTS', price: '$320', img: '/products/pants/pasted file.png', category: 'PANTS' },
  { id: 'ST-PNT-06', name: 'LIGHTWEIGHT KINETIC PANTS', price: '$290', img: '/products/pants/pasted file1.png', category: 'PANTS' },
  { id: 'ST-TEE-01', name: 'ISO-THERM TEE', price: '$110', img: '/products/t-shirt/1.png', category: 'T-SHIRTS' },
  { id: 'ST-TEE-02', name: 'GRADIENT COMPRESSION', price: '$130', img: '/products/t-shirt/2.png', category: 'T-SHIRTS' },
  { id: 'ST-TEE-03', name: 'TECH-NET BASELAYER', price: '$145', img: '/products/t-shirt/3.png', category: 'T-SHIRTS' },
  { id: 'ST-TEE-04', name: 'MINIMALIST LOGO TEE', price: '$95', img: '/products/t-shirt/4.png', category: 'T-SHIRTS' },
];

function ProductCard({ product, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      style={{ cursor: 'pointer', position: 'relative' }}
      onClick={() => onClick(product)}
      whileHover="hover"
    >
      <div style={{
        aspectRatio: '3/4',
        overflow: 'hidden',
        backgroundColor: '#000',
        position: 'relative',
        border: '1px solid var(--border)',
        borderRadius: '2px'
      }}>
        <motion.img
          variants={{
            hover: { scale: 1.05, filter: 'brightness(0.8)' }
          }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          src={product.img}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          backgroundColor: 'var(--bg)',
          padding: '6px 12px',
          border: '1px solid var(--border)',
          zIndex: 5
        }} className="mono">
          {product.id}
        </div>

        {/* Hover Border Glow */}
        <motion.div
          variants={{
            initial: { opacity: 0 },
            hover: { opacity: 1 }
          }}
          style={{
            position: 'absolute',
            inset: 0,
            border: '2px solid var(--accent)',
            zIndex: 6,
            pointerEvents: 'none'
          }}
        />
      </div>
      
      <div style={{ 
        marginTop: '24px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-end',
        paddingBottom: '10px'
      }}>
        <motion.div variants={{ hover: { x: 5 } }} transition={{ duration: 0.3 }}>
          <h3 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 900, color: 'var(--text)' }}>{product.name}</h3>
          <div className="mono" style={{ fontSize: '0.6rem', opacity: 0.5, marginTop: '4px' }}>SEASON SS26 // IN STOCK</div>
        </motion.div>
        <motion.div 
          variants={{ hover: { scale: 1.1, color: '#fff' } }}
          className="mono" 
          style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.1rem' }}
        >
          {product.price}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const categories = ['COMBOS', 'PANTS', 'T-SHIRTS'];

  return (
    <section style={{ padding: '40px 40px 80px' }}>
      {categories.map(cat => (
        <div key={cat} style={{ marginBottom: '150px' }}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ 
              display: 'flex', 
              alignItems: 'baseline', 
              gap: '30px', 
              marginBottom: '60px',
              borderBottom: '1px solid var(--border)',
              paddingBottom: '30px'
            }}
          >
            <h2 style={{ fontSize: '5rem', margin: 0, lineHeight: 0.8 }}>{cat}</h2>
            <div className="mono" style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: 'bold' }}>
              // {products.filter(p => p.category === cat).length} AVAILABLE_UNITS
            </div>
          </motion.div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '60px'
          }}>
            {products.filter(p => p.category === cat).map(product => (
              <ProductCard key={product.id} product={product} onClick={setSelectedProduct} />
            ))}
          </div>
        </div>
      ))}

      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </section>
  );
}
