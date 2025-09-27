import React from "react";
import './Card.css'

const Data = [
  { id: 1, name: '8.62k', role: 'Subscribers', desc: 'Your main list is growing', buttonText: 'Manage List', image: '/Images/Screenshot 2025-06-29 191902.png' },
  { id: 2, name: '+40', role: 'Followers', desc: 'Your social presence is rising', buttonText: 'Check Them Out', image: '/Images/Screenshot 2025-06-29 192141.png' },
];

const Card = ({ name, role, desc, image, buttonText }) => (
  <div className="card filled-card">
    <img src={image} className="image" alt={role} />
    <h2>{name}</h2>
    <p className="role">{role}</p>
    <p className="desc">{desc}</p>
    <button className="card-button">{buttonText}</button>
  </div>
);

const CardList = () => (
  <div className="container card-list">
    {Data.map(item => (
      <Card key={item.id} {...item} />
    ))}
  </div>
);

export default CardList;
