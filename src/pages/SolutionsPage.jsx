import PageHead from '../components/ui/PageHead'
import { PageCards } from '../components/landing/Blocks'
import GroupLabel from '../components/landing/GroupLabel'
import { landingPath, landingsIn } from '../data/landing-links'

// Industries I have shipped real products for. One page per industry, no more: a solution page
// only exists when there is a case study behind it.
export default function SolutionsPage() {
  const list = landingsIn('solutions')
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Solutions' }]}
        label="Industry solutions"
        title={'Software for the *places* that run every day.'}
        intro="Schools, hospitals, pharmacies and transport operators need software that is fast, hard to break and easy for non-technical staff. These are the industries I have already shipped products for."
      />
      <section className="section">
        <div className="container">
          <GroupLabel note={`${list.length} industries, each backed by a case study`}>By industry</GroupLabel>
          <PageCards paths={list.map(landingPath)} />
          <p className="fineprint">
            Other industries I have built for: banking (bulk automation for branch staff), hospitality (a hotel and resort website), construction materials and
            heavy engineering (catalogue and 3D websites), IoT, manufacturing and enterprise security. See all of them on the work page.
          </p>
        </div>
      </section>
    </main>
  )
}
