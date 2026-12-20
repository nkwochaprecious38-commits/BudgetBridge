/** NOTE: all customer names, quotes, metrics, ratings and leadership names in this file are ILLUSTRATIVE PLACEHOLDERS.
 *  Replace them with real, verifiable content before launch. */
export const BRAND = 'BudgetBridge';
export const OS = 'BridgeOS';

export const NAV = {
  solutions: {
    cols: [
      { title: 'Solutions', items: [
        ['Consolidation', '/solutions/consolidation', 'One close-ready group view'],
        ['Planning, Budgeting & Forecasting', '/solutions/planning-budgeting-forecasting', 'Plans that stay live'],
        ['Financial Reporting', '/solutions/financial-reporting', 'Board packs in minutes'],
        ['Data Visualization', '/solutions/data-visualization', 'Dashboards finance owns'] ] },
      { title: 'Industries', items: [
        ['Retail', '/industries/retail'], ['Construction & Real Estate', '/industries/construction-real-estate'],
        ['Professional Services', '/industries/professional-services'], ['Healthcare', '/industries/healthcare'],
        ['Manufacturing', '/industries/manufacturing'], ['Non-profit', '/industries/non-profit'],
        ['Financial Services', '/industries/financial-services'], ['Hospitality & Entertainment', '/industries/hospitality-entertainment'],
        ['Technology', '/industries/technology'], ['Transportation & Logistics', '/industries/transportation-logistics'] ] },
    ],
  },
  product: {
    cols: [
      { title: 'Platform', items: [
        [`${OS}`, '/platform/bridgeos', 'The governed finance foundation'], ['AI Suite', '/platform/ai', 'Agents, insights, storyboards'],
        ['Integrations', '/integrations', '60+ connectors'], ['Mobile app', '/platform/mobile-app', 'Approvals on the go'] ] },
      { title: 'Products', items: [
        ['BudgetBridge Planning', '/products/planning', 'Budgets, forecasts, scenarios'], ['BudgetBridge Close', '/products/close', 'Month-end, under control'],
        ['BudgetBridge Cash', '/products/cash', '13-week visibility'], ['BudgetBridge Spend', '/products/spend', 'Requests to actuals'],
        ['BudgetBridge Desk', '/products/desk', 'Finance request inbox'], ['AI Connector', '/products/ai-connector', 'Governed data for AI tools'] ] },
    ],
  },
  resources: [
    ['Blog', '/blog'], ['Excel templates', '/resources/excel-templates'], ['Finance glossary', '/finance-glossary'],
    ['Podcast', '/resources/podcast'], ['Research', '/research'], ['Events', '/resources/events'],
  ],
  about: [['Company', '/company'], ['Careers', '/company/careers'], ['Affiliates', '/company/affiliates'], ['Contact', '/company/contact']],
};

export const FOOTER = {
  Solutions: [['Consolidation', '/solutions/consolidation'], ['Planning, Budgeting, and Forecasting', '/solutions/planning-budgeting-forecasting'],
    ['Financial Reporting', '/solutions/financial-reporting'], ['Data Visualization', '/solutions/data-visualization'], ['AI for FP&A', '/platform/ai'],
    ['BudgetBridge Planning', '/products/planning'], ['BudgetBridge Month-End Close', '/products/close'], ['BudgetBridge Cash', '/products/cash'], ['BudgetBridge Spend Control', '/products/spend']],
  Blog: [['FP&A Analysts', '/blog/fpa-analysts'], ['Consolidated Financial Statements', '/blog/consolidated-financial-statements'],
    ['Business Budgeting Software', '/blog/best-business-budgeting-software'], ['How to Choose the Best FP&A Software', '/blog/best-fpa-software-solutions'],
    ['Financial Dashboard', '/blog/financial-dashboards-for-fpa-professionals'], ['Finance Glossary', '/finance-glossary']],
  'Legal & Compliance': [['Website Terms of Use', '/legal/website-terms'], ['Terms of Service', '/legal/terms'], ['Privacy Policy', '/legal/privacy'],
    ['Data Processing Agreement', '/legal/dpa'], ['AI Terms', '/legal/ai-terms'], ['Sub Processors', '/legal/sub-processors'], ['Trust Center', '/legal/trust'],
    ['Do Not Sell or Share My Personal Information', '/legal/do-not-sell']],
};

