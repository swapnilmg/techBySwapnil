import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { JsonLd, personSchema } from '../components/structured-data'
import UpcomingActivities from '../components/upcoming-activities'
import activities from '../data/activities'
import profiles from '../data/profiles'
import { summarizeActivities, latestTalk } from '../data/activity-summary'
import * as styles from './index.module.css'

const IndexPage = ({ data }) => {
  const talk = latestTalk(activities)
  const talkTitle = talk?.role.detail?.match(/^"([^"]+)"/)?.[1]
  return (
    <Layout pageTitle="Notes on building AI for the enterprise">
      <p className={styles.intro}>
        I'm Swapnil Gaikwad, a Senior Software Development Engineer at Amazon,
        building GenAI agents for enterprise workflows. I write about AI agents,
        engineering judgment, code reviews, and the distributed systems
        underneath it all. <Link to="/about">More about me →</Link>
      </p>

      <section aria-labelledby="highlights-heading" className={styles.highlights}>
        <h2 id="highlights-heading" className={styles.sectionHeading}>
          Highlights
        </h2>
        <dl className={styles.highlightList}>
          <div className={styles.highlightItem}>
            <dt>Book</dt>
            <dd>
              <Link to="/about/#publications">
                <em>Teaching Machines to Count</em>
              </Link>
              , a practical guide to AI agents for enterprise finance (2026)
            </dd>
          </div>
          {talk && (
            <div className={styles.highlightItem}>
              <dt>Latest talk</dt>
              <dd>
                {talkTitle ? <>&ldquo;{talkTitle}&rdquo;, </> : null}
                <Link to="/activities/">{talk.activity.shortName || talk.activity.name}</Link>
                {talk.activity.date?.label ? ` (${talk.activity.date.label})` : ''}
              </dd>
            </div>
          )}
          <div className={styles.highlightItem}>
            <dt>Community</dt>
            <dd>
              <Link to="/activities/">{summarizeActivities(activities).join(', ')}</Link>{' '}
              at conferences and hackathons
            </dd>
          </div>
          <div className={styles.highlightItem}>
            <dt>Before Amazon</dt>
            <dd>
              Air traffic automation software at NASA Ames Research Center, and
              research published at ACM CIKM and IEEE
            </dd>
          </div>
        </dl>
        <p className={styles.profiles}>
          {profiles.map((profile, index) => (
            <React.Fragment key={profile.url}>
              {index > 0 && <span aria-hidden="true"> · </span>}
              <a href={profile.url} target="_blank" rel="noopener noreferrer">
                {profile.label}
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </React.Fragment>
          ))}
        </p>
      </section>

      <UpcomingActivities />

      <section aria-labelledby="recent-posts-heading">
        <h2 id="recent-posts-heading" className={styles.sectionHeading}>
          Recent posts
        </h2>
        <ul className={styles.postList}>
          {data.allMdx.nodes.map(node => (
            <li key={node.id} className={styles.postItem}>
              <h3 className={styles.postTitle}>
                <Link to={`/blog/${node.frontmatter.slug}`}>
                  {node.frontmatter.title}
                </Link>
              </h3>
              <p className={styles.postMeta}>{node.frontmatter.date}</p>
              <p className={styles.postExcerpt}>
                {node.frontmatter.description || node.excerpt}
              </p>
            </li>
          ))}
        </ul>
        <Link to="/blog" className={styles.viewAll}>
          View all posts →
        </Link>
      </section>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMdx(sort: { frontmatter: { date: DESC } }, limit: 3) {
      nodes {
        id
        excerpt(pruneLength: 140)
        frontmatter {
          date(formatString: "MMMM D, YYYY")
          title
          slug
          description
        }
      }
    }
  }
`

export const Head = () => (
  <Seo
    title="Home"
    description="Tech by Swapnil: notes on building enterprise AI agents, engineering judgment, code reviews, and distributed systems, by Swapnil Gaikwad."
    canonical="/"
  >
    <JsonLd data={personSchema()} />
  </Seo>
)

export default IndexPage
