import { typeColors } from "./typeColors";



const Card = ({ title, image, attack, hp, type }) => {
  return (
<div
  className="card"
  style={{
    border: `2px solid ${typeColors[type]}`,
    borderRadius: 8,
    padding: 12,
    width: 220,
    "--shadow-color": typeColors[type],
  }}
>
      <h3 style={{ textAlign: "center", color: typeColors[type] || "black" }}>{title}</h3>

      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: "50%",
          backgroundColor: `color-mix(in srgb, ${typeColors[type]} 25%, white)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto",
        }}
      >
        <img src={image} alt={title} style={{ width: 130, height: 130, objectFit: "contain" }} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
        <div style={{ textAlign: "center" }}>
          <div>Attack</div>
          <div>{attack}</div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div>HP</div>
          <div>{hp}</div>
        </div>
      </div>
    </div>
  );
};
export default Card;
