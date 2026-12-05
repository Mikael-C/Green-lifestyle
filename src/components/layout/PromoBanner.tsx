import React from 'react';
import { Link } from 'react-router-dom';
import './PromoBanner.css';

export const PromoBanner: React.FC = () => (
  <div className="promo-banner" role="region" aria-label="Promotion">
    <p className="promo-text">
      <strong>GREEN LIFESTYLE XMAS SALE!💚</strong>{' '}
      <span>Enjoy 20% OFF all purchases.</span>{' '}
      <Link to="/products" className="promo-link">Shop now</Link>
    </p>
  </div>
);
