import '../styles/globals.css'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export const metadata = {
  title: 'Outpro.India — Corporate Digital Solutions',
  description: 'Outpro.India delivers modern digital solutions, strategy, and technology services to help businesses scale and grow.',
  keywords: 'digital solutions, web development, branding, IT services, India',
  openGraph: {
    title: 'Outpro.India — Corporate Digital Solutions',
    description: 'Modern digital solutions for ambitious businesses.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics 4 - replace GA_MEASUREMENT_ID with your actual ID */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
