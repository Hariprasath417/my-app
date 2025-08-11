import React, { useEffect, useRef, useState } from 'react'
import { searchEvents } from '../services/api'

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  useEffect(() => {
    const t = setTimeout(async () => {
      const items = await searchEvents(query)
      setResults(items)
    }, 250)
    return () => clearTimeout(t)
  }, [query])

  return (
    <div className="search" ref={ref}>
      <input
        placeholder="Search events..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
      />
      {open && results.length > 0 && (
        <div className="dropdown">
          {results.map((ev) => (
            <div
              key={ev._id}
              className="option"
              onClick={() => {
                onSelect?.(ev)
                setOpen(false)
              }}
            >
              <div className="title">{ev.name}</div>
              <div className="subtitle">{ev.description || 'Event'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}