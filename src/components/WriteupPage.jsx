import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark-dimmed.css'
import { writeups } from '../writeups-manifest'

const modules = import.meta.glob('../writeups/*.md', { query: '?raw', import: 'default' })

const BackIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
)

export default function WriteupPage() {
  const { slug } = useParams()
  const [content, setContent] = useState('')
  const meta = writeups.find(w => w.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    const key = `../writeups/${slug}.md`
    if (modules[key]) {
      modules[key]().then(setContent)
    } else {
      setContent('# Not Found\n\nThis writeup does not exist.')
    }
  }, [slug])

  return (
    <div className="writeup-page">
      <div className="writeup-page-inner">
        <Link to="/" className="writeup-back">
          <BackIcon />
          Back to portfolio
        </Link>
        {meta && (
          <div className="writeup-meta-tags">
            {meta.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        )}
        <div className="writeup-content">
          <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
