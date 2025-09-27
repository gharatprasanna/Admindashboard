import React from 'react';

const SocialStats = ({ platform, data }) => {
  return (
    <div className="col-md-6 col-lg-6 mb-3">
      <div className="card p-3 h-100">
        <div className="d-flex align-items-center mb-2">
          <img src={data.logo} alt={`${platform} logo`} width="30" height="30" className="me-2" />
          <h6 className="mb-0">{platform}</h6>
        </div>
        <ul className="list-unstyled mb-0">
          {Object.entries(data.metrics).map(([key, value], index) => (
            <li key={index}>
              <strong>{capitalizeFirstLetter(key)}:</strong> {value.toLocaleString()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Utility function to capitalize keys like 'comments' -> 'Comments'
const capitalizeFirstLetter = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export default SocialStats;