export const PROBLEMS = [
  { id: 'fpa', label: 'Planning & Forecasting', title: 'Planning & Forecasting', checks: ['Custom budgeting', 'Financial forecasting', 'Scenario modeling', 'Driver-based plans'], kpiA: ['Revenue forecast', '$48.3M', '+4.2%'], kpiB: ['vs. Budget', '+$1.9M', '+3.9%'] },
  { id: 'close', label: 'Month-End Close', title: 'Month-End Close', checks: ['Close checklists', 'Account reconciliations', 'Trackable sign-offs', 'Variance flags'], kpiA: ['Days to close', '4.0', '-38%'], kpiB: ['Tasks done', '92%', '+11%'] },
  { id: 'ap', label: 'Accounts Payable', title: 'Accounts Payable', checks: ['Invoice capture', 'Three-way matching', 'Approval routing', 'Payment runs'], kpiA: ['Open invoices', '214', '-12%'], kpiB: ['On-time pay', '98%', '+6%'] },
  { id: 'exp', label: 'Expense Management', title: 'Expense Management', checks: ['Receipt capture', 'Policy checks', 'Budget-aware approvals', 'Card reconciliation'], kpiA: ['Spend MTD', '$312K', '-5%'], kpiB: ['Policy hits', '3', '-40%'] },
  { id: 'cash', label: 'Cash Flow & Treasury', title: 'Cash Flow & Treasury', checks: ['13-week forecast', 'Multi-bank positions', 'Covenant tracking', 'FX exposure'], kpiA: ['Cash today', '$12.4M', '+2.1%'], kpiB: ['Above covenant', '$8.1M', '+0.4M'] },
  { id: 'ar', label: 'AR & Collections', title: 'AR & Collections', checks: ['Aging dashboards', 'Dunning workflows', 'Promise-to-pay', 'DSO tracking'], kpiA: ['DSO', '41 days', '-6d'], kpiB: ['Overdue', '$0.6M', '-18%'] },
  { id: 'rep', label: 'Financial Reporting', title: 'Financial Reporting', checks: ['Board packs', 'Management reports', 'Live P&L / BS / CF', 'Narrative commentary'], kpiA: ['Reports sent', '38', '+9'], kpiB: ['Prep time', '3 h', '-82%'] },
  { id: 'rev', label: 'Revenue Recognition', title: 'Revenue Recognition', checks: ['Contract schedules', 'Deferred revenue', 'ASC 606 rules', 'Audit trail'], kpiA: ['Deferred', '$6.2M', '+3%'], kpiB: ['Recognized', '$2.1M', '+8%'] },
  { id: 'con', label: 'Financial Consolidation', title: 'Financial Consolidation', checks: ['Multi-entity roll-up', 'Currency translation', 'Intercompany eliminations', 'Chart-of-accounts mapping'], kpiA: ['Entities', '9', '+1'], kpiB: ['Close time', '1 day', '-80%'] },
  { id: 'proc', label: 'Procurement & Approvals', title: 'Procurement & Approvals', checks: ['Purchase requests', 'Budget checks', 'Approval chains', 'PO tracking'], kpiA: ['Pending', '17', '-9'], kpiB: ['Cycle time', '1.8 d', '-44%'] },
];

export const STORIES = [
  { slug: 'la-fosse-ai-cost-analysis', co: 'Northwind Labs', big: '2 hours → 10 seconds', tag: 'Analysis', before: 'Two hours of manual analysis', after: 'A detailed answer in 10 seconds', body: 'Northwind Labs connected an AI assistant to its governed financial data to investigate a cost increase.', industry: 'Professional Services', size: '51-200', region: 'UK', title: 'Reinventing Finance with AI: How Northwind Labs Uses BridgeOS' },
  { slug: 'united-electric-22-budgets', co: 'Juniper Energy Co-op', big: '22 budgets in one day', tag: 'Planning', before: 'Weeks of spreadsheet chasing', after: 'Every department budget in a day', body: 'A member-owned cooperative replaced email-based budget collection with a single governed workflow.', industry: 'Utilities', size: '201-500', region: 'US', title: '22 Department Budgets in One Day: Juniper Energy Co-op’s Finance Upgrade' },
  { slug: 'oxford-road-close-time', co: 'Harbor & Pine', big: '-80% close time', tag: 'Close', before: 'A ten-day close cycle', after: 'Close completed in two days', body: 'Real-time reporting meant the finance team stopped rebuilding the same workbooks every month.', industry: 'Professional Services', size: '51-200', region: 'US', title: 'Harbor & Pine Cuts Close Time by 80% with Real-Time Reporting' },
  { slug: 'go-hq-week-back', co: 'Lumen Retail', big: '1 week back every month', tag: 'Reporting', before: 'Five days assembling reports', after: 'Reports refresh themselves', body: 'Automated consolidation returned a full working week to a lean finance team each month.', industry: 'Technology', size: '11-50', region: 'US', title: 'How Lumen Retail Won Back a Week Each Month' },
  { slug: 'ntec-cash-visibility', co: 'Cobalt Freight', big: 'Live cash visibility', tag: 'Cash', before: 'Manual quarterly forecasting', after: 'Real-time cash position', body: 'An energy company moved from manual forecasting to a rolling, bank-connected cash view.', industry: 'Energy', size: '501-1000', region: 'US', title: 'From Manual Forecasting to Real-Time Cash Visibility: Cobalt Freight’s Transformation' },
  { slug: 'upchurch-single-source', co: 'Summit Works', big: 'Up to 75% faster', tag: 'Reporting', before: 'Reports stitched from many files', after: 'One source of truth', body: 'A mechanical contractor unified job costing and GL data into one trusted reporting layer.', industry: 'Construction & Real Estate', size: '501-1000', region: 'US', title: 'Up to 75% Faster Reporting: How Summit Works Built a Single Source of Truth' },
  { slug: 'isg-faster-compensation', co: 'Atlas Consulting', big: '50% faster compensation', tag: 'Planning', before: 'Compensation took days', after: 'Processing time cut in half', body: 'A switch from a legacy planning tool halved compensation processing time.', industry: 'Professional Services', size: '1000+', region: 'Global', title: 'How Atlas Consulting’s Shift from a Legacy Tool Cut Compensation Processing Time in Half' },
  { slug: 'atn-one-day-consolidation', co: 'Orchard Group', big: '1 week → 1 day', tag: 'Consolidation', before: 'A week for multi-entity roll-up', after: 'Consolidated in a day', body: 'A multi-entity telecom group automated consolidation across ERPs and currencies.', industry: 'Technology', size: '501-1000', region: 'Global', title: 'From One Week to One Day: How Orchard Group Transformed Multi-Entity Consolidation' },
];

