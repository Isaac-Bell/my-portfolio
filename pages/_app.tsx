import { SessionProvider } from 'next-auth/react'
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Analytics } from '@vercel/analytics/react'
import { useRouter } from 'next/router'

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  const router = useRouter()
  const needsSession =
    router.pathname === '/login' || router.pathname.startsWith('/admin')

  const page = (
    <>
      <main className="flex-grow">
        <Component {...pageProps} />
      </main>
      <Analytics />
    </>
  )

  return needsSession ? (
    <SessionProvider session={session}>
      {page}
    </SessionProvider>
  ) : page
}
