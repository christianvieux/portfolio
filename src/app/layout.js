import * as React from 'react'
import localFont from 'next/font/local'
import './global.css'

const geistSans = localFont({
    src: './fonts/GeistLatin.woff2',
    variable: '--font-geist-sans',
    weight: '100 900',
    display: 'swap',
})

export const metadata = {
    title: 'Christian Vieux Portfolio',
    description: 'Portfolio Overview',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    )
}
