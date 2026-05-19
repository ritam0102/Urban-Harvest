import PropTypes from "prop-types";
import "../styles/statcard.css";

const StatCard = ({ icon, label, value, meta, tone = "green" }) => {
  return (
    <article className={`stat-card tone-${tone}`}>
      <div className="stat-icon" aria-hidden="true">{icon}</div>
      <div className="stat-content">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        {meta && <p className="stat-meta">{meta}</p>}
      </div>
    </article>
  );
};

StatCard.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  meta: PropTypes.string,
  tone: PropTypes.oneOf(["green", "blue", "amber", "red"])
};

export default StatCard;
