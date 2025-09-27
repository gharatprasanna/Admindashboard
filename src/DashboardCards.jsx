import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const cardData = [
  {
    title: 'Sales Per Day',
    percentage: '3%',
    value1: '$4230',
    label1: 'Total Revenue',
    value2: '321',
    label2: 'Today Sales',
    color: '#f857a6',
    gradient: 'linear-gradient(to right, #f857a6, #ff5858)',
    stroke: '#b71c1c',
  },
  {
    title: 'Visits',
    percentage: '9%',
    value1: '3562',
    label1: 'Monthly Visits',
    value2: '96',
    label2: 'Today Visits',
    color: '#00c9a7',
    gradient: 'linear-gradient(to right, #00c9a7, #92fe9d)',
    stroke: '#00695c',
  },
  {
    title: 'Orders',
    percentage: '12%',
    value1: '1695',
    label1: 'Monthly Orders',
    value2: '52',
    label2: 'Today Orders',
    color: '#00bcd4',
    gradient: 'linear-gradient(to right, #00bcd4, #00e5ff)',
    stroke: '#004d40',
  },
];

const dummyChartData = [
  { value: 5 }, { value: 9 }, { value: 7 }, { value: 10 },
  { value: 6 }, { value: 11 }, { value: 8 }, { value: 9 },
  { value: 10 }, { value: 6 }, { value: 4 },
];

const Card = ({ data }) => (
  <div style={{
    background: data.gradient,
    borderRadius: '10px',
    padding: '20px',
    color: 'white',
    width: '100%',
    maxWidth: '350px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    margin: '10px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
      <h4 style={{ margin: 0 }}>{data.title}</h4>
      <span>↯ {data.percentage}</span>
    </div>
    <div style={{ height: 120 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={dummyChartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={data.stroke}
            strokeWidth={3}
            dot={{ fill: data.stroke, r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
    <div style={{
      background: 'white',
      borderBottomLeftRadius: '10px',
      borderBottomRightRadius: '10px',
      color: '#333',
      marginTop: 15,
      padding: '15px 10px',
      display: 'flex',
      justifyContent: 'space-around',
      fontWeight: '500'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '18px' }}>{data.value1}</div>
        <div style={{ fontSize: '14px', color: '#777' }}>{data.label1}</div>
      </div>
      <div style={{
        borderLeft: '1px solid #ccc',
        height: '40px',
        margin: '0 10px'
      }}></div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '18px' }}>{data.value2}</div>
        <div style={{ fontSize: '14px', color: '#777' }}>{data.label2}</div>
      </div>
    </div>
  </div>
);

export default function DashboardCards() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '20px',
    }}>
      {cardData.map((card, index) => (
        <Card key={index} data={card} />
      ))}
    </div>
  );
}
