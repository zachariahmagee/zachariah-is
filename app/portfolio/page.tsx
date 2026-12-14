import { Projects } from 'app/components/projects'

export const metadata = { title: 'Projects' }

export default function Page() {
  return <section>
    <h1 className="text-2xl font-semibold tracking-tighter">Projects</h1>
    <Projects />
  </section>
}