export const QUOTES = [
  { q: 'BudgetBridge has really helped streamline our financial processes. It sped up things like month-end close and budgeting, and getting the platform up and running was quick.', n: 'Eli B.', r: 'VP of Finance · Northwind Labs (sample)' },
  { q: 'The seamless integration has made reporting intuitive, and the insights are fast and clear. We collaborate with the business far better now.', n: 'Dana R.', r: 'Controller · Orchard Foods (sample)' },
  { q: 'We went from stitching workbooks to answering questions live in board meetings.', n: 'Marcus L.', r: 'CFO · Cobalt Freight (sample)' },
  { q: 'BudgetBridge to us in one word? Indispensable.', n: 'Carey W.', r: 'CFO & Co-Founder · Brightpath (sample)' },
  { q: 'Where CROs have a CRM, CFOs have BudgetBridge.', n: 'Sample reviewer', r: 'Placeholder publication' },
];
export const STAT_TILES = [['$2M', 'saved a year from one insight', 'Sample: Juniper Homes'], ['3 h → 5 min', 'for one monthly report', 'Sample: Orchard Foods'], ['80%', 'faster month-end close', 'Sample: Harbor & Pine'], ['25', 'budgets, one lean team', 'Sample: Summit Works']];
export const LOGOS = ['Northwind Labs', 'Lumen Retail', 'Harbor & Pine', 'Cobalt Freight', 'Atlas Care', 'Juniper Homes', 'Summit Works', 'Brightpath', 'Orchard Foods', 'Vantage Dental'];

export const INDUSTRY_STRIP = [
  ['Construction', 'Job-cost clarity', 'construction-real-estate'], ['Healthcare', 'Multi-site visibility', 'healthcare'], ['Manufacturing', 'Product margins', 'manufacturing'], ['Retail', 'Store-level P&L', 'retail'],
  ['Technology', 'SaaS metrics, live', 'technology'], ['Software', 'ARR you can trust', 'technology'], ['Real Estate', 'Property roll-ups', 'construction-real-estate'], ['Non-profit', 'Grant reporting', 'non-profit'],
  ['Logistics', 'Cost per mile, live', 'transportation-logistics'], ['Fin. Services', 'Audit-ready close', 'financial-services'], ['Prof. Services', 'Project margins', 'professional-services'], ['Hospitality', 'Location P&L, daily', 'hospitality-entertainment'],
];

export const SOURCES = [['US Inc.', 'NetSuite'], ['HRIS', 'Workforce'], ['Canada', 'QuickBooks'], ['Banks', 'Chase · HSBC · Citi'], ['UK Ltd.', 'Sage Intacct'], ['CRM', 'Salesforce'], ['DE GmbH', 'Business One'], ['Spreadsheets', 'Excel & Google Sheets']];

export const SOLUTION_TABS = [
  { k: 'planning', label: 'Planning', title: 'One foundation for every planning workflow.', pts: ['Collaborative budgets with version control', 'Rolling forecasts and scenarios', 'Headcount and driver-based models', 'Variance commentary generated from data'], href: '/products/planning' },
  { k: 'cash', label: 'Cash', title: 'See every bank, entity and currency.', pts: ['Live balances across banks', '13-week cash forecast', 'Covenant headroom alerts', 'FX exposure views'], href: '/products/cash' },
  { k: 'close', label: 'Close', title: 'Close with structure and sign-offs.', pts: ['Task checklists with owners', 'Reconciliation workflows', 'Flux analysis with AI notes', 'Audit-ready trail'], href: '/products/close' },
  { k: 'spend', label: 'Spend', title: 'Connect spend to the plan.', pts: ['Requests tied to budget lines', 'Approval chains by threshold', 'Payment and actuals matching', 'Overrun alerts'], href: '/products/spend' },
  { k: 'desk', label: 'Desk', title: 'One inbox for finance requests.', pts: ['Requests routed by topic', 'Data-backed AI draft replies', 'SLA tracking', 'Searchable history'], href: '/products/desk' },
  { k: 'ai', label: 'AI Connector', title: 'Governed numbers for any AI tool.', pts: ['Definitions every AI reuses', 'Role-based data access', 'Answers traced to source', 'Lower AI cost per query'], href: '/products/ai-connector' },
  { k: 'custom', label: 'Build your own', title: 'Bring the idea. We build it.', pts: ['Custom apps on your data', 'Agents with guardrails', 'Live in 2–4 weeks', 'Evolves with your team'], href: '/request-demo' },
];

export const STEPS = [
  ['Discover', 'We map your workflows and choose the challenge with the most value.'],
  ['Design', 'Our finance engineers design the app, data model and approval logic with you.'],
  ['Build', 'We build on your own data inside BridgeOS, reviewing progress weekly.'],
  ['Deploy', 'Your team goes live with training, permissions and monitoring in place.'],
  ['Evolve', 'We keep improving it as your questions change and new ideas appear.'],
];

