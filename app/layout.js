export const metadata = {
  title: 'Student Management',
  description: 'Sistem manajemen data siswa dengan desain Jepang klasik',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
