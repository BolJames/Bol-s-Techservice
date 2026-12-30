import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import logo from '../assets/boltech-services-logo.png'
import { articles } from '../data/articles'
import { projects } from '../data/portfolio'
import { services } from '../data/services'

const links = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Projects', '/portfolio'], ['Pricing', '/pricing'], ['Blog', '/blog'], ['Contact', '/contact'],
]

const searchItems = [
  ...links.map(([title, path]) => ({ title, path, type: 'Page', description: `Go to ${title}` })),
  ...services.map((service) => ({
    title: service.title,
    path: '/services',
    type: 'Service',
    description: service.description,
    searchText: [...service.offerings, ...service.benefits].join(' '),
  })),
  ...articles.map((article) => ({
    title: article.title,
    path: `/blog/${article.slug}`,
    type: 'Article',
    description: article.excerpt,
    searchText: `${article.category} ${article.body.join(' ')}`,
  })),
  ...projects.map((project) => ({
    title: project.title,
    path: '/portfolio',
    type: 'Project',
    description: project.description,
    searchText: [
      project.category,
      project.type,
      project.status,
      project.details,
      ...project.technologies,
      ...(project.plannedTechnologies || []),
    ].join(' '),
  })),
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeResult, setActiveResult] = useState(0)
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const normalizedQuery = query.trim().toLowerCase()
  const results = useMemo(() => {
    if (!normalizedQuery) return []

    return searchItems
      .map((item) => ({
        ...item,
        rank: item.title.toLowerCase().startsWith(normalizedQuery) ? 0
          : item.title.toLowerCase().includes(normalizedQuery) ? 1
            : `${item.description} ${item.searchText || ''}`.toLowerCase().includes(normalizedQuery) ? 2
              : -1,
      }))
      .filter((item) => item.rank >= 0)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 6)
  }, [normalizedQuery])

  useEffect(() => {
    const handleOutsidePointer = (event) => {
      if (!searchRef.current?.contains(event.target)) setSearchOpen(false)
    }

    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => document.removeEventListener('pointerdown', handleOutsidePointer)
  }, [])

  const selectResult = (path) => {
    navigate(path)
    setQuery('')
    setSearchOpen(false)
    setOpen(false)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    if (results.length) selectResult(results[Math.min(activeResult, results.length - 1)].path)
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault()
      setActiveResult((current) => (current + 1) % results.length)
    } else if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault()
      setActiveResult((current) => (current - 1 + results.length) % results.length)
    } else if (event.key === 'Escape') {
      setSearchOpen(false)
    }
  }

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation bg-dark">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Bol's Services home">
          <img className="brand-logo" src={logo} alt="BolTech Services" />
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content ${open ? 'nav-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === '/'} onClick={() => { setOpen(false); setSearchOpen(false) }}>
                {label}
              </NavLink>
            ))}
          </div>
          <div className="navbar-search" ref={searchRef}>
            <form className="navbar-search-form" role="search" onSubmit={handleSearchSubmit}>
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={query}
                placeholder="Search the site"
                role="combobox"
                aria-label="Search pages, services, projects, and articles"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                aria-controls="navbar-search-results"
                aria-expanded={searchOpen && Boolean(normalizedQuery)}
                aria-activedescendant={searchOpen && results.length ? `navbar-search-result-${activeResult}` : undefined}
                autoComplete="off"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveResult(0)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={handleSearchKeyDown}
              />
            </form>
            {searchOpen && normalizedQuery && (
              <ul className="navbar-search-results" id="navbar-search-results" role="listbox" aria-label="Search results">
                {results.length ? results.map((item, index) => (
                  <li
                    className={index === activeResult ? 'active' : ''}
                    id={`navbar-search-result-${index}`}
                    key={`${item.type}-${item.title}`}
                    role="option"
                    aria-selected={index === activeResult}
                    onClick={() => selectResult(item.path)}
                  >
                    <span className="navbar-search-result-type">{item.type}</span>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </li>
                )) : <li className="navbar-search-empty" role="option" aria-disabled="true">No matching results</li>}
              </ul>
            )}
          </div>
          <Link className="button button-primary nav-cta" to="/contact" onClick={() => { setOpen(false); setSearchOpen(false) }}>
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
      </nav>
    </header>
  )
}
