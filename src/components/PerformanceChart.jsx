import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';

export default function PerformanceChart({ telemetry = [] }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  if (!telemetry || telemetry.length < 2) {
    return (
      <div className="chart-card glass-panel flex flex-col items-center justify-center p-8 text-slate-400">
        <TrendingUp size={28} className="mb-2 opacity-50" />
        <p className="text-sm">Not enough data to display performance chart</p>
      </div>
    );
  }

  // Dimensions
  const width = 600;
  const height = 220;
  const padding = { top: 20, right: 30, bottom: 35, left: 45 };

  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  // Max values
  const maxTime = Math.max(...telemetry.map(d => d.time), 1);
  const maxWpm = Math.max(...telemetry.map(d => d.wpm), 60);

  // Map data to coordinates
  const points = telemetry.map((d, index) => {
    const x = padding.left + (d.time / maxTime) * graphWidth;
    const y = padding.top + graphHeight - (d.wpm / maxWpm) * graphHeight;
    return { x, y, time: d.time, wpm: d.wpm, rawWpm: d.rawWpm, errors: d.errors, index };
  });

  // Build SVG path
  const pathD = points.reduce((acc, point, i) => {
    return `${acc} ${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
  }, '');

  // Fill area under path
  const fillD = `${pathD} L ${points[points.length - 1].x} ${padding.top + graphHeight} L ${points[0].x} ${padding.top + graphHeight} Z`;

  // Grid lines
  const yTicks = [0, Math.round(maxWpm / 2), Math.round(maxWpm)];
  const xTicks = [0, Math.round(maxTime / 2), maxTime];

  return (
    <div className="chart-card glass-panel">
      <div className="chart-header">
        <div className="chart-title">
          <TrendingUp size={18} className="text-indigo-400" />
          <span>Speed Over Time</span>
        </div>
        {hoveredPoint && (
          <div className="chart-tooltip-badge">
            Time: {hoveredPoint.time}s | WPM: {hoveredPoint.wpm} | Errors: {hoveredPoint.errors}
          </div>
        )}
      </div>

      <div className="svg-container">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yTicks.map(val => {
            const y = padding.top + graphHeight - (val / maxWpm) * graphHeight;
            return (
              <g key={val}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding.left - 10}
                  y={y + 4}
                  fill="rgba(255,255,255,0.4)"
                  fontSize="10"
                  textAnchor="end"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {xTicks.map(val => {
            const x = padding.left + (val / maxTime) * graphWidth;
            return (
              <text
                key={val}
                x={x}
                y={height - 8}
                fill="rgba(255,255,255,0.4)"
                fontSize="10"
                textAnchor="middle"
              >
                {val}s
              </text>
            );
          })}

          {/* Area Fill */}
          <path d={fillD} fill="url(#chartGradient)" />

          {/* Main Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((pt) => (
            <circle
              key={pt.index}
              cx={pt.x}
              cy={pt.y}
              r={hoveredPoint?.index === pt.index ? "6" : "4"}
              fill={hoveredPoint?.index === pt.index ? "#a855f7" : "#6366f1"}
              stroke="#ffffff"
              strokeWidth="1.5"
              className="transition-all cursor-pointer"
              onMouseEnter={() => setHoveredPoint(pt)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
