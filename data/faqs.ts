// FAQ pages under /faq/[slug]. Questions and answers are copied verbatim
// from the approved content in content-import/ — edit wording there first,
// then mirror it here. Intros are page summaries (also used as the meta
// description) and are not part of the imported content.

export type FaqCategory =
  | "Commercial"
  | "Corporate and M&A"
  | "Health and regulatory"
  | "Dispute resolution"
  | "Employment"
  | "Migration";

export type Faq = { question: string; answer: string };

export type FaqTopic = {
  category: FaqCategory;
  title: string;
  slug: string;
  intro: string;
  faqs: Faq[];
};

/** Date of the last approved content change (change log, 24 Nov 2026). Used as sitemap lastmod. */
export const FAQ_LAST_UPDATED = "2026-11-24";

/** Sanity author slug shown in the byline on every FAQ page. */
export const FAQ_AUTHOR_SLUG = "aloizio";

export const faqTopics: FaqTopic[] = [
  {
    category: "Commercial",
    title: "Contracts",
    slug: "contracts",
    intro:
      "Straight answers on commercial contracts: when a verbal deal is enough, what goes wrong most often, online templates, unfair contract terms and how long a review takes.",
    faqs: [
      {
        question: "Do I need a written contract, or is a verbal agreement enough?",
        answer:
          "A verbal agreement can be binding. The problem is proving what was agreed when the relationship sours, which is exactly when memories diverge. Written contracts are not about distrust, they are about having one version of the deal that both sides can point to. Some contracts must be in writing to be enforceable at all, including contracts for the sale of land and guarantees.",
      },
      {
        question: "What actually goes wrong in the contracts we see?",
        answer:
          "Three things, repeatedly. Scope that was never pinned down, so neither side agrees what was promised. No termination clause, so you cannot exit without a fight. And liability sitting entirely with one party because nobody read clause 14. None of these are exotic. All of them are cheaper to fix before signing than to argue about afterwards.",
      },
      {
        question: "Can I just use a template I found online?",
        answer:
          "For a low-value, low-risk arrangement, sometimes. The risk is that a template is drafted for a different jurisdiction, a different business model, or a different risk profile to yours, and you cannot tell which parts matter until something breaks. Templates also tend to be silent on the things that are specific to your deal, which is usually where the money is.",
      },
      {
        question: "What are unfair contract terms and do they apply to my business?",
        answer:
          "Since 9 November 2023, the unfair contract terms regime carries civil penalties, and a business counts as a small business if it has fewer than 100 employees or annual turnover under $10 million. If you use standard form contracts with consumers or small businesses, a term that creates a significant imbalance and is not reasonably necessary to protect your interests can be declared void, and you can be penalised for including it. Automatic rollover clauses, unilateral variation clauses and broad indemnities are the usual suspects.",
      },
      {
        question: "How long should a contract review take?",
        answer:
          "For a standard commercial agreement, usually a few hours. We will tell you the range before we start and give you a fixed fee where the scope is clear. If a document is going to take significantly longer than estimated, you hear that from us before the time is spent, not on the invoice.",
      },
    ],
  },
  {
    category: "Commercial",
    title: "Structuring",
    slug: "structuring",
    intro:
      "How to think about business structure, from when a single company stops being enough to holding companies, the tax cost of restructuring and how you hold your own shares.",
    faqs: [
      {
        question: "When does a single entity stop being enough?",
        answer:
          "When the business accumulates something worth protecting that is separable from the trading activity. Intellectual property, real property, accumulated profits, or a second business line with a different risk profile. The trigger is usually value, not revenue. A business turning over $2 million with nothing but receivables may not need a second entity. One turning over $800,000 with a valuable brand and a patent probably does. You can start simple and restructure later, and most businesses do, but restructuring early is a cost and restructuring late is a tax event.",
      },
      {
        question: "What is a multi-entity structure and why would I need one?",
        answer:
          "Two or more related entities, each doing a different job. The common pattern is an operating company that trades and carries the risk, and a separate entity that holds the valuable assets and licences them to the operating company. If the operating company fails, the assets are not in the pool available to creditors.",
      },
      {
        question: "Do I need a holding company?",
        answer:
          "Not always, and they are recommended more often than they are needed. A holding company earns its place where you want to separate assets from trading risk, where you are running multiple business lines, or where you are planning a sale of one part of the business and not the rest. It adds entities, accounts and compliance, so the protection has to be worth the overhead.",
      },
      {
        question: "What does restructuring cost me in tax?",
        answer:
          "That depends on what you are moving and when. Transferring assets can trigger capital gains tax and stamp duty, though rollover relief and the small business CGT concessions may be available depending on your circumstances. We work this through with your accountant rather than around them, because the structure and the tax position have to land together.",
      },
      {
        question: "Should I hold my shares personally or through a trust or company?",
        answer:
          "It changes how distributions are taxed, what happens on a sale, and how exposed the shares are if something goes wrong in your personal affairs. Holding through a discretionary trust can give flexibility on distributions and a measure of protection, but it complicates access to some CGT concessions and is harder to unwind. There is no default answer, and the right one depends on who else is in your household and what you expect the exit to look like.",
      },
      {
        question: "I have been asked for a personal guarantee. Should I sign it?",
        answer:
          "Sometimes there is no realistic alternative, particularly on a commercial lease or early-stage finance. What matters is the scope: what it covers, for how long, whether it is capped, and whether it survives a sale of the business. An uncapped, indefinite guarantee is a very different thing to a capped one that falls away after twelve months of clean payment history.",
      },
    ],
  },
  {
    category: "Commercial",
    title: "Privacy & compliance",
    slug: "privacy-compliance",
    intro:
      "Where Australian privacy law stands for small businesses, what has actually changed, responding to a data breach, and when GDPR and US state laws reach an Australian business.",
    faqs: [
      {
        question: "My business turns over less than $3 million. Does the Privacy Act apply to me?",
        answer:
          "As at November 2026, the small business exemption is still in place, so most businesses with annual turnover of $3 million or less are not bound by the Australian Privacy Principles. That exemption has been proposed for removal, but no Bill has been introduced and there is no commencement date. Be careful with the commentary on this, because a lot of it says the exemption ends in December 2026 and that is not correct.",
      },
      {
        question: "So what has actually changed?",
        answer:
          "Two things that reach you whether or not you are covered by the Privacy Act. Since 10 June 2025, there is a statutory tort for serious invasions of privacy, which means an individual can sue you directly for damages, including for emotional distress, without waiting for a regulator and without proving financial loss. There are also new criminal offences for doxxing. Neither is limited by the small business exemption.",
      },
      {
        question: "What happens on 10 December 2026?",
        answer:
          "If you are covered by the Privacy Act, your privacy policy must describe certain automated decisions from that date. That means where a computer program uses personal information to make, or substantially help make, a decision that significantly affects someone’s rights or interests, you have to disclose the kinds of information used and the kinds of decisions made. If you use AI screening, automated eligibility checks or algorithmic pricing, this applies to you. The Children’s Online Privacy Code is due around the same time.",
      },
      {
        question: "We had a data breach. What do we have to do?",
        answer:
          "If you are covered by the Privacy Act and the breach is likely to result in serious harm, you must assess it and notify the OAIC and affected individuals under the Notifiable Data Breaches scheme. The assessment window is tight and the penalties for getting it wrong have increased. Call us before you send anything to customers, because the first communication sets the tone for everything that follows.",
      },
      {
        question: "We are selling to customers in Europe. Does GDPR apply to us?",
        answer:
          "It can, and this is where the Australian small business exemption gives you no protection at all. GDPR reaches businesses outside the EU that offer goods or services to people in the EU, or that monitor the behaviour of people in the EU, and there is no turnover threshold. Complying means more than an updated privacy policy: a lawful basis for each processing activity, data subject rights such as erasure and portability, 72 hour breach notification to a supervisory authority, and in many cases an appointed EU representative. Penalties run to the higher of EUR 20 million or 4 per cent of global annual turnover.",
      },
      {
        question: "What about the United States?",
        answer:
          "There is no federal equivalent, which makes it harder rather than easier. The US regulates privacy state by state, and a growing number of states now have comprehensive privacy laws with their own thresholds, definitions and consumer rights. California is the one most businesses encounter first, and sector-specific rules sit on top, particularly for health and financial data. The practical approach is to map where your customers and your data actually are before you buy a compliance product, because most of the cost in this area is spent solving for jurisdictions a business has not yet reached.",
      },
    ],
  },
  {
    category: "Corporate and M&A",
    title: "Capital raises",
    slug: "capital-raises",
    intro:
      "What it takes to close a funding round: the documents, the terms that matter more than valuation, realistic timeframes and working opposite the investor's lawyers.",
    faqs: [
      {
        question: "What documents do I need to close a round?",
        answer:
          "For a priced round: a subscription agreement, an updated shareholders agreement, board and shareholder resolutions, share certificates and an ASIC lodgement within the statutory window. A convertible round is lighter but the register still has to be updated properly. If you are issuing to more than 20 investors or raising more than $2 million in 12 months, the disclosure rules under Chapter 6D come into play.",
      },
      {
        question: "Which terms matter more than the valuation?",
        answer:
          "Liquidation preference, anti-dilution, board composition and reserved matters. These decide what a founder actually walks away with in the outcomes nobody models at the time. They are also much harder to renegotiate at the next round than they are to get right now, because the next investor will want at least what the last one got.",
      },
      {
        question: "How long does a raise take?",
        answer:
          "Four to eight weeks from signed term sheet to funds in the account is typical where diligence is straightforward. The delays are almost never legal drafting. They are an incomplete cap table, missing board minutes, or IP that was never formally assigned to the company by the founders or contractors who built it.",
      },
      {
        question: "Can you act for us if the investor has their own lawyers?",
        answer:
          "Yes, and that is the usual position. We act for one side and the documents get negotiated between the two sets of advisers. We will tell you early which points are worth spending negotiating capital on and which are market standard, so you are not burning goodwill on terms you were always going to accept.",
      },
    ],
  },
  {
    category: "Corporate and M&A",
    title: "SAFE notes",
    slug: "safe-notes",
    intro:
      "How SAFE notes work for founders: pre-money versus post-money, how the cap and discount interact, what happens without a priced round and why to model conversion first.",
    faqs: [
      {
        question: "What is a SAFE and why do founders use them?",
        answer:
          "A simple agreement for future equity. The investor pays now and receives shares later, converting at a future priced round. It defers the valuation argument, which is why it suits early rounds where nobody can sensibly value the business yet. It is also faster and cheaper to document than a priced round.",
      },
      {
        question: "Pre-money or post-money - does it matter?",
        answer:
          "It matters a great deal. It decides who bears the dilution from other SAFEs issued in the same period. A post-money SAFE fixes the investor’s percentage after all SAFEs convert, which means every subsequent SAFE dilutes the founders rather than the earlier investors. Post-money has become more common and founders often sign it without being told what it does.",
      },
      {
        question: "How do the cap and the discount work together?",
        answer:
          "The investor usually gets whichever gives them more shares. A low cap in a round that prices well above it turns a modest cheque into a materially larger shareholding than the headline number suggests. Stack three or four SAFEs with different caps over eighteen months and the combined conversion can take a much bigger bite than founders expect.",
      },
      {
        question: "What if we never do a priced round?",
        answer:
          "That depends entirely on the conversion triggers in your document. Most SAFEs convert on a liquidity event or at a long stop date. Some do not, which leaves the investor holding an instrument with no conversion path and no obvious remedy. Read that clause before you sign, not after.",
      },
      {
        question: "Should we model the conversion first?",
        answer:
          "Yes. The modelling takes very little time and it is the difference between making a decision with the dilution in front of you and discovering it at the priced round. We do this as a matter of course before a founder signs.",
      },
    ],
  },
  {
    category: "Corporate and M&A",
    title: "Buy & sell side (Mergers and Acquisitions)",
    slug: "buy-sell-side",
    intro:
      "The questions that come up when buying or selling a business: share versus asset sales, preparing for sale, warranties and indemnities, and earn-outs.",
    faqs: [
      {
        question: "Share sale or asset sale - what is the difference?",
        answer:
          "In a share sale the buyer acquires the company and everything in it, including the liabilities. In an asset sale the buyer picks the assets it wants and generally leaves the liabilities behind. That changes the tax treatment for both sides, whether third party consents are needed on key contracts and leases, and what employees are entitled to. It is settled early and is painful to unwind.",
      },
      {
        question: "What should I be doing before I go to market?",
        answer:
          "The preparation that affects the price starts well before a buyer appears. Clean financial records, documented IP ownership, signed employment contracts, resolved shareholder arrangements and no loose ends on the register. Every gap found in diligence becomes either a price reduction or a warranty you have to give.",
      },
      {
        question: "What are warranties and indemnities, and how exposed am I?",
        answer:
          "Warranties are statements about the business that the buyer relies on, and if they turn out to be wrong the buyer can claim. Indemnities are promises to cover a specific identified risk. Your exposure is managed through the disclosure letter, liability caps and time limits, and getting those right is usually where most of the negotiation happens on a sale.",
      },
      {
        question: "What is an earn-out and should I accept one?",
        answer:
          "An earn-out defers part of the price and ties it to the business hitting targets after completion. Buyers like them because they bridge a valuation gap. The risk for a seller is that you no longer control the business that has to hit the targets. If you accept one, the protections around how the business is run during the earn-out period matter as much as the targets themselves.",
      },
    ],
  },
  {
    category: "Health and regulatory",
    title: "Telehealth",
    slug: "telehealth",
    intro:
      "What a telehealth business needs to get right: operating across Australia, prescribing rules, who carries liability, and what to have in place before launch.",
    faqs: [
      {
        question: "Can I run a telehealth service from anywhere in Australia?",
        answer:
          "Clinically, practitioners must be registered with AHPRA and practise within their scope wherever the patient is located. Commercially, the structure matters: who holds the patient relationship, who employs or contracts the practitioners, and who is responsible if something goes wrong. We see a lot of telehealth platforms where the legal structure does not match how the service actually operates.",
      },
      {
        question: "What are the rules on prescribing by telehealth?",
        answer:
          "They have tightened, particularly for higher-risk medicines. For cosmetic injectables, AHPRA’s guidelines since 2 September 2025 require a real time consultation, in person or by video, before a Schedule 4 cosmetic medicine is prescribed. Prescribing from a text message, an email or an online questionnaire alone is expressly not acceptable practice. Other categories have their own requirements, and the direction across the board is away from asynchronous prescribing.",
      },
      {
        question: "Who is liable if a telehealth consultation goes wrong - the platform or the practitioner?",
        answer:
          "Usually both, in different ways. The practitioner carries clinical responsibility and professional obligations. The platform carries responsibility for the service it holds out, the terms it contracts on, and the systems it builds. Platforms often assume a contractor clause pushes all risk to the practitioner. It rarely does, particularly where the platform controls triage, booking and clinical protocols.",
      },
      {
        question: "What do I need in place before launching a telehealth product?",
        answer:
          "At minimum: practitioner engagement terms that match how the service actually runs, patient terms and consent, a privacy policy that reflects the health information you collect, clinical governance documentation, and a view on whether any component is a regulated therapeutic good or a medical device. Health data is sensitive information, so the privacy obligations are stricter than for ordinary customer data.",
      },
    ],
  },
  {
    category: "Health and regulatory",
    title: "AHPRA",
    slug: "ahpra",
    intro:
      "AHPRA advertising rules for health services: testimonials, Google reviews, influencers, penalties and what to do about old social posts.",
    faqs: [
      {
        question: "Can I use patient testimonials in my advertising?",
        answer:
          "No. Section 133 of the Health Practitioner Regulation National Law prohibits testimonials about a regulated health service, and this is the single most misunderstood rule in health marketing. It catches reviews you solicit, video testimonials, case studies that identify patients, quotes about treatment outcomes, and comments on channels you control. Where you cannot moderate reviews, AHPRA suggests turning them off.",
      },
      {
        question: "What about Google reviews I did not ask for?",
        answer:
          "Unsolicited reviews on a platform you do not control are generally treated differently to advertising you put out. The problem starts when you share, repost or respond in a way that adopts the review as part of your advertising. Do not use them in your own marketing material.",
      },
      {
        question: "Can I work with influencers?",
        answer:
          "Not for cosmetic procedures. Since 2 September 2025 the guidelines for advertising higher risk non-surgical cosmetic procedures ban influencer testimonials outright, paid or gifted, and ban advertising cosmetic procedures to anyone under 18. For other health services the advertiser remains responsible for what an influencer says on its behalf, so your briefing documents and contract terms are the practical protection.",
      },
      {
        question: "What are the penalties if we get this wrong?",
        answer:
          "Advertising offences under the National Law carry penalties of up to $60,000 for an individual and $120,000 for a body corporate per offence, and the conduct can also be dealt with as a professional matter. The more common outcome is a direction to amend, but repeated or serious breaches escalate. Early correction materially affects where a matter lands.",
      },
      {
        question: "We have years of old social posts. Do those count?",
        answer:
          "Yes. Historical posts that remain published have to comply with the current rules. Work through the archive, fix or remove what does not comply, and keep a remediation log showing what you changed and when. That log matters if a complaint arrives.",
      },
    ],
  },
  {
    category: "Health and regulatory",
    title: "TGA advertising",
    slug: "tga-advertising",
    intro:
      "How the Therapeutic Goods Advertising Code applies to your marketing: which products it covers, naming prescription medicines, overlap with AHPRA and responding to the TGA.",
    faqs: [
      {
        question: "Which products does the Advertising Code apply to?",
        answer:
          "Therapeutic goods advertised to the public: medicines, medical devices and biologicals. Whether something is a therapeutic good turns on the claims made about it, not the category label on the box. A cosmetic or supplement marketed with a therapeutic claim can be pulled into the regime, which is how a lot of businesses find out the hard way.",
      },
      {
        question: "Can I name a prescription medicine in my marketing?",
        answer:
          "Generally no. Advertising prescription only and most pharmacist only medicines to the public is prohibited. This catches brand names, and it catches the workarounds people try, including abbreviations, emojis and the “you know the one” phrasing that is common on social media. If your service involves an S4 medicine, the compliant approach is to advertise the consultation, not the drug.",
      },
      {
        question: "Do these rules overlap with AHPRA?",
        answer:
          "Often, yes. A registered practitioner advertising a regulated product can be caught by both the Therapeutic Goods Advertising Code and the National Law advertising provisions, and the two regimes do not say identical things. Complying with one is not a defence to the other.",
      },
      {
        question: "The TGA has contacted us. What now?",
        answer:
          "Do not respond off the cuff and do not quietly delete the material without recording what was there. Outcomes range from a request to amend through to directions, infringement notices and penalties, and how you respond in the first week has a real effect on where it ends up. Call us before you reply.",
      },
    ],
  },
  {
    category: "Dispute resolution",
    title: "Founder and shareholder disputes",
    slug: "founder-shareholder-disputes",
    intro:
      "What to do when founders or shareholders fall out: your options, minority shareholder rights, a departing founder's equity and access to company information.",
    faqs: [
      {
        question: "Two founders have fallen out. What are our options?",
        answer:
          "First question is always what the documents say. A shareholders agreement usually sets out what happens on a deadlock, how shares are valued, who can force a buyout and on what terms. If you have one and it works, the dispute becomes a negotiation inside a known framework. If you do not have one, or it is silent on the thing that has actually gone wrong, the dispute becomes a much broader argument and the Corporations Act starts doing work the agreement should have done.",
      },
      {
        question: "What can a minority shareholder actually do?",
        answer:
          "More than most people assume. Section 232 of the Corporations Act allows a court to intervene where the conduct of a company's affairs is contrary to the interests of members as a whole, or oppressive, unfairly prejudicial or unfairly discriminatory against a member. The most common order is that the majority buy out the minority at a value the court sets. There is also the just and equitable winding up ground, which is the nuclear option and is treated as one.",
      },
      {
        question: "One founder wants to leave. What happens to their equity?",
        answer:
          "That depends entirely on what was documented at the start. Without vesting, a departing founder walks away with their full shareholding regardless of how early they leave, which is the single most common structural problem we see in early-stage companies. With vesting and a decent leaver mechanism, the outcome is already agreed and the conversation is about process rather than principle.",
      },
      {
        question: "The other side is refusing to provide information. Is that allowed?",
        answer:
          "Shareholders have statutory rights to certain company records, and directors have broader rights again. Refusing reasonable access is often itself part of the oppressive conduct, and it tends to be the point where a commercial disagreement becomes a legal one. If you are being shut out of information you are entitled to, record the requests and the refusals.",
      },
    ],
  },
  {
    category: "Dispute resolution",
    title: "ESOP and equity disputes",
    slug: "esop-equity-disputes",
    intro:
      "Common disputes over employee options and equity: informal promises, unvested options on exit, cancelling or repricing, and documents that contradict each other.",
    faqs: [
      {
        question: "An employee says they were promised options. Are we bound?",
        answer:
          "Possibly, even without a signed grant. A sufficiently clear promise made in an offer letter, an email or a conversation can be contractually binding or support an estoppel claim, particularly where the person acted on it by joining or staying. The defence is rarely that no promise was made. It is usually that the promise was too vague to enforce, which is not a comfortable position to argue from.",
      },
      {
        question: "What happens to unvested options when someone leaves?",
        answer:
          "Under most plan rules, unvested options lapse on cessation of employment. The disputes arise over the leaver classification, because good leaver and bad leaver treatment can differ enormously and the definitions are often drafted loosely. If the plan says the board determines leaver status at its discretion, expect that discretion to be challenged.",
      },
      {
        question: "Can we cancel or reprice options?",
        answer:
          "Only within what the plan rules and the grant terms permit, and unilateral changes that strip value from a holder invite a claim. Repricing also has tax consequences under the employee share scheme rules in Division 83A, so this is not a decision to make on commercial logic alone.",
      },
      {
        question: "Our ESOP documents and employment contracts say different things. Which wins?",
        answer:
          "This is more common than it should be, and the answer is genuinely uncertain, which is the problem. Where an employment contract promises equity on terms that the plan rules contradict, you are into interpretation and the outcome is unpredictable. The fix is to reconcile the two documents before anyone leaves, not after.",
      },
    ],
  },
  {
    category: "Dispute resolution",
    title: "Resolving a dispute",
    slug: "resolving-a-dispute",
    intro:
      "How commercial disputes get resolved without a courtroom: letters of demand, without prejudice communications, mediation and documenting a settlement.",
    faqs: [
      {
        question: "What is a letter of demand and when is it the right move?",
        answer:
          "A formal letter setting out the claim, the basis for it and what you want, usually with a deadline. It works when the other side has not understood that you are serious, or needs something to take to their insurer or their board. It is the wrong move when the relationship is salvageable and the amount is small, because it tends to harden positions.",
      },
      {
        question: "Can I send something “without prejudice”?",
        answer:
          "Only if it is a genuine attempt to settle a dispute. The label does not do the work on its own, and marking an ordinary commercial email without prejudice does not make it privileged. Used properly it lets both sides speak frankly about settlement without that conversation being used against them later.",
      },
      {
        question: "What is mediation and is it compulsory?",
        answer:
          "A structured negotiation run by an independent mediator who does not decide the outcome. It is voluntary in many commercial disputes but is required or expected in others, and courts generally expect parties to have made genuine attempts to resolve a matter before taking up court time. Many commercial contracts also contain a dispute resolution clause that requires mediation first.",
      },
      {
        question: "Does what I say in mediation stay confidential?",
        answer:
          "Generally yes. Mediation is conducted on a without prejudice basis and what is said is not admissible in later proceedings, subject to limited exceptions. That is the point of it: both sides can test positions and make offers without worrying it will be used against them if the matter does not settle.",
      },
      {
        question: "How do I prepare for a mediation?",
        answer:
          "Know your best and worst realistic outcomes if the matter does not settle, and your commercial bottom line as distinct from your emotional one. Have the documents organised and the numbers agreed where they can be agreed. The parties who do badly at mediation are usually the ones who have not worked out what they will do if it fails.",
      },
      {
        question: "What happens if we settle?",
        answer:
          "The terms are documented and signed on the day, usually as a deed of settlement and release. Getting that document right matters: it should deal with payment terms, confidentiality, what claims are released, and what happens if the other side does not pay. A settlement you cannot enforce is not a settlement.",
      },
    ],
  },
  {
    category: "Dispute resolution",
    title: "Litigation",
    slug: "litigation",
    intro:
      "When a dispute heads to court: how Zed Law handles it, why to come to us first, what litigation takes in time and cost, and limitation periods.",
    faqs: [
      {
        question: "Does Zed Law run court cases?",
        answer:
          "We do not run contested court proceedings. When a matter needs to be litigated we hand it to a litigation firm we trust, manage the handover, and stay on the commercial side alongside you. We think you are better served by a specialist running the case than by a commercial firm learning on your matter.",
      },
      {
        question: "So why come to you at all for a dispute?",
        answer:
          "Because most commercial disputes do not need a courtroom, and the ones that do are shaped long before anyone files. We handle the demand, the negotiation and the settlement, and we tell you early and honestly when a matter has stopped being a commercial problem and become a litigation one. That call is usually worth more than the work that follows it.",
      },
      {
        question: "How long does litigation take and what does it cost?",
        answer:
          "Longer and more than almost anyone expects. A commercial matter in the courts can run well over a year, costs are substantial, and even a win rarely recovers all of them. That is not a reason never to litigate. It is a reason to make the decision with clear numbers rather than on principle.",
      },
      {
        question: "Is there a time limit on bringing a claim?",
        answer:
          "Yes, and it varies by claim type and state. In New South Wales most contract and tort claims have a six year limitation period, though many claims have shorter periods and some start running earlier than people assume. If you think you may have a claim, do not sit on it while you decide.",
      },
    ],
  },
  {
    category: "Employment",
    title: "Employment agreements",
    slug: "employment-agreements",
    intro:
      "Employment contracts explained: whether you need one in writing, how they interact with awards and the NES, employees versus contractors, and senior hires.",
    faqs: [
      {
        question: "Do I need a written employment contract?",
        answer:
          "You are not legally required to have one, but without it you are left with the minimum statutory position plus whatever anyone remembers agreeing. A written contract is where you set out confidentiality, intellectual property ownership, notice periods and any post-employment obligations. The absence of one is felt most when someone leaves badly.",
      },
      {
        question: "Can a contract override an award or the NES?",
        answer:
          "No. The National Employment Standards and any applicable modern award set a floor that a contract cannot go below. A contract term that tries to is unenforceable to that extent, and underpayment that follows can attract penalties. Since 1 January 2025 intentional underpayment can also be a criminal offence.",
      },
      {
        question: "What is the difference between an employee and a contractor?",
        answer:
          "It turns on the substance of the relationship, not the label on the document. Calling someone a contractor and issuing invoices does not settle it. The consequences of getting it wrong include back pay, superannuation, leave entitlements, payroll tax and penalties, and the Fair Work Act now contains a specific definition that directs attention to the real substance of the arrangement.",
      },
      {
        question: "What should be in a contract for a senior hire?",
        answer:
          "Everything in a standard contract, plus the terms that actually matter at that level: confidentiality, IP assignment, notice on both sides, garden leave, incentive or equity arrangements and any post-employment restraints. For equity, make sure the contract and the plan documents say the same thing, because they frequently do not.",
      },
    ],
  },
  {
    category: "Employment",
    title: "Fair Work",
    slug: "fair-work",
    intro:
      "Fair Work essentials for employers: minimum wage and thresholds, the right to disconnect, casual conversion, dismissals and the small business definition.",
    faqs: [
      {
        question: "What are the current minimum wage and thresholds?",
        answer:
          "From the first full pay period on or after 1 July 2026, the national minimum wage is $26.44 per hour or $1,004.90 per week, and $33.05 per hour for casuals including the 25 per cent loading. Modern award rates increased by 4.75 per cent. The high income threshold for 2026-27 is $190,100. These figures change every July.",
      },
      {
        question: "What is the right to disconnect?",
        answer:
          "Employees can refuse to monitor, read or respond to work contact outside their working hours, unless the refusal is unreasonable. It has applied to employees of businesses with 15 or more employees since 26 August 2024 and to small business employees since 26 August 2025, so it now applies across the board. It is a workplace right, which means you cannot take adverse action against someone for exercising it.",
      },
      {
        question: "Can my casual employees ask to go permanent?",
        answer:
          "Yes, under the employee choice pathway. The employee initiates it rather than the employer having to offer conversion. Eligible casuals can make a request after 6 months with a non-small business employer or 12 months with a small business employer, where they believe they no longer meet the casual definition. You must consult before deciding and can only refuse on specified grounds.",
      },
      {
        question: "What do I need to get right before dismissing someone?",
        answer:
          "The reason, the process and the paperwork, in that order. An employee with six months’ service, or twelve months with a small business employer, can generally bring an unfair dismissal claim, and most claims that succeed do so on process rather than substance. Document the performance concerns, give the person a genuine chance to respond, and let them bring a support person.",
      },
      {
        question: "What is a small business for Fair Work purposes?",
        answer:
          "Fewer than 15 employees at the relevant time. It affects the unfair dismissal qualifying period, redundancy pay obligations and the start dates for several of the recent reforms, so it is worth knowing which side of the line you sit on.",
      },
    ],
  },
  {
    category: "Employment",
    title: "Restraints",
    slug: "restraints",
    intro:
      "Restraints of trade in Australia: whether non-competes are enforceable, where the proposed ban stands, what employers should do now and enforcing a breach.",
    faqs: [
      {
        question: "Are non-compete clauses enforceable in Australia?",
        answer:
          "They are void at common law unless reasonably necessary to protect a legitimate business interest. In New South Wales the Restraints of Trade Act 1976 lets a court read a restraint down rather than strike it out entirely, which is a materially better position for employers than the other states. Preventing ordinary competition is not a legitimate interest, so a restraint drafted to do that fails.",
      },
      {
        question: "Is the government banning non-competes?",
        answer:
          "Not yet. The government announced a ban in the March 2025 Budget and released an exposure draft on 7 September 2026, with consultation closing on 2 October 2026. As at November 2026 no Bill has passed Parliament. The draft would ban non-competes for employees earning at or below the Fair Work Act high income threshold, $190,100 for 2026-27, and for all casuals and pieceworkers regardless of income, with commencement intended for 2027.",
      },
      {
        question: "What should employers be doing about it now?",
        answer:
          "Work out which of your contracts rely on a non-compete for workers under the threshold, because those are the ones at risk. The draft is prospective, applying to contracts entered into or varied after commencement, so existing contracts are not expected to be voided automatically. The draft would also stop cascading clauses being used for restraints that are not otherwise prohibited, and would prohibit no-poach and wage-fixing agreements between businesses under the cartel provisions.",
      },
      {
        question: "Does the proposed ban cover business sales?",
        answer:
          "The government has indicated the ban is not intended to extend to non-competes given on the sale of a business. Restraints in a sale context are assessed differently in any case, because a buyer paying for goodwill has a stronger interest to protect than an employer does.",
      },
      {
        question: "A former employee has breached their restraint. What do I do?",
        answer:
          "Move quickly. Delay undermines both the urgency argument and the availability of urgent injunctive relief. What usually determines the outcome is evidence of actual or threatened use of confidential information or approaches to customers, so preserve what you have before you make contact.",
      },
    ],
  },
  {
    category: "Migration",
    title: "Skilled visas",
    slug: "skilled-visas",
    intro:
      "The Skills in Demand visa that replaced the 482 TSS: salary thresholds, experience requirements and changing employers.",
    faqs: [
      {
        question: "What replaced the 482 TSS visa?",
        answer:
          "The Skills in Demand visa, which commenced on 7 December 2024. It kept the subclass 482 number but the streams and occupation lists changed. There are now three streams: Core Skills, Specialist Skills and Labour Agreement. The visa can be granted for up to four years.",
      },
      {
        question: "What are the salary thresholds?",
        answer:
          "For nominations lodged from 1 July 2026, the Core Skills Income Threshold is $79,423 and the Specialist Skills Income Threshold is $146,576. The employer must pay the higher of the relevant threshold and the Australian market salary rate for the role. These are indexed annually, so confirm the current figure before relying on it.",
      },
      {
        question: "How much work experience do I need?",
        answer:
          "One year of relevant experience in the last five years, reduced from the previous two year requirement. English, health and character requirements still apply, and for the Core Skills and Specialist Skills streams the English requirement is an IELTS overall 5.0 with no band below 5.0, or equivalent.",
      },
      {
        question: "Can I change employers on a Skills in Demand visa?",
        answer:
          "Yes, and this is a meaningful improvement on the old regime. Visa holders have 180 days to find a new sponsor, and can work for other employers during that period in certain circumstances. Time on the visa can count towards the two years of sponsored employment needed for permanent residence through the Employer Nomination Scheme, subclass 186.",
      },
    ],
  },
  {
    category: "Migration",
    title: "Global talent",
    slug: "global-talent",
    intro:
      "The National Innovation Visa that replaced Global Talent: who qualifies, what counts as exceptional achievement and finding a nominator.",
    faqs: [
      {
        question: "Does the Global Talent visa still exist?",
        answer:
          "It was replaced by the National Innovation Visa, subclass 858, from December 2024. It kept the same subclass number. The significant change is that it is now invitation only: you submit an expression of interest, and if it is successful you are invited to apply.",
      },
      {
        question: "Who qualifies?",
        answer:
          "You need an internationally recognised record of exceptional and outstanding achievement in your field, to still be prominent in that field, to be an asset to the Australian community, and to be able to establish yourself in Australia without difficulty. It is a permanent visa with no age or occupation restriction, which is what makes it attractive to founders, researchers and senior operators.",
      },
      {
        question: "What counts as exceptional achievement?",
        answer:
          "There is no checklist, which is why the EOI is the whole ballgame. Competitive research grants, international awards, patents, senior roles at recognised organisations, publications, membership of international bodies and verifiable commercial outcomes all help. The evidence has to show international recognition, not just domestic success.",
      },
      {
        question: "Do I need a nominator?",
        answer:
          "Yes. You need a nominator with a national reputation in your field, which can be an Australian citizen, permanent resident, eligible New Zealand citizen or an Australian organisation. The Form 1000 nomination goes in with the visa application. Who nominates you, and how specifically they can speak to your work, affects how the application reads.",
      },
    ],
  },
  {
    category: "Migration",
    title: "Sponsorship",
    slug: "sponsorship",
    intro:
      "Sponsoring overseas workers: becoming a sponsor, labour market testing, ongoing obligations and the Skilling Australians Fund levy.",
    faqs: [
      {
        question: "What do I need to become a sponsor?",
        answer:
          "You must be approved as a standard business sponsor, which requires a lawfully operating business and a clean record on immigration and workplace law. Then you nominate the specific position, which must be genuine, on the right occupation list for the stream, and paid at the required rate.",
      },
      {
        question: "What is labour market testing and do I have to do it?",
        answer:
          "For most Skills in Demand nominations you must advertise the position and show you could not find a suitable Australian. The advertising has to meet specific requirements on duration, platform and content, and nominations get refused on advertising technicalities more often than on the merits of the role.",
      },
      {
        question: "What are my obligations once I sponsor someone?",
        answer:
          "They continue for the life of the sponsorship and beyond. You must pay at least the nominated salary, keep records, notify the Department of specified events such as the person ceasing employment, not recover sponsorship costs from the worker, and ensure they work only in the nominated occupation. Breaches can lead to penalties, bars on future sponsorship and public naming.",
      },
      {
        question: "What is the Skilling Australians Fund levy?",
        answer:
          "A nomination training contribution payable by the sponsor at the time of nomination, scaled by business size and visa length. It cannot be passed on to the worker, and attempting to recover it from them is a breach of your sponsorship obligations.",
      },
    ],
  },
];

export function getFaqTopic(slug: string): FaqTopic | undefined {
  return faqTopics.find((t) => t.slug === slug);
}

/** Other topics in the same category, in content order. */
export function getSiblingTopics(topic: FaqTopic): FaqTopic[] {
  return faqTopics.filter((t) => t.category === topic.category && t.slug !== topic.slug);
}
