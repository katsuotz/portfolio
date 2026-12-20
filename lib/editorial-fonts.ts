import { Onest, Space_Mono } from 'next/font/google'

const sans = Onest({
  subsets: ['latin'],
  variable: '--font-home-sans',
  display: 'swap',
})

const mono = Space_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-home-mono',
  display: 'swap',
})

export const editorialFontVariables = `${sans.variable} ${mono.variable}`
