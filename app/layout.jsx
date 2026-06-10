export const metadata = {
  title: 'MBFX Global — Coming Soon',
  description: 'Something powerful is on its way. MBFX Global is launching soon.',
  robots: { index: false, follow: false },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04050a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#04050a' }}>{children}</body>
    </html>
  )
}
