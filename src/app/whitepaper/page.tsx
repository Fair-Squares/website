import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'

export const dynamic = 'force-static'
export const revalidate = false

const title = 'Shared funding for affordable homes | Fair Squares whitepaper'
const description = 'The housing problem, Fair Squares’ proposed fund, affordability and operating costs, resident rights, governance and the path to a local pilot.'
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: '/whitepaper', siteName: 'Fair Squares', type: 'article', locale: 'en_US' },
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
  ['sources', 'Sources and reading scope'],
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

export default function WhitepaperPage() {
  return <>
    <section className="pt-16 pb-10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="max-w-[760px]">
          <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Whitepaper</div>
          <h1 className="font-display font-black text-[clamp(32px,3.8vw,52px)] leading-[1.08] tracking-[-.02em] text-ink mt-4">Shared funding for affordable homes</h1>
          <p className="text-lg leading-[1.6] text-ink-600 mt-[18px]">Fair Squares connects community funding with local housing needs. This paper explains the proposed fund, the homes and rights it should support, and the work needed for a pilot.</p>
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
            <p className="font-display font-bold text-[clamp(18px,1.9vw,24px)] leading-[1.4] text-ink">A safe home people can afford and rely on. Funding that serves that purpose, with clear limits on returns and clear responsibilities.</p>
            <p className="text-[15px] leading-[1.6] text-ink-700 mt-3">The current prototype uses test accounts and demo funds. It demonstrates selected fund mechanics, not housing already delivered. The return figure below is a design target, not a guaranteed outcome.</p>
          </div>

          <h2 id="problem" className={`${h2Class} !mt-0 !pt-0 !border-t-0`}>The housing problem</h2>
          <Paragraph>A home needs to be affordable to live in, not only affordable to finance. Rent, service charges and energy bills compete with food, transport and other household needs. An insecure tenancy or an unaffordable repair can undermine a household even when the advertised rent looks lower than nearby alternatives.</Paragraph>
          <Paragraph>The European housing data on this website measures housing-cost overburden, not everyone who cannot find a suitable home. It also cannot tell us which homes a local community needs. We use the <Link href="/housing-stats" className={linkClass}>sourced housing data and its methodology</Link> as context, then need local evidence on incomes, housing conditions and access.</Paragraph>
          <Paragraph>Housing finance must bridge large upfront purchase or construction costs and the income received over a home’s life. The 2026 finance review distinguishes that capital funding from revenue for management, maintenance and upgrades. Raising purchase money alone does not fund a lasting housing service.<Reference number={1} /></Paragraph>
          <Paragraph>A funding platform cannot resolve every shortage, land constraint or household income gap. Policy research treats finance, land, governance and energy standards as connected tools rather than one universal blueprint.<Reference number={3} /> Fair Squares focuses on the funding and decision-making part, working alongside the organisations responsible for housing.</Paragraph>

          <span id="solution" className="block scroll-mt-24" aria-hidden="true" />
          <h2 id="intro" className={h2Class}>What Fair Squares is</h2>
          <Paragraph>Fair Squares is developing a community-funded housing model. Eligible members pool capital, review housing proposals and participate in funding decisions. The aim is to support affordable homes while limiting the rental return expected by capital providers.</Paragraph>
          <Paragraph>Members participate in a fund rather than buy a piece of legal title to a particular home. A housing provider would manage homes and tenancies. Residents’ rights must come from enforceable housing agreements, not depend on buying investment shares.</Paragraph>
          <Paragraph>The prototype demonstrates deposits, fund records, reviewed proposals, member votes and rental-income mechanics. It is built with decentralised technology, but the model does not depend on one network, and the choice for a pilot is still open. The software is one part of the model; legal ownership, property management and resident protections require separate arrangements.</Paragraph>

          <h2 id="vision" className={h2Class}>The commitments behind the model</h2>
          <Paragraph>We want to connect the fund’s financial terms to a housing purpose. A pilot should put these commitments into agreements and measure whether they hold:</Paragraph>
          <Points items={[
            ['Affordability', 'Set rents with local partners, compare them with similar homes nearby, and check total housing costs against household incomes'],
            ['Limited return', 'Use an annual rental-return target of around 3%, without promising a guaranteed or net investor yield'],
            ['Secure homes', 'Agree tenancy terms, repair responsibilities and rent-review rules before residents move in'],
            ['Shared responsibility', 'Give fund members a defined role in funding decisions and establish a separate, meaningful role for residents'],
            ['Long-term care', 'Pay for management, maintenance and future upgrades rather than leave those costs unresolved'],
          ]} />
          <Paragraph>These commitments guide the proposed model. They are not evidence that Fair Squares has already achieved permanent affordability, resident ownership or a completed housing programme.</Paragraph>

          <h2 id="affordability" className={h2Class}>Affordability for households</h2>
          <Paragraph>A discount to market rent and affordability for a household answer different questions. A home can be below market and still cost more than a resident can pay. A pilot needs both a defensible local rent comparison and a household-budget assessment.</Paragraph>
          <Paragraph>Compare like-for-like homes by location, size, condition and tenancy terms. Record the date and source of the comparison, and distinguish advertised rents from agreed rents. Include service charges and expected energy costs when assessing a resident’s budget. Do not treat the statistical overburden threshold as a recommended rent or a promise of comfort below that threshold.</Paragraph>
          <Paragraph>The prototype’s expected rent is linked to acquisition value. At the illustrative 3% annual parameter, a €275,000 home produces €687 monthly rent after whole-euro flooring. Against an assumed €1,000 monthly comparison, that is 31.3% lower. Against €600, it is higher, so this funding would not lower the rent. These are arithmetic examples, not observed city rents.</Paragraph>
          <Paragraph>If a home fails the affordability check, the model needs a different purchase price, funding arrangement or property. It cannot force a favourable result by changing the comparison. If household support is necessary, eligibility and continuing availability must be verified rather than assumed.</Paragraph>

          <h2 id="finance" className={h2Class}>Funding homes and paying for upkeep</h2>
          <Paragraph>The funding plan needs two budgets: one to acquire a home and another to operate it. A target return is not a complete budget. The finance review also warns that recovering costs through rent can exclude lower-income households; covering costs and keeping homes accessible must be tested together.<Reference number={1} /></Paragraph>
          <div role="region" aria-label="Pilot budget categories" tabIndex={0} className="overflow-x-auto mb-5 rounded-xl border border-ink-200 focus-visible:outline-2 focus-visible:outline-teal-700 focus-visible:outline-offset-2">
            <table className="w-full text-left text-[15px] leading-[1.6] text-ink-700">
              <caption className="text-left px-4 py-3 font-semibold text-ink bg-ink-50">The costs a pilot must allocate</caption>
              <thead><tr className="border-t border-ink-200"><th scope="col" className="px-4 py-3 font-semibold">Budget</th><th scope="col" className="px-4 py-3 font-semibold">What it needs to cover</th></tr></thead>
              <tbody><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Acquisition</th><td className="px-4 py-3">Purchase price, transaction costs, assessments and any works needed before occupation</td></tr><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Operation</th><td className="px-4 py-3">Management, repairs, insurance, taxes, vacancies, arrears and any financing costs</td></tr><tr className="border-t border-ink-200"><th scope="row" className="px-4 py-3 align-top font-semibold">Long-term care</th><td className="px-4 py-3">Planned replacements, energy upgrades and contingencies, with an agreed source of funding</td></tr></tbody>
            </table>
          </div>
          <Paragraph>The <Link href="/#calculator" className={linkClass}>website’s funding calculator</Link> estimates acquisition-linked gross rent. It does not deduct those costs or establish the amount available to investors after them. Cash not used to acquire homes earns no rental income in that scenario. The around-3% figure must not be read as a net return on all contributed capital.</Paragraph>
          <Paragraph>A pilot may assess member capital alongside provider resources, grants, public land arrangements or other permitted financing. Each source needs documented terms, eligibility, cost and duration. No public subsidy, guarantee or preferential land agreement is secured by the prototype.</Paragraph>
          <Paragraph>Reserves and reinvestment also need explicit rules: who contributes, who decides, what the money pays for and what happens when income falls short. Fair Squares is not an established revolving fund simply because members can reinvest. A lasting replenishment commitment would need to be designed and funded.</Paragraph>

          <h2 id="land" className={h2Class}>Land, ownership and secure tenancies</h2>
          <Paragraph>The home’s legal and land arrangements shape what the fund can achieve. The 2026 land review describes different approaches, including public leasing and land trusts, and stresses their local context.<Reference number={2} /> These are possible arrangements to assess with partners, not features Fair Squares already operates.</Paragraph>
          <Paragraph>Before funding, establish who owns the land and building, who can grant a tenancy, and which restrictions survive a sale or refinancing. An affordability commitment must specify its duration, enforcement and remedies. A digital rent ceiling alone cannot stop an unlawful eviction or bind a future owner outside the agreed legal structure.</Paragraph>
          <Paragraph>Residents need understandable allocation criteria, tenancy terms and a route to resolve complaints. The pilot should define rent reviews, maintenance standards and protections if the provider or fund encounters financial difficulty. Any path to individual ownership would need separate legal and financial terms; buying fund shares does not create that right.</Paragraph>

          <h2 id="how" className={h2Class}>From a proposal to a managed home</h2>
          <Paragraph>The funding decision sits between local preparation and ongoing housing management. The proposed sequence is:</Paragraph>
          <ol className="space-y-4 list-decimal pl-6 mb-5 text-[16.5px] leading-[1.65] text-ink-700">
            <li><strong className="text-ink">Define the housing need.</strong> Residents, providers and local partners identify who needs a home, where and on what terms.</li>
            <li><strong className="text-ink">Prepare the property dossier.</strong> Establish valuation, ownership, building condition, energy performance, required works and the full operating budget.</li>
            <li><strong className="text-ink">Review the proposal.</strong> The housing council assesses the proposal before an eligible-member funding vote. A recorded approval is not a substitute for professional due diligence.</li>
            <li><strong className="text-ink">Agree the legal terms and fund.</strong> Confirm contracts, affordability conditions and available capital before committing money.</li>
            <li><strong className="text-ink">Allocate and manage the homes.</strong> The provider applies the agreed access rules, manages tenancies and handles repairs and resident concerns.</li>
            <li><strong className="text-ink">Report and review.</strong> Compare actual costs, rents and conditions with the proposal; investigate shortfalls and revise future decisions.</li>
          </ol>
          <Paragraph>The prototype demonstrates parts of review, voting and fund accounting. The property inspections, tenancy agreements and housing-management work must happen outside the software. The <Link href="/how-it-works" className={linkClass}>funding process and technical walkthrough</Link> explain the current interface.</Paragraph>

          <h2 id="governance" className={h2Class}>Decisions and accountability</h2>
          <Paragraph>A funding vote and a resident’s say in their home are not interchangeable. The prototype checks eligibility for member votes and supports council review. A pilot must define who appoints reviewers, manages conflicts of interest and holds decision-makers accountable.</Paragraph>
          <Paragraph>Residents should help define housing standards and the decisions that affect their lives. Their tenancy rights must not depend on having capital to invest. The pilot needs clear routes for resident representation, complaints and escalation, alongside the fund’s member rules.</Paragraph>
          <Paragraph>Publish the proposal’s assumptions, review criteria, approved funding terms and aggregate outcomes without exposing residents’ personal information. Define who can change parameters, pause operations or respond to an emergency. Participation rewards are separate from rental income and cannot stand in for evidence of housing benefit.</Paragraph>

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
          <Paragraph>Members and residents should not have to make personal finances public to participate. The design explores proving eligibility and selected fund actions without publishing every underlying record. Verification should answer a defined question, not collect information because the technology allows it.</Paragraph>
          <Paragraph>Privacy is not the same as secrecy about how the fund operates. Partners still need reliable accounts, controlled access for authorised checks and a way to resolve errors. Legal duties around identity, record retention and personal data remain.</Paragraph>
          <Paragraph>The current demo uses server-managed test accounts, and the prototype still has public records and known transaction-linkage risks. It is not a guarantee of anonymity or an untraceable ballot. A production design needs an independent security and privacy review, a custody model and clear responsibility for sensitive information.</Paragraph>

          <h2 id="risks" className={h2Class}>Risks and member exits</h2>
          <Paragraph>Housing is a long-lived asset; members may need their money sooner. The fund must explain that mismatch before accepting real capital. A recorded balance or a share-transfer feature does not guarantee a buyer, a redemption date or an unchanged price.</Paragraph>
          <Points items={[
            ['Property and operating risk', 'Vacancies, arrears, repairs and valuation changes can reduce income or capital value'],
            ['Liquidity risk', 'Withdrawals depend on available capital and the agreed rules; selling homes to meet exits may conflict with residents’ security'],
            ['Funding risk', 'Grants, land arrangements or other support can expire or fail to materialise'],
            ['Technology and custody risk', 'Contract defects, key loss or service failures can prevent access or compromise records'],
            ['Legal and governance risk', 'The chosen structure must address applicable fund, tenancy, tax and data rules, including disputes and insolvency'],
          ]} />
          <Paragraph>Before a pilot, define exit terms, valuation methods, shortfall procedures and how resident protections continue during a transfer or wind-down. Stress-test lower rental income and higher costs. A capped target return limits expectations; it does not remove investment risk or guarantee the social outcome.</Paragraph>

          <h2 id="impact" className={h2Class}>Measuring the pilot</h2>
          <Paragraph>Measure the homes and household outcomes, not only the money raised or votes cast. Record a baseline before funding and agree who checks the results. A pilot should track:</Paragraph>
          <Points items={[
            ['Household affordability', 'Rent, charges and energy costs relative to income, with the local comparison and its limitations'],
            ['Access and security', 'Who receives a home, whose needs remain unmet, tenancy stability and the handling of complaints'],
            ['Housing quality', 'Condition, repair response, energy performance and the resident’s experience'],
            ['Financial durability', 'Actual operating costs, vacancies, rental income, reserves and the difference between target and realised return'],
            ['Participation', 'Who has a voice, which decisions residents can influence and how conflicts are resolved'],
          ]} />
          <Paragraph>Report what did not work as well as what did. Without a suitable comparison, describe observed changes rather than claim the fund caused them. Keep personal household data protected and publish enough aggregate evidence to assess the model.</Paragraph>

          <h2 id="join" className={h2Class}>The work before a pilot</h2>
          <Paragraph>Our next step is a local housing proposal with partners who can take responsibility for delivery. That work needs a defined resident group, a suitable property or portfolio, an accountable provider and a legal structure connecting the fund to the homes.</Paragraph>
          <Paragraph>Before real money is accepted, agree the complete budget, affordability test, tenancy protections, governance and exit rules. Complete the necessary regulatory, security and privacy reviews. Publish the decision to proceed, revise or stop against those criteria.</Paragraph>
          <Paragraph>Residents, housing providers and municipalities can <Link href="/find-us" className={linkClass}>contact the team about shaping a pilot</Link>. Prospective members can explore the demo to understand the funding flow, without treating it as an investment offer.</Paragraph>

          <h2 id="conclusion" className={h2Class}>What success would mean</h2>
          <Paragraph>Success is a home a household can afford and keep, maintained by a provider with the resources to care for it. The fund should make its contribution and risks understandable, while giving residents and members a defined say.</Paragraph>
          <Paragraph>Fair Squares proposes shared funding with limited rental returns as one way to support that goal. A local pilot must show whether the financial terms, legal protections and day-to-day management work together. The software is ready to be examined; the housing outcome still needs to be demonstrated.</Paragraph>

          <h2 id="sources" className={h2Class}>Sources and reading scope</h2>
          <Paragraph>The references below support the specific policy points cited in this paper. They do not endorse Fair Squares or verify its return target.</Paragraph>
          <ol className="list-decimal pl-6 space-y-4 text-[15px] leading-[1.65] text-ink-600">
            <li id="source-1" className="scroll-mt-24"><a className={linkClass} href="https://equalhouse.eu/media/Publications/Making_Housing_Affordable/D5.1_%2029.06.2026_Finance_Final.pdf" target="_blank" rel="noopener noreferrer">Affordable Housing Review, D5.1: Finance chapter</a>. Michelle Norris, Lucy O’Hara, Alice Earley and Mark Stephens, June 2026. Introduction, printed pp. 17–18; internal-finance discussion, pp. 62–63; conclusions, pp. 70–72. Supports the distinction between capital and operating finance, the affordability limits of cost recovery and the role of context.</li>
            <li id="source-2" className="scroll-mt-24"><a className={linkClass} href="https://equalhouse.eu/media/Publications/Making_Housing_Affordable/D5.1_%2029.06.2026_Land_Final.pdf" target="_blank" rel="noopener noreferrer">Affordable Housing Review, D5.1: Land chapter</a>, June 2026. Operational context and conclusions, printed pp. 115–116. Supports assessing land tools within local ownership, policy and housing conditions.</li>
            <li id="source-3" className="scroll-mt-24"><a className={linkClass} href="https://www.housing2030.org/about-housing2030/" target="_blank" rel="noopener noreferrer">Housing2030: published toolkit overview</a>. Summarises the 2021 report’s land, finance, governance and environmental/energy policy areas. This paper relies on the accessible overview, not a claimed review of the full report.</li>
          </ol>
        </article>
      </div>
    </section>
  </>
}
