// src/components/Coin.js
import React from 'react';

const Coin = ({ info }) => {
  return (
    <div className="Coin">
      <img
        src={info.imgSrc}
        alt={info.side}
        style={{ width: '200px', height: '200px' }}
      />
    </div>
  );
};

export default Coin;