export type Product = { slug: string; name: string; h1: string; lede: string; stats: [string, string][]; tagline: string; features: [string, string][]; why: [string, string][]; blocks: [string, string][]; quote: string; faqs: [string, string][] };
export const PRODUCTS: Product[] = [
  { slug: 'planning', name: 'BudgetBridge Planning', h1: 'BudgetBridge Planning', lede: 'Excel-native planning, budgeting and forecasting on a governed data foundation.',
    stats: [['Excel-native', 'your models, unchanged'], ['0', 'code or IT required'], ['6 weeks', 'average time to go live'], ['60+', 'ERP, CRM & HRIS integrations']],
    tagline: 'AI-powered planning built for spreadsheet experts',
    features: [['Excel-native & web-based', 'Keep modelling in Excel or Sheets while data, versions and permissions live in a governed layer.'], ['Automated consolidation', 'Pull every ledger, currency and entity into one hierarchy without copy-paste.'], ['Live reporting & planning', 'Reports and plans refresh from source data so numbers are never stale.'], ['Real-time dashboards', 'Track budget vs. actual, cash and KPIs in dashboards the business can open itself.'], ['AI-powered insights', 'Ask questions in plain language and get answers traced to the underlying rows.'], ['Guided by finance experts', 'Onboarding led by people who have run month-end and built budgets themselves.']],
    why: [['No IT dependency', 'Finance configures connectors, mappings and workflows without a ticket queue.'], ['Scales as you grow', 'Add entities, departments and currencies without rebuilding the model.'], ['Strategic focus', 'Hours saved on data prep become hours spent on decisions.']],
    blocks: [['One single source of truth', 'Every system feeds one consolidated, reconciled data set with clear lineage back to the source.'], ['Automated financial reporting', 'Automate the work of collecting data for your P&L, balance sheet and cash flow statements so reporting is as timely as possible.'], ['Planning, budgeting & forecasting', 'Collaborate across departments with tracked versions, feedback and status, then roll everything up to the group plan.'], ['Data analysis & insights', 'Slice by entity, department, product or customer and drill from a summary figure to the transaction behind it.'], ['BudgetBridge AI', 'A complete generative AI assistant for finance that delivers tailored summaries, insights and presentations from your governed numbers.']],
    quote: 'You don’t need more people – you just need smart people using BudgetBridge.',
    faqs: [['Do I have to leave Excel?', 'No. Your existing models keep working and connect to governed data.'], ['How long does setup take?', 'Most teams are live in four to six weeks.'], ['Can I plan by department?', 'Yes, with owners, approvals and version history for each.']] },
  { slug: 'close', name: 'BudgetBridge Close', h1: 'BudgetBridge Month-End Close', lede: 'Bring structure, visibility and accountability to every close.',
    stats: [['-38%', 'days to close'], ['100%', 'tasks with an owner'], ['Auto', 'reconciliation matching'], ['Full', 'audit trail']],
    tagline: 'A close your team can actually see',
    features: [['Close checklists', 'Templates with dependencies, owners and due dates.'], ['Reconciliations', 'Match balances to sub-ledgers and bank data automatically.'], ['Trackable sign-offs', 'Preparer and reviewer approvals recorded per account.'], ['Flux analysis', 'Variance explanations drafted from the data and edited by you.'], ['Status dashboard', 'See what is blocked and who is waiting on whom.'], ['Audit trail', 'Every change timestamped and attributable.']],
    why: [['Fewer surprises', 'Issues surface on day one, not day eight.'], ['Clear accountability', 'Every task has one owner.'], ['Faster reporting', 'Reports are ready the moment the books are.']],
    blocks: [['Connected workflows', 'Tasks link to the data they depend on so completion is verified, not just ticked.'], ['Reconciliation, simplified', 'Rule-based matching clears routine items so reviewers focus on exceptions.'], ['Reviewer-ready flux', 'Every material movement arrives with context and supporting rows.']],
    quote: 'Our close went from a scramble to a checklist.', faqs: [['Does it replace my ERP?', 'No, it sits on top of it.'], ['Can auditors access it?', 'Yes, with read-only roles.']] },
  { slug: 'cash', name: 'BudgetBridge Cash', h1: 'BudgetBridge Cash', lede: 'See cash across banks, entities and currencies with real-time forecasting.',
    stats: [['13 wk', 'rolling forecast'], ['Live', 'bank balances'], ['Multi', 'currency views'], ['Alerts', 'on covenant headroom']],
    tagline: 'Know your cash position before anyone asks',
    features: [['Bank connectivity', 'Daily and intraday balances from your banks.'], ['13-week forecast', 'Receipts and payments projected from AR, AP and payroll.'], ['Covenant tracking', 'Headroom shown against each facility.'], ['Scenario toggles', 'Delay collections or defer capex and see the impact.'], ['FX exposure', 'Balances translated at live rates.'], ['Variance to forecast', 'See where actual cash diverged and why.']],
    why: [['Confidence', 'Forecasts grounded in real payables and receivables.'], ['Control', 'Treasury and finance work from one position.'], ['Speed', 'Updated automatically, not weekly by hand.']],
    blocks: [['One cash view', 'Every account, entity and currency on a single page.'], ['A forecast that learns', 'Compare forecast to actual each week and improve assumptions.']],
    quote: 'We finally trust our cash forecast.', faqs: [['Which banks are supported?', 'Major banks through secure aggregators and file imports.']] },
  { slug: 'spend', name: 'BudgetBridge Spend', h1: 'BudgetBridge Spend', lede: 'Connect the spend lifecycle to your plan, from request to actuals.',
    stats: [['1', 'budget-aware workflow'], ['-44%', 'approval cycle time'], ['Live', 'budget headroom'], ['0', 'surprise overruns']],
    tagline: 'Spend that respects the plan',
    features: [['Requests', 'Employees request spend against a budget line.'], ['Approvals', 'Chains by amount, department or category.'], ['Payments', 'Hand-off to AP with matched references.'], ['Reconciliation', 'Actuals match back to the original request.'], ['Budget headroom', 'Approvers see remaining budget instantly.'], ['Overrun alerts', 'Notify owners before limits are crossed.']],
    why: [['Visibility', 'Commitments appear before invoices.'], ['Control', 'Policy applied consistently.'], ['Simplicity', 'One flow for requesters and approvers.']],
    blocks: [['From request to actual', 'Every dollar traced through the whole lifecycle.'], ['Approvals that know the budget', 'Decisions made with the plan in view.']],
    quote: 'Managers see their budget before they ask to spend it.', faqs: [['Can I set thresholds?', 'Yes, per category and role.']] },
  { slug: 'desk', name: 'BudgetBridge Desk', h1: 'BudgetBridge Desk', lede: 'Manage finance requests in one place with the data behind them.',
    stats: [['1', 'inbox for finance'], ['AI', 'drafted replies'], ['SLA', 'tracking built in'], ['100%', 'searchable history']],
    tagline: 'Stop answering the same question twice',
    features: [['Shared inbox', 'Requests from email, chat and forms in one queue.'], ['Routing', 'Assigned by topic and owner.'], ['Data-backed replies', 'AI drafts answers using governed figures.'], ['SLA timers', 'Know what is overdue.'], ['Knowledge base', 'Reuse approved answers.'], ['Reporting', 'See request volume by team.']],
    why: [['Fewer interruptions', 'Self-serve answers for common questions.'], ['Consistency', 'One approved number per question.'], ['Insight', 'See what the business keeps asking.']],
    blocks: [['Requests with context', 'Open the numbers right next to the question.'], ['AI drafts you can trust', 'Every figure cites its source.']],
    quote: 'Finance stopped being a help desk.', faqs: [['Does it integrate with Slack?', 'Yes, through the integrations hub.']] },
  { slug: 'ai-connector', name: 'AI Connector', h1: 'BudgetBridge AI Connector', lede: 'Connect governed financial data to leading AI tools for accurate answers.',
    stats: [['Governed', 'definitions'], ['Role', 'based access'], ['Traced', 'to source'], ['Lower', 'AI cost']],
    tagline: 'Give every AI tool the same numbers',
    features: [['Metric definitions', 'Define revenue, margin and headcount once.'], ['Role-based access', 'AI only sees what the user may see.'], ['Source tracing', 'Answers link to rows and files.'], ['Structured outputs', 'Predictable JSON for downstream apps.'], ['Usage controls', 'Limits and logs per user.'], ['Tool-agnostic', 'Works with the assistants your team already uses.']],
    why: [['Accuracy', 'Fewer hallucinated figures.'], ['Security', 'Permissions follow the user.'], ['Efficiency', 'Pre-aggregated context lowers token usage.']],
    blocks: [['Context built in', 'Business meaning attached to every number.'], ['Consistent outputs', 'The same question gives the same answer.']],
    quote: 'Our AI finally answers with our numbers.', faqs: [['Which AI tools work?', 'Any tool that supports secure data connectors.']] },
];

