import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.')
  return <main className="not-found container"><span className="not-found-code">404</span><h1>This page took a<br /><span>different route.</span></h1><p>We couldn't find what you were looking for. Let's get you back on track.</p><Link className="button button-primary" to="/"><ArrowLeft size={16} /> Back to home</Link></main>
}
