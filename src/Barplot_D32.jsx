import { useState } from "react";
import * as d3 from "d3";
const Barplot_D32 = ({ data, width =900}) => {
  const [hovered, setHovered] = useState(null);

  // const width = 900;
  const barHeight = 22;
  const gap =6;
  const margin = { top: 24, right: 60, bottom: 44, left: 150 };
  const font = "'Inter', 'Segoe UI', system-ui, sans-serif";
  const BAR = "#5b8def";
  const BAR_HOVER = "#2f6bff";
  const TEXT = "#1f2937";
  const MUTED = "#9ca3af";


  const sorted = [...data].sort((a, b) => b.students - a.students);
  const total = d3.sum(data, (d) => d.students);


  const innerWidth = width - margin.left - margin.right;
  const innerHeight = sorted.length * (barHeight + gap);
  const height = innerHeight + margin.top + margin.bottom;

  const yScale = d3
    .scaleBand()
    .domain(sorted.map((d) => d.country))
    .range([0, innerHeight])
    .padding(0.28);

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(sorted, (d) => d.students)])
    .range([0, innerWidth])
    .nice();

  const ticks = xScale.ticks(7); // ~0,10,20...60

  return (
    <div style={{ position: "relative", fontFamily: font }}>

    <svg width={width} height={height}>
      <g transform={`translate(${margin.left},${margin.top})`}>
             {/* gridlines behind bars */}
          {ticks.map((t) => (
            <line
              key={t}
              x1={xScale(t)} y1={0}
              x2={xScale(t)} y2={innerHeight}
              stroke="#eef1f6"
            />
          ))}
        {sorted.map((d) => (
          <g key={d.country} transform={`translate(0,${yScale(d.country)})`}>
            {/* country label */}
            <text
              x={-10}
              y={yScale.bandwidth() / 2}
              textAnchor="end"
              dominantBaseline="central"
              fontSize={15}
              fontWeight="bold"
            >
              {d.country}
            </text>
            {/* bar */}
<rect
  x={0}
  y={0}
  width={xScale(d.students)}
  height={yScale.bandwidth()}
  fill={hovered?.country === d.country ? "dodgerblue" : "lightblue"}
  onMouseMove={(e) => {
    const rect = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    setHovered({
      country: d.country,
      pct: (d.students / total) * 100,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }}
  onMouseLeave={() => setHovered(null)}
/>      {/* value label inside bar, white */}
            <text
            x={xScale(d.students) - 6}
            y={yScale.bandwidth() / 2}
            textAnchor="end"
            dominantBaseline="central"
            fontSize={14}
            fontWeight="bold"
            fill="white"
            >
            {d.students}
            </text>
            {/* % shown only on hover */}
      {/* {hovered === d.country && (
        <text
          x={xScale(d.students) + 8}
          y={yScale.bandwidth() / 2}
          dominantBaseline="central"
          fontSize={14}
          fontWeight="bold"
          fill="black"
        >
          {((d.students / total) * 100).toFixed(1)}%
        </text>
      )} */}

      {/* % badge shown only on hover */}
    {/* {hovered === d.country && (
      <g transform={`translate(${xScale(d.students) + 8}, 0)`}>
        <rect
          x={0}
          y={yScale.bandwidth() / 2 - 11}
          width={50}
          height={22}
          rx={4}
          fill="tomato"
        />
        <text
          x={25}
          y={yScale.bandwidth() / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={13}
          fontWeight="bold"
          fill="white"
        >
          {((d.students / total) * 100).toFixed(1)}%
        </text>
      </g>
    )} */}

    {/* tooltip badge shown only on hover */}
  

          </g>
        ))}

        {/* X axis line */}
        <line
          x1={0}
          y1={innerHeight}
          x2={innerWidth}
          y2={innerHeight}
          stroke="black"
        />

        {/* X axis ticks */}
        {ticks.map((t) => (
          <g key={t} transform={`translate(${xScale(t)},${innerHeight})`}>
            <line y1={0} y2={6} stroke="black" />
            <text y={20} textAnchor="middle" fontSize={14}>
              {t}
            </text>
          </g>
        ))}
      </g>
    </svg>
        {hovered && (
        <div style={{
          position: "absolute",
          left: hovered.x + 12,
          top: hovered.y + 12,
          background: "black",
          color: "white",
          padding: "6px 10px",
          borderRadius: 4,
          fontSize: 13,
          fontWeight: "bold",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}>
          {hovered.country} {hovered.pct.toFixed(1)}% of students
        </div>
      )}
    </div>
  );
};

export default Barplot_D32;
