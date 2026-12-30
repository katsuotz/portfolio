import type { Metadata } from 'next'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { OpenBaoTopology } from '../my-ai-setup/diagrams'
import { orcaArticle } from '../orca'

const headline = 'How I Use OpenBao to Keep Passwords Out of AI Chats'
const description =
  'I let my coding agent sign in to a demo app through a one-use OpenBao token. Here’s what the agent can see, what the browser can do, and how I test vault recovery.'
const url = '/log/2026/openbao'
const published = '2026-12-30'
const image = '/about-finisher.webp'
const keywords = [
  'OpenBao',
  'AppRole',
  'MCP',
  'BrowserOS neo',
  'Raft snapshots',
]

export const metadata: Metadata = {
  title: `${headline} | Katsuotz`,
  description,
  keywords,
  alternates: { canonical: url },
  openGraph: {
    type: 'article',
    title: headline,
    description,
    url,
    publishedTime: published,
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [image],
  },
}

export default function OpenBaoLog() {
  return (
    <>
      <ArticleStructuredData
        headline={headline}
        description={description}
        url={url}
        datePublished={published}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <main id="main-content">
        <article>
          <EntryHeader
            title={headline}
            published={published}
            author="Irfan Fakhri"
          />

          <p>
            “Sign in to the demo and check whether the export button is
            visible.” That’s the kind of task I give my coding agent. I want to
            send that sentence from my phone without looking up a password or
            pasting one into a chat I’ll keep for months.
          </p>
          <p>
            I run <a href="https://openbao.org/">OpenBao</a> on my Windows home
            server. I gave the agent a tool that can sign in to one app with one
            account. It takes no arguments, so a prompt can’t tell it to send
            the password to a different URL.
          </p>

          <OpenBaoTopology />

          <JumpLinks>
            <a href="#sign-in">Sign-in</a>
            <a href="#access">Access limits</a>
            <a href="#recovery">Recovery test</a>
          </JumpLinks>

          <section>
            <h2 id="sign-in">What happens when I ask it to sign in</h2>
            <p>
              I use Orca with a coding agent on both my desktop and my laptop.
              Each machine has its own OpenBao AppRole, a machine identity I can
              revoke without interrupting the other device. Windows protects the
              local credentials under my user profile.
            </p>
            <p>
              When I authorize a login, a local Model Context Protocol (MCP)
              tool gets a token valid for one request or 60 seconds, whichever
              comes first. BrowserOS neo checks the address and the form before
              using that request to read the account from OpenBao.
            </p>
            <p>
              If the form is already filled in, the tool stops. Otherwise it
              fills the fields, leaves “Remember me” off, and submits once. The
              agent gets a result like <code>signed_in</code> or{' '}
              <code>check_browser</code>. The password stays out of the tool
              response.
            </p>
          </section>

          <section>
            <h2 id="access">What a one-use token actually limits</h2>
            <p>
              I tested the policy by reading the same account twice with one
              token. OpenBao returned the credentials on the first request and
              HTTP 403 on the second. A fresh token still couldn’t read an
              unrelated secret.
            </p>
            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_td]:align-top">
              <caption className="sr-only">
                Access boundaries in my OpenBao setup
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">What the caller gets</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Health check</th>
                  <td>
                    Whether the vault is running and unsealed. No account
                    access.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Account check</th>
                  <td>
                    A yes or no answer. This consumes its own token, so a later
                    login needs a fresh one.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Browser login</th>
                  <td>
                    A sign-in result and, on success, a browser session with the
                    account’s permissions.
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              The browser session can outlive the token. If the account can
              delete a record, the agent could still do that after the token
              expires. I have to limit those permissions in the app itself.
            </p>
          </section>

          <section>
            <h2 id="recovery">Can I open the backup on a clean server?</h2>
            <p>
              A separate backup role can download a Raft snapshot but can’t
              restore one. My daily job encrypts the snapshot with{' '}
              <a href="https://age-encryption.org/">age</a>. I encrypt the
              recovery material with a different key and check that the regular
              backup key can’t decrypt it.
            </p>
            <p>
              A matching checksum tells me I downloaded the right file. To find
              out whether I could open it, I restored that download in a fresh
              Docker container with no network access or persistent storage.
            </p>
            <p>
              After restarting the temporary server, I used two of the three
              original key shares to unseal it. The cluster ID matched the live
              vault. I removed the container without restarting the server my
              agents were using.
            </p>
          </section>

          <EntryFooter related={orcaArticle} />
        </article>
      </main>
    </>
  )
}
