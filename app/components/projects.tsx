import records from 'app/projects.json'

export function Projects({ compact = false }) {
  const visible = records.filter(item => item.visible === true)
  return <>{['Tools I use', 'VoidLoop'].map(group => {
    const rows = visible.filter(item => item.group === group)
    if (!rows.length) return null
    return <section key={group} className="my-8">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">{group}</h2>
      <ul>{(compact ? rows.slice(0, 2) : rows).map(item => (
        <li key={item.id} className="mb-4">
          {item.url ? <a className="font-semibold underline underline-offset-4" href={item.url}>{item.title}</a> : <strong>{item.title}</strong>}
          {group === 'VoidLoop' ? ' — ' : <br />}
          {item.summary}
        </li>
      ))}</ul>
    </section>
  })}</>
}
