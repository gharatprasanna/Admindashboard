import React from 'react';

const RevenueCard = ({ title, totalRevenue, onlineRevenue, offlineRevenue }) => {
  return (
    <div className="card p-3 h-100">
      <h5 className="mb-3">{title}</h5>
      <h6>Total Revenue: ${totalRevenue.toLocaleString()}</h6>
      <ul className="list-unstyled">
        <li><strong>Online Sales:</strong> {onlineRevenue.count} ({onlineRevenue.percentage}%)</li>
        <li><strong>Offline Sales:</strong> {offlineRevenue.count} ({offlineRevenue.percentage}%)</li>
      </ul>
    </div>
  );
};

export default RevenueCard;