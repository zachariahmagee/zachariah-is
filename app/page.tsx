import { Projects } from 'app/components/projects'
import Link from 'next/link'
import Image from 'next/image'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Hi, my name is Zach
      </h1>
      <p className="mb-4">I build software that takes a signal from a circuit board to a plot on your screen. I also build backend services and small tools for my own work.</p>
      <Projects compact />
      <Link className="underline underline-offset-4" href="/portfolio">All projects →</Link>
      <div className="my-8">
        <Image src='/bellingham_sketch.jpeg' width={600} height={300} alt='Sketch of the Bellingham, Washington Public Transportation Bus Station' />
      </div>
    </section>
  )
}
