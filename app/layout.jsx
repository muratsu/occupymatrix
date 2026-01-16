import { Footer, Layout, Navbar } from 'nextra-theme-blog'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-blog/style.css'
import './globals.css'

export const metadata = {
  title: 'My Blog',
  description: 'A blog built with Nextra'
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <Head />
      <body>
        <Layout>
          <Navbar pageMap={await getPageMap()} />
          {children}
          <Footer>
            <p>© {new Date().getFullYear()}</p>
          </Footer>
        </Layout>
      </body>
    </html>
  )
}