export type Solution = { slug: string; h1: string; lede: string; blocks: [string, string][]; quote: string; faqs: [string, string][] };
export const SOLUTIONS: Solution[] = [
  { slug: 'consolidation', h1: 'Consolidation in BudgetBridge', lede: 'Roll every entity, ledger and currency into one trusted view without the spreadsheet stitching.', blocks: [['One single source of truth', 'Connect ERPs, ledgers, payroll and banks. Map once, then consolidate on every refresh.'], ['Report, plan, and analyze faster than ever', 'With consolidated data in place, reports and plans update themselves and analysis starts at the answer.'], ['Multi-entity, multi-currency', 'Translate currencies, eliminate intercompany balances and keep each entity’s chart of accounts intact.']], quote: 'I’ve worked with spreadsheet consolidations for over 20 years. Nothing compares to this.', faqs: [['How does BudgetBridge automate consolidation?', 'Connectors pull ledger data, mapping rules align charts of accounts, and consolidation runs on each refresh.'], ['Can it handle multiple entities, currencies and file formats?', 'Yes. Entities, currencies and imports from CSV and Excel are supported.'], ['What makes it different?', 'It stays Excel-friendly while adding governance and automation.'], ['How does this affect reporting speed?', 'Teams commonly cut reporting time by more than half.'], ['Does it support multi-entity and multi-currency?', 'Yes, with intercompany eliminations included.']] },
  { slug: 'planning-budgeting-forecasting', h1: 'Planning, Budgeting & Forecasting', lede: 'Collaborative plans that stay connected to live actuals.', blocks: [['Budgets everyone can contribute to', 'Departments submit inside a governed template, with approvals and version history.'], ['Forecasts that refresh', 'Roll actuals into the forecast automatically and compare scenarios side by side.'], ['Variance you can explain', 'See budget vs. actual by any dimension with AI-drafted commentary.']], quote: 'We closed the planning cycle in days, not weeks.', faqs: [['Can departments plan separately?', 'Yes, with owners and approvals.'], ['Do you support driver-based models?', 'Yes.'], ['Can I compare scenarios?', 'Yes, unlimited scenarios on higher plans.']] },
  { slug: 'financial-reporting', h1: 'Financial Reporting', lede: 'Board-ready P&L, balance sheet and cash flow reporting that refreshes itself.', blocks: [['Reports built once, refreshed forever', 'Define the layout and let data flow in automatically.'], ['Board packs in minutes', 'Assemble tables, charts and commentary into a single export.'], ['Drill-down to the source', 'Click a figure to see the transactions beneath it.']], quote: 'Our board pack went from days to an afternoon.', faqs: [['Can I export to Excel or PDF?', 'Yes.'], ['Can reports be scheduled?', 'Yes, by email.']] },
  { slug: 'data-visualization', h1: 'Data Visualization', lede: 'Dashboards finance owns, built on numbers finance trusts.', blocks: [['Dashboards without a BI project', 'Drag metrics onto a canvas and share with the business.'], ['Consistent definitions', 'Every chart uses the governed metric.'], ['Interactive by default', 'Filter by entity, period or department.']], quote: 'The business finally uses finance dashboards.', faqs: [['Do I need a BI team?', 'No.'], ['Can I embed dashboards?', 'Yes, with secure links.']] },
];

