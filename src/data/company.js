// About, legal and testimonials-page content.
import { testimonialItems } from './testimonials';

export const about = {
  label: 'About',
  heading: 'We bring *order* to agent operations',
  sub: 'Olivexar Innovations builds the AgentOps workspace teams use to plan, document and govern their AI agents.',
  story: {
    heading: 'Why we built *Olivexar*',
    paragraphs: [
      'As teams moved from one experimental agent to dozens in production, the information about those agents scattered: instructions in documents, configurations in repositories, deployment notes in chat, execution history in spreadsheets.',
      'Olivexar was founded in 2023 by Sharan Yogarajah to give that information one governed home, so every agent has a clear owner, a versioned configuration, a known lifecycle stage and an auditable history.',
    ],
  },
  values: {
    label: 'What we value',
    heading: 'Principles behind the *product*',
    items: [
      { title: 'Visibility first', icon: 'Layers', text: 'Everyone should be able to see what an agent is, where it runs and what changed.' },
      { title: 'Accountable by design', icon: 'ShieldCheck', text: 'Roles, approvals and activity logs are built in, not bolted on.' },
      { title: 'Honest scope', icon: 'Info', text: 'We manage and document agent information. We do not run agents or host models.' },
    ],
  },
  facts: [
    { label: 'Founded', value: '2023' },
    { label: 'Founder', value: 'Sharan Yogarajah' },
    { label: 'Offices', value: 'Nuwara Eliya · San Francisco' },
  ],
};

export const testimonialsPage = {
  label: 'Testimonials',
  heading: 'Teams that keep their agents *in check*',
  sub: 'How AgentOps teams describe the problems Olivexar solves. Quotes marked "Example" are illustrative until customer testimonials are approved.',
  items: testimonialItems,
};

export const faqPage = {
  label: 'FAQ',
  heading: 'Frequently asked *questions*',
  sub: 'Everything you need to know about the platform, roles, security and pricing.',
};

export const legal = {
  privacy: {
    title: 'Privacy *Policy*',
    updated: '[Last updated date]',
    // TODO: Replace with policy text reviewed by legal counsel.
    sections: [
      { h: 'Information we collect', p: '[Describe the account, workspace and usage information Olivexar collects.]' },
      { h: 'How we use information', p: '[Describe how information is used to provide and improve the service.]' },
      { h: 'Data retention', p: '[Describe how long records and activity logs are kept.]' },
      { h: 'Your rights', p: '[Describe access, correction and deletion rights.]' },
      { h: 'Contact', p: 'Questions about privacy can be sent to hello@olivexar.com.' },
    ],
  },
  terms: {
    title: 'Terms of *Service*',
    updated: '[Last updated date]',
    // TODO: Replace with terms reviewed by legal counsel.
    sections: [
      { h: 'The service', p: 'Olivexar is a workspace for managing and documenting AI agent information and operational records. It does not execute agents or host models.' },
      { h: 'Accounts', p: '[Describe account responsibilities.]' },
      { h: 'Subscriptions and billing', p: '[Describe plans, billing periods and cancellation.]' },
      { h: 'Acceptable use', p: '[Describe acceptable use.]' },
      { h: 'Limitation of liability', p: '[Liability terms.]' },
    ],
  },
};
