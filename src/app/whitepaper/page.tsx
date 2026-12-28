import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { JsonLd, ORGANIZATION_ID, SITE_URL } from '@/components/JsonLd'

export const dynamic = 'force-static'
export const revalidate = false

const title = 'Shared funding for affordable homes | Fair Squares whitepaper'
const description = 'Our proposal for a community-owned housing fund: affordability, running costs, residents’ rights, decisions, risks and the steps to a local pilot.'
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: '/whitepaper', siteName: 'Fair Squares', type: 'article', locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
  alternates: { canonical: '/whitepaper' },
}

const tocItems = [
  ['problem', 'The housing problem'],
  ['intro', 'What Fair Squares is'],
  ['vision', 'The commitments behind the model'],
  ['affordability', 'Affordability for households'],
  ['finance', 'Funding homes and paying for upkeep'],
  ['land', 'Land, ownership and secure tenancies'],
  ['how', 'From a proposal to a managed home'],
  ['governance', 'Decisions and accountability'],
  ['technology', 'What shared technology can add'],
  ['privacy', 'Privacy and verifiable records'],
  ['risks', 'Risks and member exits'],
  ['impact', 'Measuring the pilot'],
  ['join', 'The work before a pilot'],
  ['conclusion', 'What success would mean'],
  ['sources', 'Sources'],
] as const

const linkClass = 'text-teal-700 underline underline-offset-4'
const pClass = 'text-[17px] leading-[1.7] text-ink-700 mb-4'
const h2Class = 'font-display font-extrabold text-[clamp(24px,2.4vw,32px)] leading-[1.15] tracking-[-.01em] text-ink mt-10 mb-3.5 pt-[26px] border-t border-ink-100 scroll-mt-24'

