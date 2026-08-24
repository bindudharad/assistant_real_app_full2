import './globals.css'
import NavBar from '../components/NavBar'

export const metadata = {
  title: 'Assistant App',
  description: 'Personal assistant web app'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="container">{children}</main>
      </body>
    </html>
  )
}
