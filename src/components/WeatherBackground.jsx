import React from 'react';

const WeatherBackground = ({ weatherMain, isDay }) => {
  // weatherMain: Clear, Clouds, Rain, Snow, Thunderstorm, etc.

  const renderRainLayer = (count, options = {}) => {
    const {
      minDuration = 0.55,
      maxDuration = 1.05,
      minLen = 12,
      maxLen = 24,
      minAlpha = 0.35,
      maxAlpha = 0.9,
      minDrift = 42,
      maxDrift = 130,
      maxBlur = 1.2
    } = options;

    return Array.from({ length: count }).map((_, i) => {
      const duration = minDuration + Math.random() * (maxDuration - minDuration);
      const length = minLen + Math.random() * (maxLen - minLen);
      const alpha = minAlpha + Math.random() * (maxAlpha - minAlpha);
      const drift = minDrift + Math.random() * (maxDrift - minDrift);
      const blur = Math.random() * maxBlur;

      return (
        <div
          key={i}
          className="drop"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2.5}s`,
            animationDuration: `${duration.toFixed(2)}s`,
            '--len': `${length.toFixed(1)}px`,
            '--alpha': alpha.toFixed(3),
            '--drift': `${drift.toFixed(1)}px`,
            '--blur': `${blur.toFixed(2)}px`
          }}
        ></div>
      );
    });
  };

  let bgClass = 'bg-clear-day';
  let elements = null;

  if (weatherMain === 'Rain' || weatherMain === 'Drizzle') {
    bgClass = isDay ? 'bg-rain-day' : 'bg-rain-night';
    elements = (
      <div className="storm-scene rain-scene">
        <div className="storm-clouds rain-clouds"></div>
        <div className="rain-container">
          <div className="rain-layer rain-layer-back">
            {renderRainLayer(110, {
              minDuration: 0.95,
              maxDuration: 1.4,
              minLen: 12,
              maxLen: 24,
              minAlpha: 0.18,
              maxAlpha: 0.5,
              minDrift: -20,
              maxDrift: -6,
              maxBlur: 1.1
            })}
          </div>
          <div className="rain-layer rain-layer-front">
            {renderRainLayer(70, {
              minDuration: 0.72,
              maxDuration: 1.05,
              minLen: 16,
              maxLen: 32,
              minAlpha: 0.38,
              maxAlpha: 0.92,
              minDrift: -18,
              maxDrift: -4,
              maxBlur: 0.45
            })}
          </div>
          <div className="rain-haze"></div>
        </div>
        <div className="storm-bolts rain-bolts">
          <div className="storm-bolt bolt-left"></div>
          <div className="storm-bolt bolt-center"></div>
        </div>
        <div className="lightning-flash"></div>
        <div className="thunder-glow"></div>
      </div>
    );
  } else if (weatherMain === 'Snow') {
    bgClass = isDay ? 'bg-snow-day' : 'bg-snow-night';
    elements = (
      <div className="snow-container">
        {Array.from({ length: 150 }).map((_, i) => (
          <div
            key={i}
            className="flake"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: Math.random()
            }}
          ></div>
        ))}
      </div>
    );
  } else if (weatherMain === 'Clear') {
    bgClass = isDay ? 'bg-clear-day' : 'bg-clear-night';
    if (!isDay) elements = <div className="stars-container"></div>;
  } else if (weatherMain === 'Thunderstorm') {
    bgClass = 'bg-storm';
    elements = (
      <div className="storm-scene">
        <div className="storm-clouds"></div>
        <div className="rain-container storm-rain">
          <div className="rain-layer rain-layer-back">
            {renderRainLayer(130, {
              minDuration: 0.55,
              maxDuration: 0.95,
              minLen: 14,
              maxLen: 28,
              minAlpha: 0.3,
              maxAlpha: 0.72,
              minDrift: -150,
              maxDrift: -70,
              maxBlur: 1.2
            })}
          </div>
          <div className="rain-layer rain-layer-front">
            {renderRainLayer(90, {
              minDuration: 0.38,
              maxDuration: 0.7,
              minLen: 18,
              maxLen: 36,
              minAlpha: 0.5,
              maxAlpha: 1,
              minDrift: -185,
              maxDrift: -90,
              maxBlur: 0.5
            })}
          </div>
        </div>
        <div className="storm-bolts">
          <div className="storm-bolt bolt-storm-left"></div>
          <div className="storm-bolt bolt-left"></div>
          <div className="storm-bolt bolt-center"></div>
          <div className="storm-bolt bolt-right"></div>
        </div>
        <div className="lightning-flash"></div>
        <div className="thunder-glow"></div>
      </div>
    );
  } else {
    // Default / Clouds
    bgClass = isDay ? 'bg-cloudy-day' : 'bg-cloudy-night';
    elements = <div className="clouds-container"></div>;
  }

  return (
    <div className={`dynamic-bg ${bgClass}`}>
      {elements}
    </div>
  );
};

export default WeatherBackground;