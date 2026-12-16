window.SITE = {
  title: "AWS re:Invent 2026: Partner Announcements",
  reportDate: "15 December 2026",
  source: {
    label: "From AI Ambition to AI Outcomes: What's New for AWS Partners at re:Invent 2026 (AWS APN Blog, 2 December 2026)",
    url: "https://aws.amazon.com/blogs/apn/whats-new-for-aws-partners-at-reinvent-2026/"
  },

  summary: "AWS used re:Invent 2026 (30 November to 4 December) to bundle a set of partner changes into one announcement. Some items launched at the event. Others were released in the weeks before and highlighted there. Each item below is labelled by what AWS launched, what changed, and what it means for partners, with dates where AWS's own pages show them.",

  announcements: [
    {
      quick: { what: "Buyers describe a business need and get recommendations, and agent mode handles compliance, checkout and deployment, with a human confirming every purchase. AI agents can also buy select products on their own within set spending limits.", why: "AWS says the biggest barrier is rarely finding a product. It is everything after, such as account setup, approvals, procurement, compliance and deployment.", benefit: "More ways for people and agents to discover and buy your listings, and deals that move through procurement faster. New categories such as data as a service open new channels." },
      id: "marketplace", group: "A. AWS Marketplace", priority: 0,
      title: "Agent mode and AI-agent purchasing", status: "New", date: "Nov 2026, featured in the 2 Dec post",
      types: ["Software", "Resellers"],
      launched: [
        "Buyers start from a business use case and get recommendations across software, services, AI agents and data, including AWS Partner perspectives backed by case studies and AWS Specializations.",
        "Agent mode handles compliance, checkout and deployment for supported products. A human confirms every purchase."
      ],
      changed: [
        "US buyers can purchase select software without first setting up an AWS account.",
        "AI agents can buy select products on their own through agentic payments (x402 protocol, AgentCore payments), within set spending limits, paid in USD on the existing AWS bill.",
        "Every agent-initiated transaction can be audited in AWS CloudTrail.",
        "Procurement tools such as Coupa and SAP Ariba are supported.",
        "New Data as a Service category adds a channel for data providers.",
        "AWS RTB Fabric Modules, generally available through AWS Marketplace from 19 November 2026, add a channel for advertising technology companies."
      ],
      opportunity: "Prepare Marketplace listings for discovery, purchase and deployment by people and AI agents.",
      links: [
        ["AWS Marketplace blog: humans and agents buy, deploy and transact (also covers CloudTrail auditing)", "https://aws.amazon.com/blogs/awsmarketplace/aws-marketplace-helps-humans-and-agents-buy-deploy-and-transact/"],
        ["Agent mode", "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-marketplace/aws-marketplace-agent-mode-expansion/"],
        ["Agentic payments with AgentCore", "https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/"],
        ["Data as a Service", "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-marketplace-data-as-a-service/"],
        ["AWS RTB Fabric Modules", "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-rtb-fabric-modules-marketplace/"]
      ]
    },
    {
      quick: { what: "The first AWS Specialization validating agentic AI delivery from pilot to production, built on credentialed engineers working inside customer code.", why: "Customers need agentic systems running in their own workflows and controls, and they want proof you have done it before.", benefit: "A credential customers can see, and production delivery in weeks rather than months." },
      id: "fde", group: "B. AI delivery and Specializations", priority: 1,
      title: "Forward Deployed Engineering (FDE) Competency", status: "New", date: "Announced 29 Nov 2026, eve of re:Invent",
      types: ["Services"],
      launched: [
        "New Competency for Services Partners that deliver production agentic AI through AWS-credentialed Forward Deployed Engineers.",
        "Launched with 22 partners."
      ],
      changed: [
        "Eligibility: Advanced or Premier tier, plus both the AWS AI Competency and the AWS Data Competency.",
        "Applications go through an agentic review that cuts processing time from about one month to one week."
      ],
      note: "Do not confuse the two. FDE Pathways (launched October 2026) credential individual engineers. The FDE Competency recognizes organizational delivery capability.",
      opportunity: "Build a dedicated FDE practice, get engineers credentialed through FDE Pathways, then apply for the Competency.",
      links: [
        ["FDE Competency announcement", "https://aws.amazon.com/blogs/apn/aws-forward-deployed-engineering-competency/"],
        ["FDE Pathways", "https://aws.amazon.com/blogs/apn/new-fde-pathways-for-aws-partners-get-ready-for-production-agentic-ai-delivery/"]
      ]
    },
    {
      quick: { what: "A Competency validating that you can tie AWS investments to measurable savings, productivity or revenue. AI in Partner Central can generate a Value Realization Plan in minutes.", why: "Omdia puts 61% of partner revenue after the sale, so proving value matters for renewals.", benefit: "Proof of results after go-live that supports renewal and expansion. The Competency itself launched in June 2026. The AI plans are the new part." },
      id: "bvr", group: "B. AI delivery and Specializations", priority: 6,
      title: "Business Value Realization (BVR): Competency and AI-generated Value Realization Plans", status: "Enhancement", date: "Competency June 2026, plans 19 Nov 2026",
      types: ["Services"],
      launched: [],
      changed: [
        "Partner Central Agents can generate Value Realization Plans (posted 19 November 2026), so partners no longer start a plan from a blank page.",
        "The 2 December post positions BVR as the post-go-live step after FDE delivery."
      ],
      note: "Existing programme context: the BVR motion launched on 16 June 2026, together with the BVR Competency. Neither is a re:Invent launch.",
      opportunity: "Use value assessments and Value Realization Plans to show measurable cost savings, productivity or revenue outcomes, which supports renewal and expansion.",
      links: [
        ["BVR motion launch (16 June 2026)", "https://aws.amazon.com/about-aws/whats-new/2026/06/aws-partner-business-value-realization/"],
        ["BVR motion and Competency: APN blog", "https://aws.amazon.com/blogs/apn/accelerate-customer-outcomes-with-the-aws-business-value-realization-motion/"],
        ["BVR Competency", "https://aws.amazon.com/partners/business-value-realization/"],
        ["AI-generated Value Realization Plans", "https://aws.amazon.com/about-aws/whats-new/2026/11/partner-central-agents-bvr-vrp/"]
      ]
    },
    {
      quick: { what: "The Data Competency adds new categories and performance-based benefits, including Open Data and Interoperability. Amazon Connect Customer expanded to Software Partners on 19 November.", why: "Customers look for proof of expertise, and AWS wants that proof easier to find.", benefit: "Application review drops from about a month to a week for five Competencies, and badges and case studies appear on your Marketplace listing." },
      id: "competencies", group: "B. AI delivery and Specializations", priority: 0,
      title: "Data and Amazon Connect Customer Competency expansions; faster reviews", status: "Enhancement", date: "Nov 2026 (19 Nov for Open Data and Connect)",
      types: ["Software", "Services"],
      launched: [],
      changed: [
        "AWS Data Competency adds new categories, including Open Data and Interoperability, and performance-based benefits.",
        "Amazon Connect Customer Competency now also covers Software Partners.",
        "Agentic application review cuts processing from about one month to one week for the Data, FDE, SMB, CloudOps, and Migration and Modernization Competencies.",
        "Specialization badges and case studies now appear in Marketplace listings."
      ],
      opportunity: "Check eligibility for the relevant Specializations and use them to strengthen Marketplace credibility.",
      links: [
        ["Data Competency: new categories and benefits", "https://aws.amazon.com/blogs/apn/new-categories-and-benefits-for-aws-data-competency-partners/"],
        ["Open Data and Interoperability", "https://aws.amazon.com/about-aws/whats-new/2026/11/data-competency-open-data-category/"],
        ["Amazon Connect Customer Competency: expansion", "https://aws.amazon.com/about-aws/whats-new/2026/11/connect-competency-software-partners/"],
        ["Amazon Connect Customer Competency: partner directory", "https://aws.amazon.com/products/connect/customer/partners/"],
        ["AWS Specializations", "https://aws.amazon.com/partners/programs/specializations/"],
        ["Main re:Invent post", "https://aws.amazon.com/blogs/apn/whats-new-for-aws-partners-at-reinvent-2026/"]
      ]
    },
    {
      quick: { what: "A Partner Central capability combining co-marketing, co-selling and MDF to plan, fund and track campaigns in one place.", why: "For the first time, marketing spend can be linked directly to revenue.", benefit: "Live campaigns in under ten minutes, case studies from won deals in minutes, AWS intent signals on leads, and MDF open to more partners." },
      id: "demand", group: "C. Marketing and co-selling", priority: 4,
      title: "Demand Center in AWS Partner Central", status: "New", date: "Launched 20 Nov 2026",
      types: ["Services", "Software", "Resellers"],
      launched: [
        "Demand Center succeeds Marketing Central and brings together its capabilities with MDF."
      ],
      changed: [
        "Plan, fund, launch and measure campaigns in one place, from idea to live campaign in under ten minutes.",
        "Campaign assets are available in 10 languages.",
        "A won opportunity can become a published case study in minutes and appear on the partner's Marketplace solution.",
        "Lead Enrichment adds AWS intent signals.",
        "Market Development Funds are open to more partners."
      ],
      opportunity: "Run co-marketing campaigns, generate qualified leads and track campaign-to-revenue performance.",
      links: [
        ["Launch announcement", "https://aws.amazon.com/about-aws/whats-new/2026/11/demand-center-partner-central/"],
        ["Demand Center page", "https://aws.amazon.com/partners/marketing/"],
        ["User documentation", "https://docs.aws.amazon.com/partner-central/latest/getting-started/demand-center.html"],
        ["Lead groups and channel recommendations", "https://aws.amazon.com/about-aws/whats-new/2026/11/partner-central-lead-groups/"]
      ]
    },
    {
      quick: { what: "Account mapping with propensity signals, agentic co-selling, bulk opportunity updates, plain-language questions, and Quick and MCP integration with your own tools.", why: "AWS says speed now decides who wins the customer, so partners should spend less time on process.", benefit: "Better account targeting and less manual co-sell work. AWS\u0027s own data links regular use to larger deals, but that shows correlation, not cause." },
      id: "partner-central", group: "C. Marketing and co-selling", priority: 5,
      title: "AI-powered AWS Partner Central", status: "New", date: "Nov 2026 (analytics and Data Subscriptions 23 Nov)",
      types: ["Services", "Software", "MSP"],
      launched: [],
      changed: [
        "Partner account mapping with propensity-to-buy signals.",
        "Agentic co-selling and bulk updates of opportunities.",
        "Partner Central Agents, including plain-language questions on revenue, pipeline and funding. Analytics and Data Subscriptions were announced 23 November 2026.",
        "Skills in AWS Quick and the Partner Central MCP Server for working from your own CRM or workspace."
      ],
      opportunity: "Better account targeting, less manual opportunity management and faster co-sell registration.",
      links: [
        ["New AI-powered capabilities", "https://aws.amazon.com/blogs/apn/new-ai-powered-capabilities-in-aws-partner-central/"],
        ["Agents and Data Subscriptions", "https://aws.amazon.com/about-aws/whats-new/2026/11/partner-analytics-agent-s3/"]
      ]
    },
    {
      quick: { what: "Transform runs MAP end to end in one agentic workflow. From mid-2027 MAP has two phases, Proof of Value and Deploy.", why: "Customers need modern foundations before AI, and today\u0027s MAP gives a flat pre-sales benefit regardless of complexity.", benefit: "Up to 3x more Proof of Value funding and up to 1.8x more for qualifying partner-led deployments. Current MAP stays available until mid-2027." },
      id: "map", group: "D. Migration and funding", priority: 3,
      title: "AWS Transform with MAP integration; revised MAP", status: "Programme change", date: "Now; revised MAP from mid-2027",
      types: ["Services", "Resellers"],
      launched: [
        "AWS Transform runs the Migration Acceleration Program end to end in one agentic workflow: opportunity, assessment, funding, contracting and incentive disbursement.",
        "New reseller incentives for AWS Quick and Amazon CloudFront, applied automatically from January and February 2027 consumption respectively."
      ],
      changed: [
        "Current MAP stays fully available until mid-2027.",
        "From mid-2027, MAP moves from three phases to two: Proof of Value and Deploy.",
        "Up to 3x more Proof of Value funding, and up to 1.8x more funding for partner-led deployments that meet defined criteria.",
        "Funding across MAP and the ISV Workload Migration Program will be tied to revenue measured by AWS Revenue Measurement."
      ],
      opportunity: "Expand migration, modernization and application transformation services.",
      links: [
        ["AWS Transform and MAP integration", "https://aws.amazon.com/about-aws/whats-new/2026/11/map-integration-with-aws-transform/"],
        ["Main re:Invent post", "https://aws.amazon.com/blogs/apn/whats-new-for-aws-partners-at-reinvent-2026/"]
      ]
    },
    {
      quick: { what: "Funding organized into Build, Market, Sell, and Adopt and Grow, each with three levels.", why: "Partners said ease of doing business matters most. Our reading, not an AWS statement: the bigger change is that funding for commercial engagements will be tied to revenue measured by AWS Revenue Measurement.", benefit: "You know what you qualify for before applying and get from eligibility to payout faster. It rolls out in phases from Q1 2027." },
      id: "funding", group: "D. Migration and funding", priority: 2,
      title: "Unified Partner Funding Framework", status: "Programme change", date: "Phased rollout from Q1 2027",
      types: ["Services", "Software", "MSP", "Resellers"],
      launched: [
        "Four stages: Build (capabilities and solutions), Market (customer demand, MDF), Sell (customer engagements, MAP), Adopt and Grow (adoption and expansion, MSP).",
        "Three levels in each stage: Foundational, Differentiated and Strategic."
      ],
      changed: [
        "Phased rollout starting Q1 2027, not an immediate replacement. Current programs remain accessible in Partner Central in the meantime.",
        "Funding for commercial engagements will be tied to AWS Revenue Measurement."
      ],
      opportunity: "Know your funding eligibility before applying and plan around revenue attribution.",
      links: [
        ["Main re:Invent post", "https://aws.amazon.com/blogs/apn/whats-new-for-aws-partners-at-reinvent-2026/"],
        ["AWS Partner funding", "https://aws.amazon.com/partners/funding/"]
      ]
    },
    {
      quick: { what: "A five-stage maturity model where AI agents monitor, operate and optimize customer environments, with higher incentives as you mature.", why: "A large share of partner revenue now comes after the sale, in a managed services market Omdia forecasts at $650 billion in 2026.", benefit: "Customer attestations drop from weeks to under an hour. Continuous compliance replaces the annual audit in 2027." },
      id: "msp", group: "E. Managed services and security", priority: 0,
      title: "MSP Program: agentic-first managed services", status: "Programme change", date: "Continuous compliance planned 2027",
      types: ["MSP"],
      launched: [],
      changed: [
        "Five-stage maturity model with higher incentives as the practice matures.",
        "Automated customer attestations in Partner Central cut onboarding from weeks to under an hour.",
        "Continuous compliance validation, replacing the annual audit, is planned for 2027. Do not describe it as already live."
      ],
      opportunity: "Build AI-powered CloudOps, managed security and optimization services.",
      links: [
        ["AWS MSP Program", "https://aws.amazon.com/partners/programs/msp/"]
      ]
    },
    {
      quick: { what: "A no-cost assessment you offer customers running AI, followed by Continuum, whose AI agents test applications and code and return a fix on each release.", why: "Customers are adopting AI faster than they can secure it, and attackers use advanced models to find weaknesses at machine speed.", benefit: "The assessment is registered as a co-sell opportunity, and the fixes open follow-on work." },
      id: "security", group: "E. Managed services and security", priority: 0,
      title: "Security Health Improvement Program and AWS Continuum", status: "New", date: "Featured in the 2 Dec post",
      types: ["MSP", "Security"],
      launched: [
        "Security Health Improvement Program: a no-cost engagement partners can offer customers running AI. Partners assess the environment, including how AI and agents are secured, build a prioritized remediation plan, and register the engagement as a co-sell opportunity.",
        "AWS Continuum: AI agents that test applications and code and return a fix on each release."
      ],
      changed: [],
      opportunity: "Security assessments followed by ongoing remediation and DevSecOps services.",
      links: [
        ["Security Health Improvement Program", "https://aws.amazon.com/security/security-health-improvement-program/"],
        ["AWS Continuum", "https://aws.amazon.com/continuum/"]
      ]
    },
    {
      quick: { what: "Formerly Partner Revenue Measurement, now with deal-level attribution, identity and SaaS tagging, credit for every partner on shared workloads, and Bedrock coverage.", why: "Once funding follows the revenue you drive, measuring it accurately matters more.", benefit: "The revenue you drive shows up in your funding, co-sell support and recognition. EngFlow reports more than 10x the attributed revenue it could previously show." },
      id: "revenue", group: "F. Revenue measurement and social impact", priority: 0,
      title: "AWS Revenue Measurement", status: "Enhancement", date: "Formerly Partner Revenue Measurement",
      types: ["Services", "Software", "Data"],
      launched: [],
      changed: [
        "Deal-level attribution.",
        "Identity and SaaS account tagging.",
        "Credit for every partner on shared workloads.",
        "Coverage extended to Amazon Bedrock.",
        "It now underpins funding eligibility (see MAP and the Unified Funding Framework)."
      ],
      opportunity: "Set it up now so attributed revenue counts toward funding and recognition.",
      links: [
        ["New attributed revenue dashboard", "https://aws.amazon.com/blogs/apn/unlock-revenue-insights-in-the-new-attributed-revenue-dashboard/"]
      ]
    },
    {
      quick: { what: "Connects qualified partners with mission-driven organizations in education, health and climate resilience.", why: "To extend partner impact beyond revenue.", benefit: "AWS funds a share of the work, which lowers customer cost and makes engagements easier to close." },
      id: "good", group: "F. Revenue measurement and social impact", priority: 0,
      title: "Partnerships for Good", status: "Programme update", date: "",
      types: ["Social Impact"],
      launched: [],
      changed: [
        "Connects qualified partners with mission-driven organizations in education, health and climate resilience.",
        "AWS funds a share of the work."
      ],
      opportunity: "Take on funded social-impact projects.",
      links: [
        ["Partnerships for Good (APN Community Impact Program)", "https://aws.amazon.com/partners/programs/community-impact/"]
      ]
    }
  ],

  priorityWhy: {
    1: "First AWS Specialization validating agentic AI delivery from pilot to production",
    2: "Funding becomes tied to revenue measured by AWS Revenue Measurement, rolling out from Q1 2027",
    3: "End-to-end agentic MAP workflow now; two-phase MAP with higher funding from mid-2027",
    4: "Replaces Marketing Central; links campaigns, MDF and case studies to revenue",
    5: "Account mapping, agentic co-selling, Partner Central Agents and MCP access",
    6: "Competency launched June 2026; AI-generated plans added November 2026"
  },

  verification: [
    "Opened and read in full while preparing this page: the main re:Invent partner roundup (APN Blog, 2 December 2026) and the AWS Marketplace blog on agents buying, deploying and transacting.",
    "Dedicated announcement pages checked earlier in the research: Demand Center, Partner Central analytics, FDE Competency and BVR.",
    "Located through search, with titles and dates seen but not opened in full: Agentic payments with AgentCore, AWS RTB Fabric Modules and the June 2026 BVR motion announcement.",
    "Taken from the main roundup only: APT adoption figures, MAP changes and reseller incentive timing, the Unified Funding Framework, MSP changes, Security Health Improvement Program and AWS Continuum, Revenue Measurement, Partnerships for Good, and the FDE Competency eligibility rules.",
    "The remaining links on this page were supplied with the research and have not each been independently verified. Dates not shown on an AWS page are given as November 2026 or omitted."
  ],

  timeline: [
    ["16 June 2026", "BVR motion launched; BVR Competency launch partners named"],
    ["October 2026", "FDE Pathways launched"],
    ["19 November 2026", "AI-generated Value Realization Plans posted; Open Data and Interoperability and Amazon Connect Competency expansion announced"],
    ["20 November 2026", "Demand Center launched"],
    ["23 November 2026", "Partner Central Agents analytics and Data Subscriptions announced"],
    ["29 November 2026", "FDE Competency announced"],
    ["30 November to 4 December 2026", "re:Invent"],
    ["2 December 2026", "AWS publishes the main partner post"],
    ["January and February 2027", "AWS Quick and Amazon CloudFront reseller incentives apply to consumption"],
    ["Q1 2027", "Unified funding framework begins phased rollout"],
    ["2027", "MSP continuous compliance validation planned"],
    ["Mid-2027", "MAP moves from three phases to two"]
  ]
};




