import Link from 'next/link'
import Footer from '@/app/components/Footer'
import styles from './page.module.css'
 
export default function HomePage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroAmbiance} />
        <div className={styles.heroContent}>
          <p className={`section-eyebrow ${styles.heroEyebrow} fade-up`}>
            Est. 2019 · Brooklyn
          </p>
          <h1 className={`${styles.heroHeading} fade-up fade-up-delay-1`}>
            A taste of the<br />
            <em>wild,</em> plated<br />
            with quiet fire.
          </h1>
          <p className={`${styles.heroSub} fade-up fade-up-delay-2`}>
            Savanna is a modern Pan-African restaurant where open-flame
            cooking, heirloom grains and seasonal produce meet the unhurried
            ritual of a long dinner.
          </p>
          <div className={`${styles.heroCtas} fade-up fade-up-delay-3`}>
            <Link href="/visit" className="btn-gold">Reserve a Table</Link>
            <Link href="/menu" className="btn-outline">View the Menu</Link>
          </div>
        </div>
      </section>
 
      {/* ── PHILOSOPHY ── */}
      <section className={styles.philosophy}>
        <p className="section-eyebrow">Our Philosophy</p>
        <blockquote className={styles.philosophyQuote}>
          "We cook the way our grandmothers cooked — over fire, with patience,
          and with the conviction that a meal should feel like a homecoming."
        </blockquote>
        <p className={styles.philosophyAttr}>— Chef Kwame Adisa</p>
      </section>
 
      {/* ── SIGNATURE DISHES ── */}
      <section className={styles.dishesSection}>
        <div className={styles.dishesHeader}>
          <div>
            <p className="section-eyebrow" style={{ marginBottom: '12px' }}>From the Kitchen</p>
            <h2 className={styles.dishesHeading}>Signature dishes</h2>
          </div>
          <Link href="/menu" className={styles.seeFullMenu}>
            See the full menu →
          </Link>
        </div>
 
        <div className={styles.dishesGrid}>
          {dishes.map((dish, i) => (
            <div key={dish.name} className={styles.dishCard}>
              <div className={`${styles.dishImage} ${styles[`dishImg${i + 1}` as keyof typeof styles]}`} />
              <div className={styles.dishMeta}>
                <h3 className={styles.dishName}>{dish.name}</h3>
                <p className={styles.dishDesc}>{dish.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── FIRE CTA ── */}
      <section className={styles.fireCta}>
        <div className={styles.fireCtaContent}>
          <h2 className={styles.fireCtaHeading}>
            Sit by the fire.<br />Stay a while.
          </h2>
          <p className={styles.fireCtaSub}>
            Tables for two to twelve. Tasting menu available Thursday through Saturday.
          </p>
          <Link href="/visit" className="btn-gold">Reserve Now</Link>
        </div>
      </section>
 
      <Footer />
    </main>
  )
}
 
const dishes = [
  {
    name: 'Suya Jollof',
    desc: 'Charred sirloin skewers, smoked tomato jollof, scotch bonnet jus.',
  },
  {
    name: 'Acacia Brochettes',
    desc: 'Lamb marinated in ras el hanout, grilled over kiaat wood.',
  },
  {
    name: 'Hibiscus Velvet',
    desc: 'Bissap-poached pear, sorghum streusel, baobab cream.',
  },
]