import React from "react";
import './StatsCard.css';

const StatsCard = ({
  quarterAmount,
  onlineRevenue,
  onlinePercentage,
  offlineRevenue,
  offlinePercentage,
  youtubeStats,
  twitterStats
}) => {
  return (
    <div className="stats-card">
      <div className="revenue-box main">
        <div className="label">Total Revenue</div>
        <div className="amount">${quarterAmount}</div>
      </div>

      <div className="revenue-grid">
        <div className="revenue-box online">
          <div className="label">Online</div>
          <div className="amount">{onlineRevenue}</div>
          <div className="percent">{onlinePercentage}%</div>
        </div>
        <div className="revenue-box offline">
          <div className="label">Offline</div>
          <div className="amount">{offlineRevenue}</div>
          <div className="percent">{offlinePercentage}%</div>
        </div>
      </div>

      <div className="social-grid">
        {Object.entries(youtubeStats).map(([key, value], idx) => (
          <div key={idx} className="social-box youtube">
            <span className="key">{capitalizeFirstLetter(key)}</span>
            <span className="value">{value}</span>
          </div>
        ))}

        <div className="social-box twitter">
          <span className="key">Tweets</span>
          <span className="value">{twitterStats.tweets}</span>
        </div>
      </div>
    </div>
  );
};

const capitalizeFirstLetter = (str) => str.charAt(0).toUpperCase() + str.slice(1);

export default StatsCard;
