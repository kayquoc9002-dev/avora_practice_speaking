import React from 'react';

interface RadarDataPoint {
  label: string;
  score: number; // 0 to 100
}

interface RadarChartCustomProps {
  data: RadarDataPoint[];
  color?: string; // 'purple' | 'amber'
  size?: number;
}

export const RadarChartCustom: React.FC<RadarChartCustomProps> = ({
  data,
  color = 'purple',
  size = 200,
}) => {
  const center = size / 2;
  const radius = size * 0.36;
  const totalSides = data.length;

  const primaryColor = color === 'amber' ? '#f59e0b' : '#6366f1';
  const fillColor = color === 'amber' ? 'rgba(245, 158, 11, 0.22)' : 'rgba(99, 102, 241, 0.22)';
  const strokeColor = color === 'amber' ? '#d97706' : '#4f46e5';

  // Helper to calculate coordinates
  const getCoordinates = (index: number, valueRatio: number) => {
    // start from top (-PI/2)
    const angle = (Math.PI * 2 * index) / totalSides - Math.PI / 2;
    const r = radius * valueRatio;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Build grid rings (4 levels: 25%, 50%, 75%, 100%)
  const gridLevels = [0.25, 0.5, 0.75, 1.0];
  const gridPolygons = gridLevels.map((level) => {
    return Array.from({ length: totalSides })
      .map((_, i) => {
        const { x, y } = getCoordinates(i, level);
        return `${x},${y}`;
      })
      .join(' ');
  });

  // Build data polygon
  const dataPolygon = data
    .map((item, i) => {
      const ratio = Math.max(0.1, Math.min(1.0, item.score / 100));
      const { x, y } = getCoordinates(i, ratio);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Grid polygons */}
        {gridPolygons.map((points, idx) => (
          <polygon
            key={idx}
            points={points}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
            strokeDasharray={idx === gridPolygons.length - 1 ? 'none' : '2,2'}
          />
        ))}

        {/* Axis lines */}
        {Array.from({ length: totalSides }).map((_, i) => {
          const { x, y } = getCoordinates(i, 1.0);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          );
        })}

        {/* Filled Data Polygon */}
        <polygon
          points={dataPolygon}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Data points (dots) */}
        {data.map((item, i) => {
          const ratio = Math.max(0.1, Math.min(1.0, item.score / 100));
          const { x, y } = getCoordinates(i, ratio);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3.5"
              fill="#ffffff"
              stroke={strokeColor}
              strokeWidth="2"
            />
          );
        })}

        {/* Vertex Labels */}
        {data.map((item, i) => {
          const { x, y } = getCoordinates(i, 1.22);
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-[10px] sm:text-[11px] font-medium fill-[#64748b]"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
};
