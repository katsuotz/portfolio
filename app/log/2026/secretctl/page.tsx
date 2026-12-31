import type { Metadata } from 'next'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { SecretctlTopology } from '../my-ai-setup/diagrams'
import { orcaArticle } from '../orca'

const headline = 'How I Let Coding Agents Use My Passwords Without Showing Them'
const description =
  'My coding agents can save a password, check it, and sign in to a test app with it through Secretctl. Here’s what they get back, how my laptop shares the vault, and where the protection stops.'
const url = '/log/2026/secretctl'
const published = '2026-12-31'
const image = '/about-finisher.webp'
const keywords = [
  'Secretctl',
  'MCP',
  'Secrets management',
  'Tailscale',
  'BrowserOS neo',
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

export default function SecretctlLog() {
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
            My coding agents test web apps for me, and most of those tests start
            at a login form. I don’t want to paste a password into a chat, and I
            don’t want an agent to print one while it’s debugging.
          </p>
          <p>
            I keep the test accounts in{' '}
            <a href="https://github.com/forest6511/secretctl">Secretctl</a>, an
            open-source secrets manager with a built-in Model Context Protocol
            (MCP) server. An agent can ask it to use a password, but there’s no
            tool that hands the password back.
          </p>

          <SecretctlTopology />

          <JumpLinks>
            <a href="#tools">What agents can do</a>
            <a href="#laptop">Laptop access</a>
            <a href="#tests">Tests</a>
            <a href="#limits">Limits</a>
          </JumpLinks>

          <section>
            <h2 id="tools">What an agent can do with a secret</h2>
            <p>
              The vault is an encrypted file on my Windows PC. Secretctl 0.8.8
              comes with 11 MCP tools. I run a local build with three more: one
              saves a secret, one creates a test account with a generated
              password, and one signs in through my browser.
            </p>
            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_td]:align-top">
              <caption className="sr-only">
                What each Secretctl action returns to the agent
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Action</th>
                  <th scope="col">What the agent gets back</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Look up a secret</th>
                  <td>
                    Its name, dates, and a masked value that ends in the last
                    four characters.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Save a secret</th>
                  <td>
                    <code>saved</code>, without repeating the value.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Run a command</th>
                  <td>
                    The command’s output, with the secret replaced by{' '}
                    <code>[REDACTED]</code>.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sign in to the test app</th>
                  <td>
                    <code>signed_in</code> or <code>already_signed_in</code>.
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              The sign-in tool accepts the name of one of two test apps, not a
              web address. A prompt can’t point it at another site. Commands go
              through an allowlist, and anything else is refused.
            </p>
          </section>

          <section>
            <h2 id="laptop">Sharing the vault with my laptop</h2>
            <p>
              I didn’t want a second copy of the vault to keep in sync, so the
              laptop connects to the PC over Tailscale. A small Node.js gateway
              checks the caller’s Tailscale identity before it starts a
              Secretctl session. It forwards only the tools and arguments on its
              list. The master password stays on the PC.
            </p>
            <p>
              At first, the gateway let the laptop read names and masked values
              but not save anything. I opened the remaining tools today, after
              testing them on the PC. Commands and browser logins requested from
              the laptop still run on the PC, so this doesn’t sign in the
              laptop’s own browser.
            </p>
          </section>

          <section>
            <h2 id="tests">What I tested on both machines</h2>
            <p>I used random values made for the test and checked that:</p>
            <ul>
              <li>
                A saved secret existed afterward, and its last four characters
                matched the value I wrote. Updating it changed the mask.
              </li>
              <li>
                A command received the full value, but its output came back
                redacted.
              </li>
              <li>
                Reading a password field was refused. A public field, such as
                the test account’s email, was returned.
              </li>
              <li>
                A second attempt to create the same test account was rejected as
                a duplicate.
              </li>
            </ul>
            <p>
              Then I asked an agent working in a real project to do the same. It
              saved a value, read back the mask, and opened a protected page in
              the browser. After a reload, the app still showed the test
              account. The browser was already signed in, so this run confirmed
              that the tool reuses a session. It didn’t fill in the form again.
            </p>
          </section>

          <section>
            <h2 id="limits">Where the protection stops</h2>
            <p>
              Redaction caught a test value when a command printed it as is, and
              again when I encoded it in Base64. Then I put a hyphen between
              each character, and the whole value came through. My allowlist
              includes a shell, so an agent that wanted a password could get one
              this way. Redaction catches accidents. It won’t stop an agent
              that’s trying.
            </p>
            <p>
              Saving has a similar gap. If an agent makes up a password and then
              stores it, the agent has already seen it. For test accounts, I use
              the tool that generates the password inside Secretctl.
            </p>
            <p>
              A signed-in browser also has every permission the account has.
              That’s why the sign-in tool uses ordinary test users, not
              administrators.
            </p>
            <p>
              Agents can’t delete secrets. I do that from the command line,
              where Secretctl asks for the master password.
            </p>
          </section>

          <EntryFooter related={orcaArticle} />
        </article>
      </main>
    </>
  )
}
