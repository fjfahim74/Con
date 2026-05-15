import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AdvancedForecastChart = ({ forecast }) => {
    if (!forecast || !forecast.list) return null;

    // Format data for chart
    const chartData = forecast.list.slice(0, 12).map(item => {
        const date = new Date(item.dt * 1000);
        return {
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            temp: Math.round(item.main.temp),
            humidity: item.main.humidity
        };
    });

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="premium-card"
            style={{ marginTop: '2rem', padding: '2rem' }}
        >
            <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Temperature Trend (Next 36h)</h3>
            <div style={{ height: '240px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                        <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}°`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', borderColor: 'var(--border-color)', backdropFilter: 'blur(20px)' }}
                            itemStyle={{ color: 'var(--text-primary)' }}
                            formatter={(value) => [`${value}°C`, 'Temperature']}
                        />
                        <Area type="monotone" dataKey="temp" stroke="var(--accent)" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
};

export default AdvancedForecastChart;
