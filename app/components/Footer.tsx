import Link from 'next/link'
import styles from '@/app/components/Footer.module.css'
 
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <p className={styles.footerBrandName}>Savanna</p>
          <p className={styles.footerTagline}>A Taste of the Wild</p>
          <p className={styles.footerDesc}>
            Modern Pan-African cuisine plated with fire, spice and quiet
            reverence for the land it comes from.
          </p>
        </div>
        <div className={styles.footerCol}>
          <p className={styles.footerColLabel}>Visit</p>
          <p>
            42 Acacia Lane<br />
            Brooklyn, NY 11211<br />
            (718) 555-0199
          </p>
        </div>
        <div className={styles.footerCol}>
          <p className={styles.footerColLabel}>Hours</p>
          <p>
            Tuesday – Thursday · 5:30 – 10pm<br />
            Friday – Saturday · 5:30 – 11pm<br />
            Sunday · 5 – 9pm<br />
            <strong>Closed Monday</strong>
          </p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p className={styles.footerCopy}>© 2026 Savanna Restaurant. All rights reserved.</p>
        <div className={styles.footerLinks}>
          <Link href="/menu">Menu</Link>
          <Link href="/story">Story</Link>
          <Link href="/visit">Reserve</Link>
        </div>
      </div>
    </footer>
  )
}