export type Industry = { slug: string; name: string; h1: string; lede: string; heroH2: string; trio: [string, string][]; quote: string; blocks: [string, string, string][]; stats: [string, string][]; faqs: [string, string][] };
const ind = (slug: string, name: string, lede: string, heroH2: string, quote: string, blocks: [string, string, string][], stats: [string, string][]): Industry => ({
  slug, name, h1: `${BRAND} for ${name}`, lede, heroH2, trio: [['Real-time visibility', 'Live numbers across every location and entity'], ['Hours back every week', 'Automated data prep and reporting'], ['Effortless scalability', 'Add sites, brands and currencies without rebuilding']], quote, blocks, stats,
  faqs: [[`Does ${BRAND} integrate with ${name.toLowerCase()} systems?`, 'Yes. 60+ connectors cover ERPs, CRMs, HRIS, banks and industry platforms, plus CSV and Excel imports.'], ['How secure is the data?', 'Role-based permissions, encryption in transit and at rest, and a full audit trail.'], ['Can we still use Excel?', 'Yes. Keep your models and connect them to governed data.'], ['How long does implementation take?', 'Most teams are live within four to six weeks.']] });
export const INDUSTRIES: Industry[] = [
  ind('retail', 'Retail', 'Retail never stands still: trends change, demand fluctuates and margins shift in an instant. See every dollar, discount and return as it happens.', 'See what’s selling, what’s not, and why', '“It’s saving me at least 10 hours a week. We can see where we’re selling, where we’re not, and which products drive margin.”', [['Automated consolidation', 'See the full picture', 'Combine POS, e-commerce, inventory and ERP data across every store and brand.'], ['Real-time insights & analytics', 'Know what’s working', 'Track sell-through, margin and basket size by store, SKU or channel.'], ['Scenario planning & forecasting', 'Plan beyond the season', 'Model promotions, markdowns and demand shifts before committing buys.'], ['Cash flow & spending visibility', 'Keep costs in check', 'Watch inventory spend and supplier terms against cash on hand.']], [['75%', 'faster reporting'], ['50', 'stores consolidated'], ['4x', 'faster forecasting']]),
  ind('construction-real-estate', 'Construction & Real Estate', 'Projects, properties and partnerships each have their own numbers. Bring job costs and property results into one trusted view.', 'Job-cost clarity from site to boardroom', '“We cut reporting time in half and finally trust our WIP.”', [['Job costing', 'Margin by project', 'Pull committed cost, change orders and billings into live WIP schedules.'], ['Property roll-ups', 'Every asset in view', 'Consolidate rent rolls and operating statements by property and fund.'], ['Forecasting', 'Plan cash around milestones', 'Forecast draws, retainage and distributions.'], ['Reporting', 'Investor-ready packs', 'Produce lender and investor reports from one source.']], [['50%', 'less reporting time'], ['12', 'entities rolled up'], ['3x', 'faster WIP']]),
  ind('professional-services', 'Professional Services', 'Utilization, realization and project margin decide the year. Track them while there is still time to act.', 'Know project profitability while it matters', '“Project margins used to be a month-end surprise. Now they’re weekly.”', [['Project margins', 'By client and engagement', 'Blend time, expenses and billing into live margin views.'], ['Utilization & capacity', 'Staff to demand', 'Plan headcount against pipeline and billable targets.'], ['Revenue forecasting', 'Backlog you can trust', 'Forecast revenue from signed work and weighted pipeline.'], ['Partner reporting', 'Share the right numbers', 'Give each partner a governed view of their practice.']], [['30%', 'better realization'], ['10 h', 'saved weekly'], ['2x', 'forecast accuracy']]),
  ind('healthcare', 'Healthcare', 'Multi-site operators need clean comparisons across clinics, practices and facilities.', 'One view of every site', '“Comparing clinics used to take a week. Now it takes a click.”', [['Multi-site visibility', 'Compare every location', 'Standardize P&Ls across sites despite different systems.'], ['Payer mix & revenue', 'Understand yield', 'Track collections and denials by payer.'], ['Staffing & labor cost', 'Plan the schedule', 'Model labor against volume.'], ['Capital planning', 'Invest with evidence', 'Prioritize equipment and expansion.']], [['9', 'sites consolidated'], ['60%', 'faster close'], ['4 h', 'saved per report']]),
  ind('manufacturing', 'Manufacturing', 'From BOMs to freight, margin hides in the details. Track product-level profitability across plants.', 'Product margins, plant by plant', '“Product margin used to be an annual exercise. It’s now monthly.”', [['Product margins', 'Standard vs. actual', 'Compare standard and actual cost with variance drivers.'], ['Inventory & supply', 'Working capital in view', 'Track inventory turns and purchase commitments.'], ['Plant performance', 'Benchmark facilities', 'Roll up output, scrap and labor.'], ['Demand planning', 'Plan to the order book', 'Link forecasts to bookings.']], [['4 d', 'faster close'], ['15%', 'inventory reduction'], ['3x', 'scenario speed']]),
  ind('non-profit', 'Non-profit', 'Fund accounting, grants and restrictions need clarity and transparency.', 'Grant reporting without the grind', '“Grant reports that took days now take an hour.”', [['Grant tracking', 'Restricted vs. unrestricted', 'Track spend against each award and period.'], ['Program budgets', 'Cost per outcome', 'Allocate overhead and report by program.'], ['Board reporting', 'Clear for trustees', 'Share simple, trusted summaries.'], ['Donor forecasting', 'Plan with pledges', 'Forecast revenue from pledges and renewals.']], [['80%', 'faster grant reports'], ['1', 'source of truth'], ['5 h', 'saved weekly']]),
  ind('financial-services', 'Financial Services', 'Audit-ready close and clear controls matter as much as speed.', 'Audit-ready, every close', '“Our auditors now ask for read-only access first.”', [['Audit-ready close', 'Controls built in', 'Preparer and reviewer sign-offs with timestamps.'], ['Fund & entity reporting', 'Consolidate vehicles', 'Roll up funds and management companies.'], ['Fee & carry forecasting', 'Plan revenue', 'Model fee streams and performance.'], ['Compliance reporting', 'Evidence on demand', 'Trace each figure to source.']], [['2 d', 'to close'], ['100%', 'audit trail'], ['6x', 'faster evidence']]),
  ind('hospitality-entertainment', 'Hospitality & Entertainment', 'Daily revenue, labor and occupancy drive results across every property.', 'Location P&L, daily', '“Reporting at the click of a button.”', [['Daily flash reports', 'Every property, every morning', 'Combine PMS, POS and payroll.'], ['Labor planning', 'Staff to demand', 'Model labor against occupancy.'], ['Portfolio roll-ups', 'Compare properties', 'Standardize reporting.'], ['Capital planning', 'Renovation ROI', 'Forecast returns.']], [['1 click', 'portfolio report'], ['70%', 'less manual work'], ['Daily', 'flash reports']]),
  ind('technology', 'Technology', 'SaaS metrics demand precision: ARR, churn, CAC and runway, defined once and trusted everywhere.', 'ARR you can trust', '“Board metrics now reconcile to the penny.”', [['SaaS metrics', 'ARR, NRR and churn', 'Compute metrics from billing and CRM data.'], ['Headcount planning', 'Hire to plan', 'Link hiring plans to budget and runway.'], ['Cash & runway', 'Know your months', 'Forecast burn with scenarios.'], ['Board reporting', 'Investor-ready', 'Automated KPI packs.']], [['3 h → 5 min', 'monthly report'], ['40%', 'faster planning'], ['1', 'metric definition']]),
  ind('transportation-logistics', 'Transportation & Logistics', 'Margins are made per mile and per lane. Track cost and yield in real time.', 'Cost per mile, live', '“We see lane profitability weekly instead of quarterly.”', [['Lane profitability', 'Yield by route', 'Combine TMS and ledger data.'], ['Fleet cost', 'Fuel, maintenance, labor', 'Track cost per mile.'], ['Cash planning', 'Plan around payment terms', 'Forecast collections and fuel spend.'], ['Network reporting', 'Terminal comparisons', 'Roll up depots and regions.']], [['2 d', 'faster close'], ['12%', 'margin lift'], ['Weekly', 'lane P&L']]),
];

