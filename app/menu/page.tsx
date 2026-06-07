"use client"

import Footer from '@/app/components/Footer'
import styles from '@/app/menu/Menu.page.module.css'

const menuData = {
  smallPlates: [
    { name: 'Plantain & Smoked Trout', desc: 'Crisp plantain, peri-peri crème fraîche, dill', price: '$16' },
    { name: 'Berbere Beef Tartare', desc: 'Hand-cut sirloin, injera crisps, preserved lemon', price: '$19' },
    { name: 'Roasted Squash Soup', desc: 'Coconut, scotch bonnet, toasted egusi', price: '$14' },
    { name: 'Ndambe Croquettes', desc: 'Black-eyed pea, tamarind aioli, pickled chilli', price: '$13' },
  ],
  mains: [
    { name: 'Suya Jollof', desc: 'Charred sirloin skewers, smoked tomato jollof, scotch bonnet jus', price: '$38' },
    { name: 'Acacia Brochettes', desc: 'Lamb marinated in ras el hanout, grilled over kiaat wood', price: '$42' },
    { name: 'Whole Branzino', desc: 'Stuffed with lemongrass and thyme, palm-oil emulsion', price: '$44' },
    { name: 'Berbere Short Rib', desc: 'Slow-braised 36 hours, fonio pilaf, tamarind glaze', price: '$46' },
    { name: 'Sorghum Risotto', desc: 'Wild mushrooms, smoked goat cheese, fried sage', price: '$32' },
  ],
  desserts: [
    { name: 'Hibiscus Velvet', desc: 'Bissap-poached pear, sorghum streusel, baobab cream', price: '$14' },
    { name: 'Malva Pudding', desc: 'Warm apricot cake, salted custard, brûléed banana', price: '$13' },
    { name: 'Dark Chocolate Tartlet', desc: 'Ghanaian 72%, cardamom espuma, cacao nib', price: '$15' },
  ],
}
 
function MenuItem({ name, desc, price }: { name: string; desc: string; price: string }) {
  return (
    <div className={styles.menuItem}>
      <div className={styles.menuItemLeft}>
        <p className={styles.menuItemName}>{name}</p>
        <p className={styles.menuItemDesc}>{desc}</p>
      </div>
      <span className={styles.menuItemPrice}>{price}</span>
    </div>
  )
}
 
function MenuSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string
  title: string
  items: { name: string; desc: string; price: string }[]
}) {
  return (
    <div className={styles.menuSection}>
      <p className={styles.menuSectionEyebrow}>{eyebrow}</p>
      <h2 className={styles.menuSectionTitle}>{title}</h2>
      <div className={styles.menuItems}>
        {items.map((item) => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>
    </div>
  )
}
 
export default function MenuPage() {
  return (
    <main className={styles.menuPage}>
      <div className={styles.menuHero}>
        <p className="section-eyebrow">À La Carte</p>
        <h1 className={styles.menuTitle}>The Menu</h1>
        <p className={styles.menuIntro}>
          Our menu changes with the seasons. The list below is a snapshot —
          ask your server about tonight&apos;s specials and our 7-course tasting.
        </p>
      </div>
 
      <MenuSection eyebrow="To Begin" title="Small Plates" items={menuData.smallPlates} />
      <MenuSection eyebrow="From the Open Flame" title="Mains" items={menuData.mains} />
      <MenuSection eyebrow="To Finish" title="Desserts" items={menuData.desserts} />
 
      <p className={styles.serviceNote}>
        A 20% service charge is added to parties of six or more.
      </p>
 
      <Footer />
    </main>
  )
}