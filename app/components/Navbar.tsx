'use client'
 
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.css'
 
export default function Navbar() {
  const pathname = usePathname()
 
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Savanna <span>Restaurant</span>
      </Link>
 
      <ul className={styles.links}>
        <li>
          <Link href="/" className={pathname === '/' ? styles.active : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/menu" className={pathname === '/menu' ? styles.active : ''}>
            Menu
          </Link>
        </li>
        <li>
          <Link href="/story" className={pathname === '/story' ? styles.active : ''}>
            Our Story
          </Link>
        </li>
        <li>
          <Link href="/visit" className={pathname === '/visit' ? styles.active : ''}>
            Visit
          </Link>
        </li>
      </ul>
 
      <Link href="/visit" className={styles.reserve}>
        Reserve
      </Link>
    </nav>
  )
}
 