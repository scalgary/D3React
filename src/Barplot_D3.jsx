import * as d3 from "d3";

const Barplot_D3 = ({ data }) => {
  // 1. sort descending by students
  const sorted = [...data].sort((a, b) => b.students - a.students);

  // label width = based on the longest country name
  const longest = d3.max(data, (d) => d.country.length);
  const labelWidth = longest * 15;   // ~8px per character

  const xScale = d3.scaleLinear()
    .domain([0, d3.max(data, (d) => d.students)])
    .range([0, 300]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 20 }}>
      {sorted.map((d) => (
        <div key={d.country} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: labelWidth, textAlign: "right" }}>{d.country}</div>
          <div style={{
            width: xScale(d.students),
            height: 20,
            background: "dodgerblue",
            borderRadius: 4,
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 6,
            boxSizing: "border-box",
            fontSize: 12,
          }}>
            {d.students}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Barplot_D3;