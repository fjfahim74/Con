import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiWind, FiCloudDrizzle, FiMapPin, FiNavigation } from 'react-icons/fi';

const AdvancedMetrics = ({ weather }) => {
    if (!weather) return null;

    return (
        <div style={{ marginTop: '2rem' }}>
            <h3 className="section-title">Advanced Metrics</h3>
            <div className="highlights-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>

                {/* Air Quality Placeholder */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card highlight-card">
                    <div className="highlight-header">
                        <FiCloudDrizzle size={18} /> <span>Air Quality Index</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                        <div className="highlight-value" style={{ color: '#10b981' }}>24</div>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 'bold' }}>Good</div>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Perfect day for a walk!</p>
                </motion.div>

                {/* UV Index Placeholder */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="premium-card highlight-card">
                    <div className="highlight-header">
                        <FiSun size={18} /> <span>UV Index</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                        <div className="highlight-value" style={{ color: '#f59e0b' }}>4</div>
                        <div style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 'bold' }}>Moderate</div>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'var(--border-color)', borderRadius: '3px', marginTop: '1rem', position: 'relative' }}>
                        <div style={{ width: '40%', height: '100%', background: 'linear-gradient(90deg, #10b981, #f59e0b, #ef4444)', borderRadius: '3px' }}></div>
                    </div>
                </motion.div>

                {/* Global Coordinate Reference */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="premium-card highlight-card">
                    <div className="highlight-header">
                        <FiNavigation size={18} /> <span>Coordinates</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Longitude</p>
                            <p className="highlight-value" style={{ fontSize: '1.25rem' }}>{weather.coord?.lon || '0.00'}°</p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Latitude</p>
                            <p className="highlight-value" style={{ fontSize: '1.25rem' }}>{weather.coord?.lat || '0.00'}°</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdvancedMetrics;