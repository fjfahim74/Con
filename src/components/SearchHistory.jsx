import React from 'react';
import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

const SearchHistory = ({ history, onSelect }) => {
    if (!history || history.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="premium-card"
        >
            <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Recent Searches</h3>
                <FiClock />
            </div>
            <div className="history-tags">
                {history.map((city, i) => (
                    <button key={i} onClick={() => onSelect(city)} className="history-tag">
                        {city}
                    </button>
                ))}
            </div>
        </motion.div>
    );
};

export default SearchHistory;