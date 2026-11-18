import localFont from 'next/font/local'
import { heroContent } from './data/heroContent'
import './global.css'

const geistSans = localFont({
    src: './fonts/GeistLatin.woff2',
    variable: '--font-geist-sans',
    weight: '100 900',
    display: 'swap',
})

const title = `${heroContent.name} | ${heroContent.title}`
const description =
    'Christian Vieux builds full-stack web apps, backend systems, and AWS infrastructure. Browse selected projects and get in touch.'

export const metadata = {
    metadataBase: new URL('https://www.christianvieuxdev.com'),
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        url: '/',
        title,
        description,
        images: [{ url: heroContent.image.src, alt: heroContent.image.alt }],
    },
}

const restoreTheme = `
    try {
        const saved = localStorage.getItem('darkMode');
        if (saved === 'true' || saved === 'false') {
            document.documentElement.dataset.theme = saved === 'true' ? 'dark' : 'light';
        }
    } catch {}
`

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
            </head>
            <body className={geistSans.variable}>{children}</body>
        </html>
    )
}
