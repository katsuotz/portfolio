import Image from 'next/image'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

export default function EslOneKualaLumpur() {
  return (
    <>
      <main id="main-content">
        <article>
          <EntryHeader
            title="ESL One Kuala Lumpur Experience"
            published="2023-12-17"
          />

          <p>
            A few months ago beore ESL One Kuala Lumpur 2023, my friend and I
            went to the Bali Major to watch a Dota 2 tournament. The Bali Major
            event was decent, but the vibe felt quite chill because the venue
            wasn’t very big. When ESL announced a new event called ESL One Kuala
            Lumpur 2023, with a much larger and more affordable venue than the
            Bali Major, we thought, why not give it a try?
          </p>

          <JumpLinks>
            <a href="#tickets">Tickets</a>
            <a href="#venue">Venue</a>
            <a href="#watching">Watching experience</a>
            <a href="#vlog">Vlog</a>
          </JumpLinks>

          <div>
            <h2 id="tickets">Ticket Comparison</h2>
            <p className={cn('font-bold', editorialType.secondary)}>
              Bali Major Standard Ticket: ~IDR 7,200,000
            </p>
            <p className={cn('font-bold', editorialType.secondary)}>
              ESL One Standard Ticket: ~IDR 630,000
            </p>
            <p>
              You can literally buy more than 10 ESL tickets for the price of
              one Bali Major ticket.
            </p>
          </div>

          <div>
            <h2>Place to Stay</h2>
            <p>
              I stayed near the venue at an Airbnb called Arte Mont Kiara. It’s
              about a 10-minute walk to the ESL One KL venue at the Malaysia
              International Trade and Exhibition Centre (MITEC).
            </p>
            <p>
              It’s an apartment-style accommodation. The total price was{' '}
              <b>IDR 3,900,000</b> for 7 nights. Since we stayed together (3
              people), it only cost <b>IDR 186,000 per night</b> each.
            </p>
            <p>
              Arte Mont Kiara:{' '}
              <a
                href="https://maps.app.goo.gl/YwBq2zbKQLUCQMyTA"
                target="_blank"
                rel="noreferrer"
              >
                🔗 https://maps.app.goo.gl/YwBq2zbKQLUCQMyTA
              </a>
            </p>
            <p>
              MITEC:{' '}
              <a
                href="https://maps.app.goo.gl/Z5ZdVFfPU9gTVEe1A"
                target="_blank"
                rel="noreferrer"
              >
                🔗 https://maps.app.goo.gl/Z5ZdVFfPU9gTVEe1A
              </a>
            </p>
            <Image
              unoptimized={true}
              width={0}
              height={0}
              src="/log/kuala-lumpur/arte-mitec.jpg"
              alt="Arte Mont Kiara to MITEC"
              className="w-full"
            />
            <p className="text-center">Map from Arte Mont Kiara to MITEC</p>
          </div>

          <div>
            <h2 id="venue">Venue</h2>
            <p>
              This was my first time attending an e-sports event with such a big
              stage. There were so many things to see live. From my seat, I
              could clearly see the players, hosts, panelists, and casters,
              which made the experience much more immersive.
            </p>
            <p>
              For reference, when I attended the Bali Major, the panelists and
              casters weren’t even at the venue. They cast the event from a
              hotel, which felt very odd.
            </p>
            <div className="px-8 lg:px-0 pt-4">
              <Carousel>
                <CarouselContent>
                  <CarouselItem>
                    <Image
                      unoptimized={true}
                      width={0}
                      height={0}
                      src="/log/kuala-lumpur/esl-one-1.jpg"
                      alt="ESL One KL Venue"
                      className="w-full"
                    />
                    <p className="text-center">ESL One KL Venue</p>
                  </CarouselItem>
                  <CarouselItem>
                    <Image
                      unoptimized={true}
                      width={0}
                      height={0}
                      src="/log/kuala-lumpur/esl-one-2.jpg"
                      alt="ESL One KL Venue (Outside)"
                      className="w-full"
                    />
                    <p className="text-center">ESL One KL Venue (Outside)</p>
                  </CarouselItem>
                  <CarouselItem>
                    <Image
                      unoptimized={true}
                      width={0}
                      height={0}
                      src="/log/kuala-lumpur/esl-one-3.jpg"
                      alt="ESL One KL Venue (Outside)"
                      className="w-full"
                    />
                    <p className="text-center">ESL One KL Venue (Outside)</p>
                  </CarouselItem>
                  <CarouselItem>
                    <Image
                      unoptimized={true}
                      width={0}
                      height={0}
                      src="/log/kuala-lumpur/esl-one-4.jpg"
                      alt="Marci Caninus Drawing"
                      className="w-full"
                    />
                    <p className="text-center">Marci - Caninus Drawing</p>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>

          <div>
            <h2 id="watching">Watching Experience</h2>
            <p>
              This was the best live event I’ve ever attended, with so many cool
              effects for big ultimates. The caster’s enthusiasm was amazing,
              and the overall venue vibe was unbeatable!
            </p>
            <div className="flex">
              <iframe
                width="600"
                height="300"
                src="https://www.youtube.com/embed/_4iuQcMY86I?si=Jo9Eth19YEL-4vE5"
                title="ESL One Kuala Lumpur Watching Experience"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div>
            <h2>Booth, Foods, and Merch</h2>
            <p>The booths, food, and merchandise were fantastic at ESL One.</p>
            <p>
              The booths offered various activities like airbrush tattoos, Intel
              Solo Mid 1v1, Intel Racing Area, DHL Spin, DHL VR Game, Tarot
              Reading, and more.
            </p>
            <p>
              The food options were plentiful, including Nasi Goreng, Malaysian
              dishes, and Mexican food like tacos. The prices were reasonable
              for such an event, starting at around <b>RM 10 (IDR 34,000)</b>.
              Free Monster Energy drinks were also available.
            </p>
            <p>
              ESL One merchandise included team jerseys, ESL apparel, hero
              T-shirts, plushies, and gacha plushies. By the third day, most
              items were sold out. I managed to buy the last Team Secret jersey
              in XS and some plushies. Jerseys were priced at{' '}
              <b>RM 270–320 (IDR 900,000–1,100,000)</b>, while plushies were
              affordable at RM 20–40 (IDR 69,000–138,000) with a buy-1-get-1
              deal. Hero T-shirts were also on sale with the same deal for only{' '}
              <b>RM 38 (IDR 128,000)</b>.
            </p>
            <div className="flex">
              <iframe
                width="600"
                height="300"
                src="https://www.youtube.com/embed/2pmUzfIVzeo?si=eDKfSQk9MOAgDFGw"
                title="ESL Kuala Lumpur Booth"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div>
            <h2 id="vlog">Vlog</h2>
            <p>
              While in KL, I streamed my walk from the apartment to the venue.
              You can check out the VOD from my stream below. It was a wonderful
              experience for me.
            </p>
            <p>
              ESL One KL Venue Review:
              <a
                href="https://www.twitch.tv/videos/2006148619"
                target="_blank"
                rel="noreferrer"
              >
                🔗 https://www.twitch.tv/videos/2006148619
              </a>
            </p>
          </div>
        </article>
      </main>
      <EntryFooter />
    </>
  )
}
