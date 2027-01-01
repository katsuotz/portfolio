import type { Metadata } from 'next'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { SecretctlTopology } from '../my-ai-setup/diagrams'
import { orcaArticle } from '../orca'

const headline = 'Moving agent logins to Secretctl'
const description =
  'My coding agents can save a password, check it, and sign in to a test app with it through Secretctl. Here’s what they get back, how my laptop shares the vault, and where the protection stops.'
const url = '/log/2026/secretctl'
const published = '2026-12-31'
const updated = '2027-01-01'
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
    modifiedTime: updated,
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
        dateModified={updated}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <main id="main-content">
        <article>
          <EntryHeader
            title={headline}
            published={published}
            updated={updated}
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
              saves a secret, one generates a password and saves it in a new
              vault entry, and one signs in through my browser. Creating the
              entry doesn’t register a user in the app.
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
              A login I request from my laptop opens the browser on my PC. I
              could see <code>signed_in</code> and still be looking at a login
              form on the laptop. Commands run on the PC too.
            </p>
            <p>
              When an agent says it can’t sign in, I first check which tools its
              current session can use. My <code>workflow_status</code> tool
              looks for both the Secretctl sign-in action and BrowserOS neo.
              Even if both are available, the agent still has to open the
              protected page on the PC and check the account.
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
                Secretctl rejected a second vault entry with the same key.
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
              stores it, the agent has already seen it. For test credentials, I
              have Secretctl generate the password.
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
