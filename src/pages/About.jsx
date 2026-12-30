import { ArrowUpRight, Compass, Lightbulb, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { usePageMeta } from '../hooks/usePageMeta'
import logo from '../assets/boltech-services-logo.png'

export default function About() {
  usePageMeta('About Bol', 'Meet Bol: technology enthusiast, Aspirng software/AI Engineer, digital creator and educator building practical digital solutions.')
  return (
    <>
      <PageIntro eyebrow="The person behind the pixels" title={<>Technology with a<br /><span>human perspective.</span></>} description="I'm Bol — a technology enthusiast, software developer, digital creator and educator. I help people turn big ideas into clear, useful digital experiences." action={{ to: '/contact', label: 'Start a conversation' }} />
      <section className="section container about-profile">
        <div className="profile-image">
           <img className="brand-logo" src={logo} alt="BolTech Services" />
          <div className="profile-stamp">B<span>.</span></div>
        </div>
        <div className="profile-copy"><span className="eyebrow"><span className="eyebrow-dot" />A bit about me</span><h2>Curiosity is where<br />every good project <span>begins.</span></h2>
          <p>My background in Computer Engineering gave me a strong foundation in how technology works. Since then, my curiosity has taken me into software development, creative work, education and the fast-moving world of artificial intelligence.</p>
          <p>What I enjoy most is making technology useful — helping a business communicate clearly, helping a student find their first line of code, or helping an idea find its audience.</p>
          <p>Bol's Services brings those interests together in one independent studio: thoughtful work, practical collaboration and digital solutions built around real people.</p>
          <Link className="text-link" to="/services">See how I can help <ArrowUpRight size={15} /></Link>
        </div>
      </section>
      <section className="section section-border">
        <div className="container"><SectionHeading eyebrow="What guides the work" title="A simple direction. A meaningful impact." description="The principles behind each project, conversation and collaboration." centered />
          <div className="vision-grid">
            <article><span className="vision-icon"><Compass size={22} /></span><span className="vision-label">THE VISION</span><h3>Make technology feel closer.</h3><p>A future where digital tools and creative thinking are accessible, useful and empowering for everyone.</p></article>
            <article><span className="vision-icon"><Target size={22} /></span><span className="vision-label">THE MISSION</span><h3>Turn ideas into practical progress.</h3><p>Help individuals and organisations grow through thoughtful technology, creativity and learning.</p></article>
            <article><span className="vision-icon"><Lightbulb size={22} /></span><span className="vision-label">THE APPROACH</span><h3>Stay curious. Keep it human.</h3><p>Listen first, make with purpose, and keep the people behind every project at the centre.</p></article>
          </div>
        </div>
      </section>
      <section className="section container about-bottom-cta"><p>Something you're thinking about?</p><Link className="button button-primary" to="/contact">Let's make it happen <ArrowUpRight size={15} /></Link></section>
    </>
  )
}
