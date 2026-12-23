import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import Reveal from '../components/ui/Reveal'
import { PageCards, ProjectCards, RichText } from '../components/landing/Blocks'
import GroupLabel from '../components/landing/GroupLabel'
import NotFound from './NotFound'
import { getPost, headingId, publishedPosts, readingMinutes } from '../data/posts'
import { profile } from '../data/site'

const date = (iso) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : 'Draft'

export function BlogIndex() {
  const list = publishedPosts()
  if (!list.length) return <NotFound />
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Blog' }]}
        label="Blog"
        title={'Notes from *building*\nreal software.'}
        intro="How to hire a developer, and what I learned building school, hospital, pharmacy and fleet software."
      />
      <section className="section">
        <div className="container">
          <ul className="related-grid">
            {list.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.05}>
                <Link to={`/blog/${p.slug}`} className="related" data-spot>
                  <span className="mono">
                    {p.category} · {date(p.published)} · {readingMinutes(p)} min read
                  </span>
                  <strong>{p.title}</strong>
                  <span className="related-tag">{p.description}</span>
                  <span className="round-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

function Block({ b }) {
  if (b.h) return <h2 id={headingId(b.h)}>{b.h}</h2>
  if (b.p) return <p>{<RichText text={b.p} />}</p>
  if (b.note) return <p className="post-note">{<RichText text={b.note} />}</p>
  if (b.ul)
    return (
      <ul>
        {b.ul.map((x) => (
          <li key={x}>{<RichText text={x} />}</li>
        ))}
      </ul>
    )
  if (b.ol)
    return (
      <ol>
        {b.ol.map((x) => (
          <li key={x}>{<RichText text={x} />}</li>
        ))}
      </ol>
    )
  if (b.code)
    return (
      <pre className="post-code">
        <code data-lang={b.lang}>{b.code}</code>
      </pre>
    )
  if (b.table)
    return (
      <div className="table-wrap">
        <table className="price-table">
          <thead>
            <tr>
              {b.table.head.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((r) => (
              <tr key={r.join()}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th scope="row" key={i}>
                      {c}
                    </th>
                  ) : (
                    <td key={i}>{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  return null
}

export function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />
  const toc = post.body.filter((b) => b.h)
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { to: '/blog', label: 'Blog' }, { label: post.category }]}
        label={`${date(post.published)} · ${readingMinutes(post)} min read`}
        title={post.title}
        intro={post.description}
      />
      <section className="section prose-section">
        <div className="container post-grid">
          <aside className="post-side">
            <p className="mono">
              By <Link to="/about">{profile.name}</Link>
              <br />
              {profile.role}, {profile.city}
            </p>
            {post.updated && post.updated !== post.published && <p className="mono">Updated {date(post.updated)}</p>}
            {toc.length > 1 && (
              <nav aria-label="On this page" className="post-toc">
                <p className="mono">On this page</p>
                <ol>
                  {toc.map((b) => (
                    <li key={b.h}>
                      <a href={`#${headingId(b.h)}`}>{b.h}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
          <article className="prose">
            {post.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </article>
        </div>
      </section>
      {(post.projects.length > 0 || post.services.length > 0) && (
        <section className="section">
          <div className="container">
            {post.projects.length > 0 && (
              <>
                <GroupLabel note="case studies">Related work</GroupLabel>
                <ProjectCards ids={post.projects} />
              </>
            )}
            {post.services.length > 0 && (
              <>
                <GroupLabel note="if you need this built">Related services</GroupLabel>
                <PageCards paths={post.services} />
              </>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
