export const CountryCard = ({ word }) => (
  <div style={{
   // border: "1px solid #ccc",
   // borderRadius: 8,
    padding: 5,
    width: 160,
    textAlign: "right",   // "left" | "center" | "right"
  }}>
    {word}
  </div>
);
export const RectangleCard = ({ value, xvalue }) => (
  <div style={{
    padding: 5,
    width: 160,
  }}>
    <div style={{
      width: xvalue * 2,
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
      {value}
    </div>
  </div>
);