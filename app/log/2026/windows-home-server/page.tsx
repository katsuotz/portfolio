import type { Metadata } from 'next'
import Image from 'next/image'
import BackToTop from '@/components/home/back-to-top'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'

const title = 'How I Set Up a Windows Home Server'
const subject = 'for Photos and Files'
const headline = `${title} ${subject}`
const description =
  'I used Immich and Windows file sharing on my everyday PC. Here’s how I split storage between two drives, kept the containers within 4 GiB, and tested the setup.'
const path = '/log/2026/windows-home-server'
const published = '2026-12-23'
const image =
  '/log/new-zealand/lake tekapo - the church of the good shepherd.jpg'
const imageAlt =
  'The Church of the Good Shepherd on the shore of Lake Tekapo, with snow on the mountains beyond'
const keywords = [
  'Windows home server',
  'Immich',
  'Kiri',
  'WSL 2',
  'PostgreSQL',
  'SMB',
  'Tailscale',
]

export const metadata: Metadata = {
  title: `${headline} | Katsuotz`,
  description,
  keywords,
  alternates: { canonical: path },
  openGraph: {
    type: 'article',
    title: headline,
    description,
    url: path,
    publishedTime: published,
    images: [{ url: image, width: 1598, height: 1200, alt: imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [image],
  },
}

export default function WindowsHomeServerLog() {
  return (
    <>
      <ArticleStructuredData
        headline={headline}
        description={description}
        url={path}
        datePublished={published}
        image={encodeURI(image)}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <ToggleDarkMode />
      <main className="mx-auto max-w-[820px] px-2 pt-12 pb-20 sm:px-8">
        <article className="[&_p_code]:bg-slate-100 [&_p_code]:px-1 [&_p_code]:text-[0.94em] dark:[&_p_code]:bg-slate-800">
          <header className="mb-7 text-center">
            <h1 className="text-balance text-3xl leading-tight font-bold text-blue-700 dark:text-blue-400">
              {title} <span className="sm:block">{subject}</span>
            </h1>
            <p
              className={cn(
                'mt-3 text-slate-600 dark:text-slate-300',
                editorialType.secondary
              )}
            >
              Irfan Fakhri · <time dateTime={published}>2026/12/23</time>
            </p>
          </header>

          <p>
            To find this photo on my phone, I’d scroll straight to November
            2024, when I was in New Zealand. Ask me what the file is called and
            I have no idea.
          </p>

          <figure className="my-6">
            <Image
              src={image}
              width={1598}
              height={1200}
              alt={imageAlt}
              className="aspect-[16/9] w-full object-cover sm:aspect-[5/2]"
            />
            <figcaption
              className={cn(
                'text-center text-slate-600 dark:text-slate-300',
                editorialType.secondary
              )}
            >
              Lake Tekapo, New Zealand · November 2024
            </figcaption>
          </figure>

          <p>
            That’s the part of Google Photos I wanted to keep. I also wanted to
            open a folder on my PC from my phone and grab a document when I was
            away from home. I ended up using <strong>Immich</strong> for the
            timeline and <strong>Windows file sharing (SMB)</strong> for the
            folder.
          </p>
          <p>
            The catch was that this was my everyday Windows PC. I already run
            Qwen locally, so I wanted to leave the GPU alone and find out how
            much I could do with 4 GiB of container memory.
          </p>
          <p>
            I already had Kiri running Linux containers through the Windows
            Subsystem for Linux (WSL 2). If you’re following along, start Kiri
            and run <code>docker context show</code> in PowerShell. Check that
            it prints <code>kiri</code> and that{' '}
            <code>docker compose version</code> works before creating any
            volumes.
          </p>

          <section>
            <h2>1. Split the storage</h2>
            <p>
              Scrolling through a month of photos means loading lots of small
              previews. Opening one original is a different job. I had a hard
              drive and an SSD, so I split the work between them.
            </p>
            <table>
              <caption className="sr-only">
                Storage layout for the home server
              </caption>
              <thead>
                <tr>
                  <th scope="col">Drive</th>
                  <th scope="col">What I put there</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">HDD</th>
                  <td>
                    Original photos, videos, video conversions and a separate
                    shared folder
                  </td>
                </tr>
                <tr>
                  <th scope="row">SSD</th>
                  <td>
                    Thumbnails, larger previews, PostgreSQL data and
                    configuration
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              In the Immich server’s Compose file, I mounted the media folder
              from the HDD at <code>/data</code>. I then mounted the SSD’s
              thumbnail folder at <code>/data/thumbs</code>. That second mount
              handles both the little squares in the timeline and the larger
              preview you see when you tap one.
            </p>
            <p>
              I kept the SMB folder outside the Immich library. That way I can
              reorganize my documents in File Explorer without accidentally
              moving a photo that Immich expects to find in a particular place.
            </p>
          </section>

          <section>
            <h2>2. Give PostgreSQL a Linux filesystem</h2>
            <p>
              I split the setup into two Docker Compose projects. One runs
              PostgreSQL 18. The other runs Immich and Valkey, which handles the
              background job queue. I can now recreate the photo app without
              touching the database container.
            </p>
            <p>
              The part that took a little care was the database. A folder on my
              Windows SSD worked for thumbnails, but PostgreSQL needed Linux
              file permissions. I created a dedicated WSL 2 virtual disk on the
              SSD, formatted as <code>ext4</code>, and mounted its data
              directory into the database container.
            </p>
            <p>
              If you’re happy with where your container runtime stores its Linux
              volumes, a named volume is simpler. I took the extra step because
              Kiri’s default storage was on a different drive.
            </p>
            <p>
              One surprise was that Immich still checked for VectorChord at
              startup even with machine learning turned off. I chose a
              PostgreSQL 18 image with pgvector and VectorChord installed,
              checked that PostgreSQL preloaded <code>vchord.so</code> and
              created a database owned by a dedicated Immich login. I ran these
              two statements as the database administrator inside that database.
            </p>
            <pre className="mb-4 border-l-2 border-blue-500 bg-slate-100 p-4 text-sm leading-6 whitespace-pre-wrap dark:bg-slate-900">
              <code>{`CREATE EXTENSION IF NOT EXISTS vchord CASCADE;
CREATE EXTENSION IF NOT EXISTS earthdistance CASCADE;`}</code>
            </pre>
          </section>

          <section>
            <h2>3. Set a memory limit per container</h2>
            <p>
              I took the Compose file for Immich 4.0.1 and removed the bundled
              database and its entry under <code>depends_on</code>. I joined the
              Immich server to the database’s private network, set{' '}
              <code>DB_HOSTNAME</code> to the database service alias and
              supplied the password through <code>DB_PASSWORD_FILE</code>. I
              kept the database and queue ports internal.
            </p>
            <p>
              Since I only wanted to browse by date, I left out the machine
              learning container and disabled machine learning in Immich. I used{' '}
              <code>mem_limit</code> on each service in Compose and set
              thumbnail generation, metadata extraction and video conversion to
              one job at a time per queue.
            </p>
            <table>
              <caption className="sr-only">
                Memory limits for the three containers
              </caption>
              <thead>
                <tr>
                  <th scope="col">Container</th>
                  <th scope="col" className="text-right">
                    Memory limit
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">PostgreSQL</th>
                  <td className="text-right">2,048 MiB</td>
                </tr>
                <tr>
                  <th scope="row">Immich server</th>
                  <td className="text-right">1,792 MiB</td>
                </tr>
                <tr>
                  <th scope="row">Valkey</th>
                  <td className="text-right">256 MiB</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td className="text-right font-bold">4 GiB</td>
                </tr>
              </tfoot>
            </table>
            <p>
              I ran these commands in the database project first. Once
              PostgreSQL was healthy, I repeated them in the Immich project.
            </p>
            <pre className="mb-4 border-l-2 border-blue-500 bg-slate-100 p-4 text-sm leading-6 whitespace-pre-wrap dark:bg-slate-900">
              <code>{`docker compose config --quiet
docker compose up -d
docker compose ps
docker stats --no-stream`}</code>
            </pre>
            <p>
              At idle, the three containers used about 630 MiB in one snapshot.
              That leaves out Kiri and WSL 2. I’d measure again during a large
              import before deciding whether to keep these limits.
            </p>
          </section>

          <section>
            <h2>4. Choose what goes online</h2>
            <p>
              I started with Immich listening only on the PC’s loopback
              interface, created the admin account locally and tried it over
              Tailscale Serve. Later I switched just the photo service to
              Tailscale Funnel so I could open the mobile app without connecting
              to Tailscale first.
            </p>
            <p>
              That makes the sign-in page reachable by anyone on the internet. I
              checked the public connection without signing in. The page loaded,
              but requests for the timeline, account and settings all returned{' '}
              <code>401 Unauthorized</code>. If only your own devices need
              access, keeping Serve private is the simpler choice.
            </p>
            <p>
              For files, I created a standard Windows account and gave it Change
              permission on the SMB share and Modify permission on the folder. I
              limited the inbound firewall rule to my devices on the Tailscale
              adapter. On a phone, connect to Tailscale, add an SMB location in
              a file manager and sign in with that Windows account.
            </p>
          </section>

          <section>
            <h2>5. Test a small import and a restart</h2>
            <p>
              I uploaded two test photos and a short video in one batch. The
              first photo had a capture date in March 2019. The second had no
              capture metadata, so I supplied a file creation date in June 2021.
              The video was dated August 2023.
            </p>
            <p>
              All three landed in the right months. I checked that the HDD held
              the originals and the SSD held the previews, played part of the
              video, then downloaded each original and compared its checksum
              with the file I’d uploaded.
            </p>
            <p>
              The last test was to stop both Compose projects and detach the
              database mount. My startup script remounted the disk, checked that
              the existing database was there, started PostgreSQL and waited for
              it to become healthy before bringing up Immich. I could still open
              all three files.
            </p>
            <p>
              There’s one catch after a Windows reboot. Tailscale starts with
              Windows, but Kiri and my startup script run when I sign in.
              Restarting the containers worked. A full reboot is still on my
              test list.
            </p>
          </section>

          <section>
            <h2>Before I move the rest of my photos</h2>
            <p>
              I’d make a separate copy of the originals and a database dump,
              then try restoring both. Losing the SSD would mean losing the
              album organization. Losing the HDD would leave me with previews of
              photos I could no longer open at full resolution.
            </p>
            <p>
              I’m keeping the originals on my phone until I can restore the
              library on another disk, scroll back to November 2024 and open
              that photo of the little church by the lake at full resolution.
            </p>
          </section>
        </article>
      </main>
      <BackToTop />
    </>
  )
}
