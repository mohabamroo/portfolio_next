import './globals.css'

export const metadata = {
  title: 'Mohab Amr — Full-stack engineer',
  description: 'Web and mobile products by Mohab Amr, from primary care booking to artist discovery. Explore projects, experience and contact details.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
