'use strict';

const STATS = [
  { value: '800<span>+</span>', label: 'Professionals on staff' },
  { value: '500<span>+</span>', label: 'Enterprise clients' },
  { value: '10<span>+</span>', label: 'Years delivering impact' },
  { value: '3', label: 'Global delivery centers' }
];

const STANDARDS = `Our delivery approach is informed by <a href="https://www.dama.org/cpages/body-of-knowledge" target="_blank" rel="noopener noreferrer">DAMA-DMBOK</a> for data management, <a href="https://www.iso.org/standard/60805.html" target="_blank" rel="noopener noreferrer">ISO 8000</a> for data quality, <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">the NIST AI Risk Management Framework</a> for AI governance, and <a href="https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2" target="_blank" rel="noopener noreferrer">SOC 2</a> for control evidence.`;

const CTA = {
  ctaLabel: "Let's build together",
  ctaTitle: 'Bring us the data problem that is blocking the business',
  ctaBody: 'Tell us what is failing, what decision is waiting, or what the board asked for. We will respond with a scope, a delivery path, and the first measurable milestone.',
  ctaButton: 'Book a discovery call',
  ctaMeta: 'Chicago HQ · Global delivery · Response within one business day'
};

module.exports = { STATS, STANDARDS, CTA };
