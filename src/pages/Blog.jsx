import { useMemo, useState } from 'react'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { articles } from '../data/articles'
import { usePageMeta } from '../hooks/usePageMeta'

const categories = ['All', ...new Set(articles.map((article) => article.category))]

export default function Blog() {
  const [active, setActive] = useState('All')
  const results = useMemo(() => active === 'All' ? articles : articles.filter((article) => article.category === active), [active])
  usePageMeta('Insights & Guides', 'Practical ideas on artificial intelligence, web development and digital marketing from Bol’s Services.')
  return (
    <>
      <PageIntro eyebrow="The learning corner" title={<>Useful ideas for a<br /><span>digital world.</span></>} description="Practical thoughts on technology, creativity and the small steps that help people and businesses grow." />
      <section className="section container blog-section">
        <div className="blog-filters" role="group" aria-label="Filter articles by category">{categories.map((category) => <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={active === category} className={active === category ? 'filter-chip active' : 'filter-chip'}>{category}</button>)}</div>
        <div className="blog-grid">{results.map((article, index) => <article className={`blog-card ${index === 0 && active === 'All' ? 'blog-card-featured' : ''}`} key={article.slug}>
          <div className={`blog-visual blog-visual-${index % 3}`}><span>{article.category}</span><div className="blog-visual-word">{index === 0 ? 'MAKE' : index === 1 ? 'THINK' : 'GROW'}<i>.</i></div><span className="blog-visual-number">0{index + 1} / FIELD NOTES</span></div>
          <div className="blog-card-copy"><div className="blog-meta"><span>{article.date}</span><span><Clock3 size={13} />{article.readTime}</span></div><h2>{article.title}</h2><p>{article.excerpt}</p><Link className="text-link" to={`/blog/${article.slug}`}>Read article <ArrowUpRight size={15} /></Link></div>
        </article>)}</div>
        <p className="blog-coming-soon">These sample articles are ready for editing. Fresh insights are coming soon.</p>
      </section>
    </>
  )
}
