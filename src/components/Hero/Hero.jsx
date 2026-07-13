import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function Hero({ category, title, intro, ctaText, ctaTo, imageSrc }) {
  return (
    <section className="hero" aria-label="Hero">
      <div className="hero-content">
        {category && <div className="hero-category">{category}</div>}
        <h1 className="hero-headline">{title}</h1>
        {intro && <p className="hero-intro">{intro}</p>}
        {ctaText && (
          <Link to={ctaTo || '#'} className="cta-link">
            <span>{ctaText}</span>
            <span className="cta-arrow">→</span>
          </Link>
        )}
      </div>

      {imageSrc && (
        <div>
          <img src={imageSrc} alt="Hero visual" className="hero-image" />
        </div>
      )}
    </section>
  );
}

Hero.propTypes = {
  category: PropTypes.string,
  title: PropTypes.node.isRequired,
  intro: PropTypes.node,
  ctaText: PropTypes.string,
  ctaTo: PropTypes.string,
  imageSrc: PropTypes.string,
};

Hero.defaultProps = {
  category: null,
  intro: null,
  ctaText: null,
  ctaTo: '#',
  imageSrc: null,
};
