export const en = {
  'nav.docs': 'DOCS',
  'nav.about': 'ABOUT',
  'nav.launchApp': 'LAUNCH APP',

  'header.home': 'IJA home',

  'lang.label': 'Language',
  'lang.en': 'English',
  'lang.ko': '한국어',

  'theme.switchToDark': 'Switch to dark theme',
  'theme.switchToLight': 'Switch to light theme',

  'footer.tagline':
    'The RWA lending layer for GIWA. Supply assets to earn yield and borrow against tokenized collateral.',
  'footer.developers': 'Developers',
  'footer.documentation': 'Documentation',
  'footer.github': 'GitHub',
  'footer.giwaExplorer': 'GIWA Explorer',
  'footer.resources': 'Resources',
  'footer.about': 'About',
  'footer.giwa': 'GIWA',
  'footer.support': 'Support',
  'footer.legal': 'Legal',
  'footer.terms': 'Terms of Use',
  'footer.privacy': 'Privacy Policy',
  'footer.copyright': 'IJA © 2026',

  'landing.title': 'Credit for every asset on GIWA.',

  'about.eyebrow': '[ About ]',
  'about.title': 'About IJA',
  'about.sub':
    'The RWA lending layer for GIWA — bringing credit to every asset the chain holds.',
  'about.mission.heading': 'Mission',
  'about.mission.body':
    'IJA exists to make capital efficient and composable. By building on GIWA — an open Layer 2 built on the OP Stack — we remove the cost and latency that have held lending markets back.',
  'about.why.heading': 'Why GIWA',
  'about.why.body':
    'GIWA is an EVM-compatible Layer 2 built on the OP Stack, giving IJA access to battle-tested Ethereum tooling and low transaction costs. That keeps borrowing and lending fast and affordable for real-world assets.',
  'about.roadmap.heading': 'Roadmap',
  'about.roadmap.body':
    'The protocol is currently in development. Upcoming milestones include protocol audits, public testnet, and launch on GIWA.',

  'docs.eyebrow': '[ Developers ]',
  'docs.title': 'Documentation',
  'docs.sub':
    'Everything you need to build on IJA — protocol overview, lending mechanics, and contract references.',
  'docs.overview.heading': 'Overview',
  'docs.overview.body':
    'IJA is an over-collateralized lending protocol on GIWA. Users supply assets to earn yield and borrow against tokenized collateral. The protocol is currently in development and is not yet live.',
  'docs.lending.heading': 'Lending',
  'docs.lending.body':
    'Lenders deposit assets into liquidity pools and receive an interest-bearing position. Interest accrues from borrower demand and is settled in real time on GIWA.',
  'docs.borrowing.heading': 'Borrowing',
  'docs.borrowing.body':
    "Borrowers lock collateral and borrow funds up to each asset's loan-to-value (LTV) limit. Positions are health-factor based and liquidated automatically when they fall below the maintenance threshold.",
  'docs.contracts.heading': 'Contract addresses',
  'docs.contracts.body':
    'Smart contracts are in development. Deployed addresses and a full technical reference will be published here once the protocol is live on GIWA.',
  'privacy.eyebrow': '[ Legal ]',
  'privacy.title': 'Privacy Policy',
  'privacy.sub': 'How IJA handles your information when you use the interface.',
  'privacy.overview.heading': 'Overview',
  'privacy.overview.body':
    'IJA is a decentralized protocol. We do not collect, store, or sell your personal information. Your wallet address and transaction history are public on the blockchain.',
  'privacy.info.heading': 'Information we process',
  'privacy.info.body':
    'When you connect a wallet, the interface reads your public wallet address to display your positions. We never collect your private keys or seed phrases.',
  'privacy.storage.heading': 'Local storage',
  'privacy.storage.body':
    'The interface may store preferences (such as your theme choice) locally in your browser using localStorage. This data never leaves your device and can be cleared at any time.',
  'privacy.thirdparty.heading': 'Third-party services',
  'privacy.thirdparty.body':
    'The interface relies on public RPC endpoints and may load fonts from third-party providers. These providers may process connection metadata in accordance with their own policies.',
  'privacy.contact.heading': 'Contact',
  'privacy.contact.body':
    'If you have questions about this policy, please reach out through the official community channels.',

  'terms.eyebrow': '[ Legal ]',
  'terms.title': 'Terms of Use',
  'terms.sub': 'The terms governing your use of the IJA protocol and website.',
  'terms.overview.heading': 'Overview',
  'terms.overview.body':
    'These Terms of Use (the "Terms") govern your access to and use of the IJA website and protocol. By accessing or using the interface, you agree to be bound by these Terms.',
  'terms.use.heading': 'Use of the protocol',
  'terms.use.body':
    'IJA is a non-custodial, decentralized lending protocol. You are solely responsible for your transactions and for securing your own wallet and private keys. The interface does not hold or control your assets.',
  'terms.risks.heading': 'Risks',
  'terms.risks.body':
    'Decentralized finance involves significant risk, including smart-contract risk, liquidation risk, and market volatility. You may lose some or all of the assets you supply. Use the protocol at your own risk.',
  'terms.warranty.heading': 'No warranty',
  'terms.warranty.body':
    'The interface and protocol are provided on an "as is" and "as available" basis, without warranties of any kind, express or implied, including fitness for a particular purpose or non-infringement.',
  'terms.liability.heading': 'Limitation of liability',
  'terms.liability.body':
    'To the fullest extent permitted by law, IJA and its contributors shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the protocol.',
  'terms.changes.heading': 'Changes',
  'terms.changes.body':
    'We may update these Terms from time to time. Continued use of the interface after changes constitutes acceptance of the revised Terms.',

  'meta.title': 'IJA — The RWA lending layer on GIWA',
  'meta.description':
    'IJA is an over-collateralized RWA lending protocol being built on GIWA. Supply assets to earn yield and borrow against tokenized collateral.',
} as const;

export type TranslationKey = keyof typeof en;