export const INTEGRATIONS: [string, string, string][] = [
  ['Oracle NetSuite', 'ERP', 'Accounting and resource planning'], ['QuickBooks (Desktop, Online)', 'Finance & Accounting', 'Accounting software'], ['Sage Intacct', 'ERP', 'ERP for mid-sized businesses'],
  ['Microsoft Business Central', 'ERP', 'Cloud ERP for SMBs'], ['Xero', 'Finance & Accounting', 'Cloud accounting'], ['SAP Business One', 'ERP', 'ERP for growing companies'],
  ['Salesforce', 'Sales & Marketing', 'CRM'], ['HubSpot', 'Sales & Marketing', 'CRM and marketing'], ['ADP Workforce', 'Human Resources', 'Payroll and HR'],
  ['Workday', 'Human Resources', 'HCM and finance'], ['BambooHR', 'Human Resources', 'HR platform'], ['Gusto', 'Human Resources', 'Payroll'],
  ['Shopify', 'Retail & E-commerce', 'E-commerce platform'], ['Stripe', 'Finance & Accounting', 'Payments'], ['Snowflake', 'IT & Data', 'Data warehouse'],
  ['BigQuery', 'IT & Data', 'Data warehouse'], ['Google Sheets', 'General Business', 'Spreadsheets'], ['Microsoft Excel', 'General Business', 'Spreadsheets'],
  ['Yardi', 'Property management', 'Property management'], ['Procore', 'Real Estate & Construction', 'Construction management'], ['Toast', 'Specialized Industry', 'Restaurant platform'],
  ['Zendesk', 'Customer Service', 'Support platform'], ['Harvest', 'Professional Services', 'Time tracking'], ['NetSuite SuiteProjects', 'Professional Services', 'Project accounting'], ['Oracle Fusion', 'ERP', 'Enterprise ERP'],
  ['Brex', 'Finance & Accounting', 'Spend management'], ['Ramp', 'Finance & Accounting', 'Spend management'], ['SAP S/4HANA', 'ERP', 'Enterprise ERP'], ['Fishbowl', 'Operations & Supply Chain', 'Inventory management'], ['Square', 'Retail & E-commerce', 'POS'],
];
export const INTEGRATION_CATS = ['All', 'Human Resources', 'ERP', 'Sales & Marketing', 'IT & Data', 'Finance & Accounting', 'Retail & E-commerce', 'General Business', 'Property management', 'Customer Service', 'Real Estate & Construction', 'Professional Services', 'Operations & Supply Chain', 'Specialized Industry'];

