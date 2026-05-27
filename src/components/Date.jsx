import React, { useState, useEffect } from "react";
import './date.scss';

// note: component name should match the export and avoid colliding with built-in Date
const MacDate = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => clearInterval(timer); 
  }, []);

  const formatDate = (d) => {
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const day = days[d.getDay()];

    let hours = d.getHours();
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    if (hours === 0) hours = 12;

    const minutes = d.getMinutes().toString().padStart(2, '0');

    return `${day} ${hours}:${minutes}${ampm}`;
  };

  return <span className="mac-date">{formatDate(now)}</span>;
};

export default MacDate;
