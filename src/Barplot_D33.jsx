import { useState } from "react";
import * as d3 from "d3";
const Barplot_D33 = ({ data, width = 900, labelKey = "country", valueKey = "students" }) => {
  const [hovered, setHovered] = useState(null);

  // const width = 900;
  const barHeight = 22;
  const gap = 6;
  const margin = { top: 24, right: 60, bottom: 44, left: 150 };
  // const font = "'Inter', 'Segoe UI', system-ui, sans-serif";
  // const BAR = "#5b8def";
  // const BAR_HOVER = "#2f6bff";
  // const TEXT = "#1f2937";
  // const MUTED = "#9ca3af";

  const sorted = [...data].sort((a, b) => b[valueKey] - a[valueKey]);
  const total = d3.sum(data, (d) => d[valueKey]);

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = sorted.length * (barHeight + gap);
  const height = innerHeight + margin.top + margin.bottom;

  const yScale = d3
    .scaleBand()
    .domain(sorted.map((d) => d[labelKey]))
    .range([0, innerHeight])
    .padding(0.28);

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(sorted, (d) => d[valueKey] )])
    .range([0, innerWidth])
    .nice();

  const ticks = xScale.ticks(7); // ~0,10,20...60

  return (
    <div className="barplot-chart">
      <svg width={width} height={height}>
        <g transform={`translate(${margin.left},${margin.top})`}>
          {/* gridlines behind bars */}
          {ticks.map((t) => (
            <line
            className="gridline"
              key={t}
              x1={xScale(t)}
              y1={0}
              x2={xScale(t)}
              y2={innerHeight}
              // stroke="#eef1f6"
            />
          ))}

          {sorted.map((d) => {
            // const active = hovered?.country === d.country;
            const barW = xScale(d[valueKey]);
            const inside = barW > 26;   // ← manquant
            return (
        <g
          className="barplot-row"
          key={d[labelKey]}
          transform={`translate(0,${yScale(d[labelKey])})`}
        >
                {/* country label */}
                <text
                className="barplot-label"
                  x={-12}
                  y={yScale.bandwidth() / 2}
                  textAnchor="end"
                  dominantBaseline="central"
                  // fontSize={13.5}
                  // fontWeight={active ? 700 : 500}
                  // fill={active ? TEXT : "#4b5563"}
                >
                  {d[labelKey]}
                </text>

                {/* bar */}
                <rect
                  className="barplot-bar"

                  x={0}
                  y={0}
                  width={barW}
                  height={yScale.bandwidth()}
                  rx={5}
                  // fill={active ? BAR_HOVER : BAR}
                  // style={{ transition: "fill 0.15s" }}
                  onMouseMove={(e) => {
                    const r =
                      e.currentTarget.ownerSVGElement.getBoundingClientRect();
                    setHovered({
                      country: d[labelKey],
                      pct: (d[valueKey] / total) * 100,
                      x: e.clientX - r.left,
                      y: e.clientY - r.top,
                    });
                  }}
                  onMouseLeave={() => setHovered(null)}
                />

                {/* value: white inside if room, else dark outside */}
                <text
                  className={`barplot-value ${inside ? "inside" : "outside"}`}
                  x={inside ? barW - 8 : barW + 8}
                  y={yScale.bandwidth() / 2}
                  textAnchor={inside ? "end" : "start"}
                  dominantBaseline="central"

                  // x={barW > 26 ? barW - 8 : barW + 8}
                  // y={yScale.bandwidth() / 2}
                  // textAnchor={barW > 26 ? "end" : "start"}
                  // dominantBaseline="central"
                  // fontSize={12.5}
                  // fontWeight={600}
                  // fill={barW > 26 ? "white" : MUTED}
                >
                  {d[valueKey]}
                </text>
              </g>
            );
          })}

          {/* X axis */}
          <line
          className="xaxis"
            x1={0}
            y1={innerHeight}
            x2={innerWidth}
            y2={innerHeight}
            // stroke="#d1d5db"
          />

          {/* ticks + labels */}
          {ticks.map((t) => (
            <g
              className="axis-tick"
              key={`tick-${t}`}
              transform={`translate(${xScale(t)},${innerHeight})`}
            >
              <line y1={0} y2={6} />
              <text className="axis-tick-label" y={20} textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* tooltip */}
      {hovered && (
        <div 
        className="tooltipbox"
          style={{
          //   position: "absolute",
            left: hovered.x + 14,
            top: hovered.y + 14,
          //   background: "#111827",
          //   color: "white",
          //   padding: "7px 11px",
          //   borderRadius: 8,
          //   fontSize: 12.5,
          //   fontWeight: 500,
          //   whiteSpace: "nowrap",
          //   boxShadow: "0 4px 14px rgba(0,0,0,0.18)",
          //   pointerEvents: "none",
          }}
        >
          <strong>{hovered.country}</strong> — {hovered.pct.toFixed(1)}% of
          total
        </div>
      )}
    </div>
  );
};

export default Barplot_D33;
