import { useState } from 'react'

export default function Lists() {
  const [lists, setLists] = useState(['Food', 'Shopping', 'Nightlife', 'Anime'])
  const [name, setName] = useState('')
  const add = () => {
    const n = name.trim()
    if (n && !lists.includes(n)) setLists([...lists, n])
    setName('')
  }

  return (
    <>
      <h1>My lists</h1>
      {lists.map((l) => (
        <div className="card" key={l}>
          {l} <button onClick={() => setLists(lists.filter((x) => x !== l))}>Delete</button>
        </div>
      ))}
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New list name" />
      <button onClick={add}>Create list</button>
      {/* TODO: save to Supabase; rename, recolour, reorder */}
    </>
  )
}
