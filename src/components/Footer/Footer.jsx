import React from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerLeft}>
          <span className={styles.copyright}>© {currentYear} GitHub, Inc.</span>
        </div>

        <div className={styles.footerRight}>
          <nav className={styles.footerLinks}>
            <a href="#" className={styles.footerLink}>Terms</a>
            <a href="#" className={styles.footerLink}>Privacy</a>
            <a href="#" className={styles.footerLink}>Security</a>
            <a href="#" className={styles.footerLink}>Status</a>
            <a href="#" className={styles.footerLink}>Docs</a>
            <a href="#" className={styles.footerLink}>Contact</a>
            <a href="#" className={styles.footerLink}>Manage cookies</a>
            <a href="#" className={styles.footerLink}>Do not share my personal information</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer