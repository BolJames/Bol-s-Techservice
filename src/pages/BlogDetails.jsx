import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { articles } from '../data/articles'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function BlogDetails() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  usePageMeta(article?.title || 'Article not found', article?.excerpt || 'The requested article could not be found.')
  if (!article) return <NotFound />

  return (
    <>
      <PageIntro eyebrow={`${article.category} · ${article.readTime}`} title={<>{article.title}</>} description={article.excerpt} />
      <article className="article-content container">
        <Link className="text-link" to="/blog"><ArrowLeft size={15} /> Back to insights</Link>
        <div className="article-body">{article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className="article-end"><p>Have a question or an idea to explore?</p><Link className="button button-primary" to="/contact">Let's talk <ArrowUpRight size={15} /></Link></div>
      </article>
    </>
  )
}
