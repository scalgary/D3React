import "./Card.css";
import { typeColors } from "./typeColors";

const Card = ({ title, image, attack, hp, type }) => {
  return (
    <div className="card" style={{ "--type-color": typeColors[type] }}>
      <h3 className="card-title">{title}</h3>

      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>

      <div className="card-stats">
        <div className="card-stat">
          <div>Attack</div>
          <div>{attack}</div>
        </div>

        <div className="card-stat">
          <div>HP</div>
          <div>{hp}</div>
        </div>
      </div>
    </div>
  );
};

export default Card;