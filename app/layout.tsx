import type { Metadata } from 'next'
import '@/app/globals.css'
import Navbar from '@/app/components/Navbar'
 
export const metadata: Metadata = {
  title: 'Savanna Restaurant — A Taste of the Wild',
  description: 'Modern Pan-African restaurant in Brooklyn. Open-flame cooking, heirloom grains and seasonal produce.',
}
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
 