export const BLOG = [
  { slug: 'fpa-analysts', title: 'What Does an FP&A Analyst Actually Do?', cat: 'FP&A', min: 8, ex: 'The role, the daily workflow and the skills that separate good analysts from great ones.' },
  { slug: 'consolidated-financial-statements', title: 'Consolidated Financial Statements: A Practical Guide', cat: 'Consolidation', min: 10, ex: 'How consolidation works, where it breaks and how automation fixes it.' },
  { slug: 'best-business-budgeting-software', title: 'Best Business Budgeting Software in 2026', cat: 'Budgeting', min: 12, ex: 'What to look for, how the options compare and the mistakes to avoid.' },
  { slug: 'best-fpa-software-solutions', title: 'How to Choose the Best FP&A Software', cat: 'FP&A', min: 11, ex: 'A buyer’s checklist covering integrations, models, AI and total cost.' },
  { slug: 'financial-dashboards-for-fpa-professionals', title: 'Financial Dashboards for FP&A Professionals', cat: 'Reporting', min: 7, ex: 'The ten dashboards every finance team should have and how to build them.' },
  { slug: 'rolling-forecast-guide', title: 'Rolling Forecasts: How to Start', cat: 'Forecasting', min: 9, ex: 'Move from annual budgets to a forecast that never goes stale.' },
  { slug: 'variance-analysis-explained', title: 'Variance Analysis Explained with Examples', cat: 'Budgeting', min: 8, ex: 'Price, volume and mix variance, step by step.' },
  { slug: 'month-end-close-checklist', title: 'The Month-End Close Checklist', cat: 'Close', min: 6, ex: 'A practical checklist that shortens your close by days.' },
  { slug: '13-week-cash-flow', title: 'Building a 13-Week Cash Flow Forecast', cat: 'Cash', min: 9, ex: 'Template, assumptions and common pitfalls.' },
];
export const GLOSSARY = [
  ['Accrual', 'Revenue or expense recorded when earned or incurred rather than when cash moves.'], ['Budget variance', 'The difference between planned and actual results.'], ['Burn rate', 'The speed at which a company spends its cash.'], ['Chart of accounts', 'The structured list of accounts used to categorize transactions.'],
  ['Consolidation', 'Combining the financial results of multiple entities into one set of statements.'], ['DSO', 'Days sales outstanding: average days to collect receivables.'], ['EBITDA', 'Earnings before interest, taxes, depreciation and amortization.'], ['Flux analysis', 'Explaining period-over-period changes in account balances.'],
  ['FP&A', 'Financial planning and analysis: budgeting, forecasting and decision support.'], ['Intercompany elimination', 'Removing transactions between group entities so they are not double counted.'], ['Rolling forecast', 'A forecast that extends forward as each period closes.'], ['Zero-based budgeting', 'Building each budget from zero rather than from last year.'],
];
export const TEMPLATES = [['13-Week Cash Flow Forecast', 'Cash'], ['Annual Budget Workbook', 'Budgeting'], ['Departmental Budget Template', 'Budgeting'], ['Month-End Close Checklist', 'Close'], ['Variance Analysis Report', 'Reporting'], ['SaaS Metrics Dashboard', 'KPI'], ['Headcount Planning Model', 'Planning'], ['Rolling Forecast Model', 'Forecasting']];

export const LEADERS = [['Maya Okafor', 'Co-Founder & CEO'], ['Daniel Reyes', 'Co-Founder & CPO'], ['Priya Nair', 'Co-Founder & CTO'], ['Tom Becker', 'Chief People Officer'], ['Lena Fischer', 'CFO'], ['Samir Haddad', 'CRO'], ['Grace Tan', 'CCO'], ['Ilya Petrov', 'EVP Engineering']];
export const JOBS = [['Senior Full-Stack Engineer', 'Engineering', 'Remote'], ['Forward-Deployed Financial Engineer', 'Services', 'Remote · US'], ['Product Designer', 'Design', 'Remote'], ['Customer Success Manager', 'Customer', 'Remote · EU'], ['Account Executive, Mid-Market', 'Sales', 'Remote · US']];
export const COMPANY_FAQ: [string, string][] = [['What is BudgetBridge?', 'BudgetBridge is a finance operations platform that unifies your data and powers planning, close, cash, spend and AI on one governed foundation.'], ['Who is BudgetBridge built for?', 'Finance teams at growing companies who rely on Excel and want automation without losing flexibility.'], ['What problems does BudgetBridge solve?', 'Manual consolidation, stale reports, slow budgets and unreliable forecasts.'], ['How does BudgetBridge work with Excel?', 'Your models stay in Excel; data, versions and permissions are managed centrally.'], ['How can I get started?', 'Start a free trial or request a demo.']];
export const LEGAL: Record<string, [string, string]> = {
  'website-terms': ['Website Terms of Use', 'These terms govern your use of the BudgetBridge website.'], terms: ['Terms of Service', 'These terms govern use of the BudgetBridge platform.'], privacy: ['Privacy Policy', 'How BudgetBridge collects, uses and protects personal data.'],
  dpa: ['Data Processing Agreement', 'The data processing terms that apply to customer data.'], 'ai-terms': ['AI Terms', 'The terms that apply to AI features, including data use and output review.'], 'sub-processors': ['Sub Processors', 'Third parties that process data on our behalf: Supabase (database & auth), Stripe (payments), Google (AI processing).'],
  trust: ['Trust Center', 'Security, privacy and compliance practices.'], 'do-not-sell': ['Do Not Sell or Share My Personal Information', 'BudgetBridge does not sell personal information.'] };
