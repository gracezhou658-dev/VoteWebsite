import { useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  doc,
  increment,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'
import './App.css'

const RESPONSES = 'responses'

export default function App() {
  const [responses, setResponses] = useState([])
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, RESPONSES),
      (snapshot) => {
        setError(null)
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
        items.sort((a, b) => (b.upvotes ?? 0) - (a.upvotes ?? 0))
        setResponses(items)
      },
      (err) => setError(err.message),
    )
    return unsubscribe
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || submitting) return

    setSubmitting(true)
    setError(null)
    try {
      await addDoc(collection(db, RESPONSES), {
        text: trimmed,
        upvotes: 0,
        createdAt: serverTimestamp(),
      })
      setText('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpvote(id) {
    setError(null)
    try {
      await updateDoc(doc(db, RESPONSES, id), {
        upvotes: increment(1),
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app">
      <h1 className="question">
        <span className="option minecraft">Minecraft</span>
        <span className="sep">,</span>{' '}
        <span className="option league">League</span>
        <span className="or"> or </span>
        <span className="option other">another game you like?</span>
      </h1>

      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. minecraft"
          maxLength={200}
        />
        <button type="submit" disabled={submitting || !text.trim()}>
          {submitting ? 'Submitting…' : 'Submit'}
        </button>
      </form>

      <section className="list">
        <h2>Responses ({responses.length})</h2>
        {responses.length === 0 ? (
          <p className="empty">No responses yet. Be the first!</p>
        ) : (
          <ul>
            {responses.map((r) => (
              <li key={r.id} className="item">
                <span className="item-text">{r.text}</span>
                <button type="button" onClick={() => handleUpvote(r.id)}>
                  ▲ {r.upvotes ?? 0}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
