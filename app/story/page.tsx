import Footer from '@/app/components/Footer'
import styles from '@/app/story/Story.page.module.css'

export default function StoryPage() {
  return (
    <main className={styles.storyPage}>

      {/* ── STORY HERO ── */}
      <section className={styles.storyHero}>
        <div className={styles.storyLeft}>
          <p className={`section-eyebrow ${styles.eyebrow}`}>Our Story</p>
          <h1 className={styles.storyHeading}>
            A restaurant built<br />around the long table.
          </h1>
          <div className={styles.storyBody}>
            <p>
              Savanna opened in 2019 in a quiet corner of Williamsburg with a
              single conviction: that the food of the African continent — vast,
              varied, ancient — deserves the same reverence given to the
              world&apos;s great cuisines.
            </p>
            <p>
              Our chef, Kwame Adisa, grew up between Accra and Brooklyn. His
              kitchen draws from both kitchens of his childhood: his
              grandmother&apos;s open courtyard fire and his mother&apos;s tiny
              apartment stove. The result is food that feels both familiar and
              quietly new.
            </p>
            <p>
              We source from small farms in the Hudson Valley, work with a
              single fishmonger in Red Hook, and grind our own spices weekly.
              Everything is made in-house. Nothing is rushed.
            </p>
            <p>We hope you stay a while.</p>
          </div>
        </div>

        <div className={styles.chefPhotoWrap}>
          <div className={styles.chefPhoto}>
            {/* In production, replace with <Image src="/chef.jpg" fill alt="Chef Kwame Adisa" /> */}
            <div className={styles.chefPlaceholder} />
          </div>
          <p className={styles.chefLabel}>Chef Kwame Adisa · Owner &amp; Executive Chef</p>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className={styles.pillars}>
        {pillars.map((p) => (
          <div key={p.title} className={styles.pillar}>
            <p className={styles.pillarTitle}>{p.title}</p>
            <p className={styles.pillarDesc}>{p.desc}</p>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  )
}

const pillars = [
  {
    title: 'Sourced.',
    desc: 'Hudson Valley farms & single-boat seafood. Spices ground in-house.',
  },
  {
    title: 'Cooked.',
    desc: 'Open flame, embers and patience. Slow braises, fast sears.',
  },
  {
    title: 'Shared.',
    desc: 'Long tables, generous portions, conversations that linger.',
  },
]