import Image from 'next/image'

export default function Logo() {
  return (
    <>
      <Image
        src="/favicon-light.svg"
        width={56}
        height={56}
        alt=""
        className="size-full dark:hidden"
      />
      <Image
        src="/favicon-dark.svg"
        width={56}
        height={56}
        alt=""
        className="hidden size-full dark:block"
      />
    </>
  )
}