function Reference({ number }: { number: 1 | 2 | 3 }) {
  return <> <a href={`#source-${number}`} aria-label={`Source ${number}`} className={`${linkClass} whitespace-nowrap`}>[{number}]</a></>
}
function Paragraph({ children }: { children: ReactNode }) { return <p className={pClass}>{children}</p> }
function Points({ items }: { items: readonly (readonly [string, string])[] }) {
  return <ul className="space-y-3 mb-5 text-[16.5px] leading-[1.65] text-ink-700">{items.map(([label, text]) => <li key={label} className="pl-4 border-l-2 border-mint"><strong className="font-semibold text-ink">{label}:</strong> {text}</li>)}</ul>
}
function ContentsLinks() {
  return <div className="flex flex-col gap-0.5">{tocItems.map(([id, label]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-sm font-medium leading-[1.35] text-ink-600 px-2.5 py-[7px] rounded-lg transition-colors hover:bg-teal-50 hover:text-teal-700">{label}</a>)}</div>
}

const articleData = {
  '@type': 'Article',
  headline: 'Shared funding for affordable homes',
  description,
  url: `${SITE_URL}/whitepaper`,
  dateModified: '2026-12-28',
  inLanguage: 'en-GB',
  isAccessibleForFree: true,
  author: { '@id': ORGANIZATION_ID },
  publisher: { '@id': ORGANIZATION_ID },
}

export default function WhitepaperPage() {
  return <>
    <JsonLd data={articleData} />
    <section className="pt-16 pb-10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="max-w-[760px]">
          <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Whitepaper</div>
          <h1 className="font-display font-black text-[clamp(32px,3.8vw,52px)] leading-[1.08] tracking-[-.02em] text-ink mt-4">Shared funding for affordable homes</h1>
          <p className="text-lg leading-[1.6] text-ink-600 mt-[18px]">Fair Squares connects community funding with local housing needs. This paper explains the fund we propose, the homes and rights it should support, and what has to happen before a pilot.</p>
          <p className="text-sm leading-[1.6] text-ink-600 mt-4">Working proposal · Updated 28 December 2026</p>
        </div>
      </div>
    </section>
    <section className="pb-[100px]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-10 items-start">
        <aside className="lg:sticky lg:top-[84px]">
          <nav aria-label="Whitepaper contents" className="bg-white border border-ink-200 rounded-[18px] p-5 shadow-[0_8px_24px_rgba(35,30,35,0.05)] lg:max-h-[calc(100dvh-104px)] lg:overflow-y-auto">
            <details className="lg:hidden"><summary className="min-h-11 flex items-center cursor-pointer text-sm font-semibold text-ink">Contents <span aria-hidden="true" className="ml-auto">⌄</span></summary><ContentsLinks /></details>
            <div className="hidden lg:block"><div className="text-[13px] font-bold uppercase tracking-[.08em] text-ink-600 pb-3 border-b border-ink-100 mb-2.5">Contents</div><ContentsLinks /></div>
          </nav>
        </aside>
        <article className="bg-white border border-ink-200 rounded-[22px] px-6 py-10 sm:px-14 sm:py-[52px] shadow-[0_10px_30px_rgba(35,30,35,0.05)] min-w-0">
          <div className="bg-mint rounded-2xl px-6 py-6 mb-10">
            <p className="font-display font-bold text-[clamp(18px,1.9vw,24px)] leading-[1.4] text-ink">People need safe homes they can afford and rely on. Funding should serve that purpose, with clear limits on returns and clear responsibilities.</p>
            <p className="text-[15px] leading-[1.6] text-ink-700 mt-3">The current prototype uses test accounts and demo funds. It shows how parts of the fund work. We have not delivered any homes yet. The return figure in this paper is a target, not a guarantee.</p>
          </div>

          <h2 id="problem" className={`${h2Class} !mt-0 !pt-0 !border-t-0`}>The housing problem</h2>
          <Paragraph>A home has to be affordable to live in, not only to finance. Rent, service charges and energy bills compete with food, transport and other household needs. An insecure tenancy or an expensive repair can put a household in trouble, even when the rent looks lower than nearby.</Paragraph>
          <Paragraph>The European housing data on this website measures housing-cost overburden, not everyone who cannot find a suitable home. It also cannot tell us which homes a local community needs. The <Link href="/housing-stats" className={linkClass}>housing data and its method</Link> give context. For a pilot, we also need local evidence on incomes, housing conditions and access.</Paragraph>
          <Paragraph>Housing finance must bridge large upfront purchase or construction costs and the income received over a home’s life. A 2026 review of housing finance separates this capital funding from the income needed for management, maintenance and upgrades. Raising purchase money alone does not fund a lasting housing service.<Reference number={1} /></Paragraph>
          <Paragraph>A funding platform cannot solve every shortage, land problem or income gap. Policy research treats finance, land, governance and energy standards as connected tools, not as one blueprint for every place.<Reference number={3} /> Fair Squares focuses on the funding and decision-making part, working alongside the organisations responsible for housing.</Paragraph>

          <span id="solution" className="block scroll-mt-24" aria-hidden="true" />
          <h2 id="intro" className={h2Class}>What Fair Squares is</h2>
          <Paragraph>Fair Squares is developing a community-funded housing model. Eligible members pool capital, review housing proposals and take part in funding decisions. The aim is to support affordable homes while limiting the rental return that members can expect.</Paragraph>
          <Paragraph>Members take part in a fund. They do not buy legal title to a particular home. A housing provider would manage homes and tenancies. Residents’ rights must come from enforceable housing agreements, not depend on buying investment shares.</Paragraph>
          <Paragraph>The prototype shows deposits, fund records, reviewed proposals, member votes and the sharing of rental income. It is built with decentralised technology, but the model does not depend on one network, and the choice for a pilot is still open. The software is one part of the model; legal ownership, property management and protection for residents need separate arrangements.</Paragraph>

          <h2 id="vision" className={h2Class}>The commitments behind the model</h2>
          <Paragraph>The fund’s financial terms should serve a housing purpose. A pilot should put these commitments into agreements and check whether they hold:</Paragraph>
          <Points items={[
            ['Affordability', 'Set rents with local partners, compare them with similar homes nearby, and check total housing costs against household incomes'],
            ['Limited return', 'Aim for a rental return capped at around 3% a year, without guaranteeing it or presenting it as a net return'],
            ['Secure homes', 'Agree tenancy terms, repair responsibilities and rent-review rules before residents move in'],
            ['Shared responsibility', 'Give fund members a defined role in funding decisions and establish a separate, meaningful role for residents'],
            ['Long-term care', 'Pay for management, maintenance and future upgrades from the start, instead of leaving those costs open'],
          ]} />
          <Paragraph>These commitments guide the proposed model. Fair Squares has not yet delivered permanent affordability, resident ownership or a completed housing programme.</Paragraph>

          <h2 id="affordability" className={h2Class}>Affordability for households</h2>
          <Paragraph>A rent below the market is not the same as a rent a household can afford. A home can be cheaper than similar homes and still cost more than a resident can pay. A pilot needs both a sound comparison with local rents and a check of household budgets.</Paragraph>
          <Paragraph>The comparison should use homes with a similar location, size, condition and tenancy. It should record its date and source, and separate advertised rents from agreed rents. The budget check should include service charges and expected energy costs. The 40% threshold in the European statistics is not a recommended rent, and paying less than that does not mean a household is comfortable.</Paragraph>
          <Paragraph>In the prototype, the expected rent depends on what the home cost to buy. At 3% a year, a €275,000 home has a monthly rent of €687, rounded down to whole euros. If a similar home rents for €1,000, that is 31.3% lower. If a similar home rents for €600, it is higher, and this funding would not lower the rent. These are worked examples, not actual rents in a city.</Paragraph>
          <Paragraph>If a home fails the affordability check, it needs a different purchase price or funding arrangement, or the fund should look for another home. Changing the comparison is not a solution. If households depend on housing support, the pilot must check who can get it and for how long.</Paragraph>

          <h2 id="finance" className={h2Class}>Funding homes and paying for upkeep</h2>
          <Paragraph>The funding plan needs two budgets: one to buy a home and one to run it. A target return is not a budget. The finance review also warns that recovering costs through rent can exclude lower-income households; a pilot has to test both together: covering costs and keeping homes within reach.<Reference number={1} /></Paragraph>
          <div role="region" aria-label="Pilot budget categories" tabIndex={0} className="overflow-x-auto mb-5 rounded-xl border border-ink-200 focus-visible:outline-2 focus-visible:outline-teal-700 focus-visible:outline-offset-2">
            <table className="w-full text-left text-[15px] leading-[1.6] text-ink-700">
              <caption className="text-left px-4 py-3 font-semibold text-ink bg-ink-50">The costs a pilot must plan for</caption>
              <thead><tr className="border-t border-ink-200"><th scope="col" className="px-4 py-3 font-semibold">Budget</th><th scope="col" className="px-4 py-3 font-semibold">What it needs to cover</th></tr></thead>
              <tbody><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Buying</th><td className="px-4 py-3">Purchase price, transaction costs, assessments and any work needed before people move in</td></tr><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Running</th><td className="px-4 py-3">Management, repairs, insurance, taxes, vacancies, arrears and any financing costs</td></tr><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Long-term care</th><td className="px-4 py-3">Planned replacements, energy upgrades and contingencies, with an agreed source of funding</td></tr></tbody>
            </table>
          </div>
          <Paragraph>The <Link href="/how-it-works#calculator" className={linkClass}>calculator on this website</Link> estimates the rent before costs. It does not subtract the costs above or show what is left for members. Money that is not used to buy homes earns no rent. The figure of around 3% is therefore not a net return on all the money in the fund.</Paragraph>
          <Paragraph>A pilot may assess member capital alongside the housing provider’s own money, grants, public land or other permitted financing. Each source needs documented terms, eligibility, cost and duration. We have no public subsidy, guarantee or land agreement at this point.</Paragraph>
          <Paragraph>Reserves and reinvestment also need clear rules: who contributes, who decides, what the money pays for and what happens when income falls short. Members can reinvest their rental income, but that alone does not create a fund that keeps refilling itself. Such a commitment would have to be designed and funded.</Paragraph>

          <h2 id="land" className={h2Class}>Land, ownership and secure tenancies</h2>
          <Paragraph>The legal and land arrangements for a home decide what the fund can achieve. A 2026 review of land policy describes different approaches, including public leasing and land trusts, and stresses their local context.<Reference number={2} /> These are possible arrangements to assess with partners, not features Fair Squares already operates.</Paragraph>
          <Paragraph>Before a home is funded, it must be clear who owns the land and the building, who can grant a tenancy, and which restrictions still apply after a sale or refinancing. An affordability agreement must state how long it lasts, how it is enforced and what happens if it is broken. A digital rent ceiling alone cannot stop an unlawful eviction or bind a future owner outside the agreed legal structure.</Paragraph>
          <Paragraph>Residents need clear rules on who gets a home, clear tenancy terms and a way to resolve complaints. The pilot should define rent reviews, maintenance standards and protections if the provider or the fund gets into financial difficulty. Any path to individual ownership would need separate legal and financial terms; buying fund shares does not create that right.</Paragraph>

          <h2 id="how" className={h2Class}>From a proposal to a managed home</h2>
          <Paragraph>The funding decision comes after local preparation and before day-to-day housing management. We propose these steps:</Paragraph>
          <ol className="space-y-4 list-decimal pl-6 mb-5 text-[16.5px] leading-[1.65] text-ink-700">
            <li><strong className="text-ink">Define the housing need.</strong> Residents, providers and local partners identify who needs a home, where and on what terms.</li>
            <li><strong className="text-ink">Prepare the property file.</strong> It covers the valuation, ownership, building condition, energy performance, necessary work and the full running budget.</li>
            <li><strong className="text-ink">Review the proposal.</strong> The housing council assesses the proposal, and then eligible members vote on funding. A recorded approval does not replace professional checks.</li>
            <li><strong className="text-ink">Agree the legal terms and fund.</strong> Confirm contracts, affordability conditions and available capital before committing money.</li>
            <li><strong className="text-ink">Allocate and manage the homes.</strong> The provider applies the agreed access rules, manages tenancies and handles repairs and resident concerns.</li>
            <li><strong className="text-ink">Report and review.</strong> Compare actual costs, rents and conditions with the proposal; investigate shortfalls and revise future decisions.</li>
          </ol>
          <Paragraph>The prototype shows parts of the review, voting and fund accounting. Property inspections, tenancy agreements and housing management happen outside the software. <Link href="/how-it-works" className={linkClass}>How it works</Link> explains the same process in six short steps.</Paragraph>

          <h2 id="governance" className={h2Class}>Decisions and accountability</h2>
          <Paragraph>A vote on funding is not the same as a resident’s say in their own home. The prototype checks eligibility for member votes and supports council review. A pilot must define who appoints reviewers, manages conflicts of interest and holds decision-makers accountable.</Paragraph>
          <Paragraph>Residents should help define housing standards and the decisions that affect their lives. Their tenancy rights must not depend on having capital to invest. The pilot needs clear ways for residents to be represented and to raise complaints, alongside the fund’s rules for members.</Paragraph>
          <Paragraph>The fund should publish each proposal’s assumptions, review criteria, approved terms and overall results, without exposing residents’ personal information. It must also be clear who can change the rules, pause the fund or respond to an emergency. The prototype includes rewards for taking part. These are separate from rental income, and they do not show that homes have become more affordable.</Paragraph>

          <h2 id="technology" className={h2Class}>What shared technology can add</h2>
          <Paragraph>A fund usually keeps its own books and asks members to trust them. A decentralised network keeps one shared record across independent computers. The fund’s rules can be published as code that applies in the same way to every member, and changes to the record can be seen by others, not only by the organisation running the fund.</Paragraph>
          <Paragraph>Public and private technology do different jobs, and the fund needs both:</Paragraph>
          <Points items={[
            ['Public records for the fund', 'Total deposits, reviewed proposals, funding decisions and vote totals can be open for anyone to check'],
            ['Private records for people', 'A cryptographic proof can show that a member is eligible, or that a ballot is counted only once, without publishing who they are or how they voted'],
            ['Shared control', 'Records kept by several independent parties can remain available and checkable if one of them, including Fair Squares, stops operating'],
          ]} />
          <Paragraph>The prototype includes working code for parts of this: deposits that do not publish who made them, private ballots with public totals, and proposals that can be followed from review to funding. It uses demo funds, and it is a starting point rather than a finished system. The network for a pilot should be chosen on privacy, reliability, cost, energy use and legal requirements.</Paragraph>
          <Paragraph>Technology cannot inspect a roof, sign a tenancy or decide what is fair. It can record a wrong figure as faithfully as a right one. People remain responsible for checking what goes in, correcting errors and answering to residents and members, and a pilot must define who can change the rules or pause the system.</Paragraph>

          <h2 id="privacy" className={h2Class}>Privacy and verifiable records</h2>
          <Paragraph>Members and residents should not have to make personal finances public to participate. The design explores proving eligibility and selected fund actions without publishing every record behind it. A check should answer a specific question. It should not collect information only because the technology makes it possible.</Paragraph>
          <Paragraph>Privacy is not the same as secrecy about how the fund operates. Partners still need reliable accounts, controlled access for authorised checks and a way to resolve errors. Legal duties around identity, record retention and personal data remain.</Paragraph>
          <Paragraph>The current demo uses server-managed test accounts, and the prototype still has public records. In some cases, one member’s actions can be linked to each other. It does not guarantee anonymity or an untraceable ballot. A system for real use needs an independent security and privacy review, clear rules on who holds the keys and clear responsibility for sensitive information.</Paragraph>

          <h2 id="risks" className={h2Class}>Risks and member exits</h2>
          <Paragraph>Homes last for decades, but members may need their money sooner. The fund must explain this before it accepts real money. Holding shares, or being able to transfer them, does not guarantee a buyer, a repayment date or a fixed price.</Paragraph>
          <Points items={[
            ['Property and operating risk', 'Vacancies, arrears, repairs and valuation changes can reduce income or capital value'],
            ['Liquidity risk', 'Withdrawals depend on available capital and the agreed rules; selling homes to meet exits may conflict with residents’ security'],
            ['Funding risk', 'Grants, land arrangements or other support can end or may never arrive'],
            ['Technology and custody risk', 'Software errors, lost keys or service failures can block access or damage records'],
            ['Legal and governance risk', 'The chosen structure must address applicable fund, tenancy, tax and data rules, including disputes and insolvency'],
          ]} />
          <Paragraph>Before a pilot, we need to agree how members can leave, how shares are valued, what happens in a shortfall and how residents stay protected if the fund is transferred or closed. The budget should be tested against lower rental income and higher costs. A capped return limits what members can earn. It does not remove the risk of investing or guarantee affordable homes.</Paragraph>

          <h2 id="impact" className={h2Class}>Measuring the pilot</h2>
          <Paragraph>A pilot should measure what changes for homes and households, not only the money raised or votes cast. The starting situation should be recorded before funding, with agreement on who checks the results. A pilot should track:</Paragraph>
          <Points items={[
            ['Household affordability', 'Rent, charges and energy costs relative to income, with the local comparison and its limitations'],
            ['Access and security', 'Who receives a home, whose needs remain unmet, tenancy stability and the handling of complaints'],
            ['Housing quality', 'Condition, repair response, energy performance and the resident’s experience'],
            ['Financial durability', 'Actual operating costs, vacancies, rental income, reserves and the difference between target and realised return'],
            ['Participation', 'Who has a voice, which decisions residents can influence and how conflicts are resolved'],
          ]} />
          <Paragraph>We should report what did not work as well as what did. Without a suitable comparison, we can describe changes, but we cannot claim that the fund caused them. Personal data stays protected, and the published totals should be enough for others to judge the model.</Paragraph>

          <h2 id="join" className={h2Class}>The work before a pilot</h2>
          <Paragraph>Our next step is a local housing proposal with partners who can take responsibility for delivery. That takes a clear group of residents, one or more suitable homes, an accountable provider and a legal structure that connects the fund to the homes.</Paragraph>
          <Paragraph>Before we accept real money, the partners must agree on the full budget, the affordability check, protection for tenants, decision-making and exit rules. The legal, security and privacy reviews must be complete. We will then publish whether we go ahead, change the plan or stop, and why.</Paragraph>
          <Paragraph>Residents, housing providers and municipalities can <Link href="/find-us" className={linkClass}>contact the team about shaping a pilot</Link>. Future members can try the demo to see how the funding works. It is not an investment offer.</Paragraph>

          <h2 id="conclusion" className={h2Class}>What success would mean</h2>
          <Paragraph>Success is a home a household can afford and keep, maintained by a provider with the resources to care for it. The fund should explain its contribution and its risks clearly, and give residents and members a real say.</Paragraph>
          <Paragraph>Fair Squares proposes shared funding with limited rental returns as one way to support that goal. A local pilot must show whether the financial terms, legal protections and day-to-day management work together. The software is ready to look at. The homes are the part we still have to prove.</Paragraph>

          <h2 id="sources" className={h2Class}>Sources</h2>
          <Paragraph>These sources support the policy points cited in this paper. Their authors do not endorse Fair Squares or its target return.</Paragraph>
          <ol className="list-decimal pl-6 space-y-4 text-[15px] leading-[1.65] text-ink-600">
            <li id="source-1" className="scroll-mt-24"><a className={linkClass} href="https://equalhouse.eu/media/Publications/Making_Housing_Affordable/D5.1_%2029.06.2026_Finance_Final.pdf" target="_blank" rel="noopener noreferrer">Affordable Housing Review, D5.1: Finance chapter</a>. Michelle Norris, Lucy O’Hara, Alice Earley and Mark Stephens, June 2026. Introduction, printed pp. 17–18; internal-finance discussion, pp. 62–63; conclusions, pp. 70–72. Supports the distinction between capital and operating finance, the affordability limits of cost recovery and the role of context.</li>
            <li id="source-2" className="scroll-mt-24"><a className={linkClass} href="https://equalhouse.eu/media/Publications/Making_Housing_Affordable/D5.1_%2029.06.2026_Land_Final.pdf" target="_blank" rel="noopener noreferrer">Affordable Housing Review, D5.1: Land chapter</a>, June 2026. Operational context and conclusions, printed pp. 115–116. Supports assessing land tools in their local context.</li>
            <li id="source-3" className="scroll-mt-24"><a className={linkClass} href="https://www.housing2030.org/about-housing2030/" target="_blank" rel="noopener noreferrer">Housing2030: published toolkit overview</a>. Summarises the 2021 report’s land, finance, governance and environmental/energy policy areas. We used this overview, not the full report.</li>
          </ol>
        </article>
      </div>
    </section>
  </>
}
