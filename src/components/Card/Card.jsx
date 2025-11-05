import React from 'react'
import styles from './Card.module.css'

const Card = ({ 
  title, 
  description, 
  language, 
  stars, 
  forks, 
  updatedAt,
  onClick 
}) => {
  const getLanguageColor = (lang) => {
    const colors = {
      'JavaScript': '#f1e05a',
      'TypeScript': '#3178c6',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'Python': '#3572A5'
    }
    return colors[lang] || '#6e7681'
  }

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.cardHeader}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.publicBadge}>Public</span>
      </div>
      
      <p className={styles.description}>{description}</p>
      
      <div className={styles.cardFooter}>
        {language && (
          <div className={styles.language}>
            <span 
              className={styles.languageColor}
              style={{ backgroundColor: getLanguageColor(language) }}
            ></span>
            {language}
          </div>
        )}
        
        <div className={styles.stats}>
          <span className={styles.stat}>
            ⭐ {stars}
          </span>
          <span className={styles.stat}>
            🍴 {forks}
          </span>
        </div>
        
        <div className={styles.updated}>
          Updated {updatedAt}
        </div>
      </div>
    </div>
  )
}

export default Card