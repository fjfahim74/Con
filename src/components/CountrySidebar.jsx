import React from 'react';
import { motion } from 'framer-motion';

const CountrySidebar = ({ country }) => {
    if (!country) return null;

    const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A';

    return (
        <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="premium-card"
        >
            <h3 className="section-title">Location Info</h3>
            <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} className="country-flag" />

            <div className="country-details">
                <div className="country-detail-row">
                    <span className="country-detail-label">Official Name</span>
                    <span className="country-detail-value">{country.name.official}</span>
                </div>
                <div className="country-detail-row">
                    <span className="country-detail-label">Capital</span>
                    <span className="country-detail-value">{country.capital?.[0] || 'N/A'}</span>
                </div>
                <div className="country-detail-row">
                    <span className="country-detail-label">Region</span>
                    <span className="country-detail-value">{country.region}</span>
                </div>
                <div className="country-detail-row">
                    <span className="country-detail-label">Population</span>
                    <span className="country-detail-value">{country.population.toLocaleString()}</span>
                </div>
                <div className="country-detail-row">
                    <span className="country-detail-label">Currency</span>
                    <span className="country-detail-value">{currencies}</span>
                </div>
            </div>
        </motion.aside>
    );
};

export default CountrySidebar;