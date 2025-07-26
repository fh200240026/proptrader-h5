export function getMockResponse(params) {
  const { newsReleaseId } = params || {}

  // 模拟新闻详情数据库
  const newsDetailDatabase = {
    1: {
      newsReleaseId: 1,
      title: 'The Road To Omnichain Liquid Staking',
      author: 'PropTrader Research Team',
      content: `
        <h2>Introduction to Omnichain Liquid Staking</h2>
        <p>Omnichain liquid staking represents a revolutionary approach to staking across multiple blockchain networks, enabling users to earn rewards while maintaining liquidity of their staked assets.</p>
        
        <h3>Key Benefits</h3>
        <ul>
          <li><strong>Cross-chain compatibility</strong> - Stake assets across multiple blockchain networks</li>
          <li><strong>Maintained liquidity</strong> - Receive liquid staking tokens that can be traded or used in DeFi</li>
          <li><strong>Maximized rewards</strong> - Optimize staking rewards across different networks</li>
          <li><strong>Reduced complexity</strong> - Single interface for multi-chain staking operations</li>
        </ul>

        <h3>Technical Implementation</h3>
        <p>Our omnichain liquid staking solution leverages cutting-edge bridge technology and smart contracts to enable seamless staking operations across different blockchain ecosystems. The protocol automatically optimizes reward distribution and manages the complexity of cross-chain communications.</p>

        <h3>Future Roadmap</h3>
        <p>We are committed to expanding our omnichain capabilities, with plans to integrate additional blockchain networks and enhance the user experience through improved interfaces and automated optimization strategies.</p>
      `,
      dataTime: '2025-01-15 10:30:00',
      status: 1
    },
    2: {
      newsReleaseId: 2,
      title: 'DeFi Market Analysis: New Trends and Opportunities',
      author: 'PropTrader Analytics',
      content: `
        <h2>Current DeFi Market Landscape</h2>
        <p>The decentralized finance (DeFi) market continues to evolve rapidly, with new protocols and innovations emerging regularly. This analysis covers the latest trends and investment opportunities in the DeFi space.</p>
        
        <h3>Emerging Trends</h3>
        <ul>
          <li><strong>Real World Assets (RWAs)</strong> - Tokenization of traditional financial instruments</li>
          <li><strong>Cross-chain protocols</strong> - Enhanced interoperability between different blockchains</li>
          <li><strong>Yield optimization</strong> - Advanced strategies for maximizing returns</li>
          <li><strong>Institutional adoption</strong> - Growing participation from traditional financial institutions</li>
        </ul>

        <h3>Market Opportunities</h3>
        <p>Several key areas present significant opportunities for both retail and institutional investors. The integration of traditional finance with DeFi protocols is creating new avenues for yield generation and portfolio diversification.</p>

        <h3>Risk Considerations</h3>
        <p>While opportunities abound, investors must carefully consider smart contract risks, regulatory developments, and market volatility when participating in DeFi protocols.</p>
      `,
      dataTime: '2025-01-14 14:15:00',
      status: 1
    },
    3: {
      newsReleaseId: 3,
      title: 'Blockchain Technology Innovation Report 2024',
      author: 'PropTrader Technology Team',
      content: `
        <h2>2024 Blockchain Innovation Summary</h2>
        <p>This comprehensive report examines the most significant blockchain technology innovations of 2024, analyzing their impact on the industry and future potential.</p>
        
        <h3>Major Technological Breakthroughs</h3>
        <ul>
          <li><strong>Zero-Knowledge Proofs</strong> - Enhanced privacy and scalability solutions</li>
          <li><strong>Modular Blockchain Architecture</strong> - Separation of consensus, execution, and data availability</li>
          <li><strong>Account Abstraction</strong> - Improved user experience and smart contract wallets</li>
          <li><strong>Parallel Processing</strong> - Increased transaction throughput and efficiency</li>
        </ul>

        <h3>Industry Impact</h3>
        <p>These innovations are reshaping how blockchain networks operate, making them more efficient, secure, and user-friendly. The implications extend beyond cryptocurrency to various sectors including supply chain, healthcare, and finance.</p>

        <h3>Looking Ahead</h3>
        <p>As we move forward, we expect continued innovation in areas such as quantum resistance, environmental sustainability, and enterprise integration. These developments will further solidify blockchain's role in the global digital infrastructure.</p>
      `,
      dataTime: '2025-01-13 09:45:00',
      status: 1
    }
  }

  // 根据newsReleaseId返回对应的新闻详情，如果不存在则返回默认数据
  const newsDetail = newsDetailDatabase[newsReleaseId] || {
    newsReleaseId: parseInt(newsReleaseId) || 0,
    title: 'News Not Found',
    author: 'PropTrader',
    content: '<p>The requested news article could not be found.</p>',
    dataTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
    status: 0
  }

  return {
    code: '0000',
    msg: 'SUCCESS',
    data: newsDetail
  }
}
