import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import PortfolioCard from '../components/PortfolioCard'
import { portfolioCategories, projects } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Portfolio() {
  const [active, setActive] = useState('All Projects')
  const filteredProjects = useMemo(() => active === 'All Projects' ? projects : projects.filter((project) => project.category === active), [active])
  usePageMeta('Projects', 'Explore software development, AI, creative technology, design, marketing and entrepreneurship projects.')
  return (
    <>
      <PageIntro eyebrow="Projects & professional experience" title={<>Ideas, learning &<br /><span>digital experiences.</span></>} description="An evolving collection of software, AI, design, educational content, marketing experience and technology entrepreneurship." />
      <section className="section container">
        <div className="portfolio-filters" role="group" aria-label="Filter projects by category">
          {portfolioCategories.map((category) => <button key={category} className={active === category ? 'filter-chip active' : 'filter-chip'} type="button" onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}
        </div>
        <div className="portfolio-grid portfolio-page-grid">{filteredProjects.map((project) => <PortfolioCard key={project.id} project={project} />)}</div>
        <div className="portfolio-disclaimer" id="project-note"><span>Project information</span><p>Available photos and videos are shown with their related design and digital marketing projects. Concepts, planned integrations and supplied live links are labeled in each card.</p><Link className="text-link" to="/contact">Discuss a project <ArrowUpRight size={15} /></Link></div>
      </section>
    </>
  )
}
