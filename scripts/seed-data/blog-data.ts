export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  published: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-scalable-frontend-architecture",
    title: "Building a Scalable Frontend Architecture with Next.js",
    excerpt: "How I structured a production-ready Next.js application that handles 50K+ daily active users with clean code and optimal performance.",
    content: `When I started working on large-scale applications at IIC Labs, one thing became clear: architecture matters. A lot.

## The Challenge

We had a growing codebase with multiple React and AngularJS components that needed to work seamlessly together. The team was struggling with:

- **Component duplication**: Same UI patterns repeated across the app
- **State management chaos**: Redux stores becoming unmaintainable
- **Performance bottlenecks**: Initial load times exceeding 5 seconds
- **Developer experience**: New team members taking weeks to onboard

## The Solution

I implemented a modular architecture based on these principles:

### 1. Feature-Based Folder Structure

Instead of organizing by type (components, hooks, utils), we organized by feature:

\`\`\`
features/
  dashboard/
    components/
    hooks/
    utils/
    api/
    index.tsx
  auth/
    components/
    hooks/
    utils/
    api/
    index.tsx
\`\`\`

### 2. Shared Component Library

Built a reusable UI kit with consistent design tokens:
- Atomic design principles (atoms → molecules → organisms)
- Proper TypeScript types for all props
- Comprehensive documentation with Storybook

### 3. State Management Strategy

- **Server state**: React Query for API data
- **Client state**: Zustand for global app state
- **Local state**: useState/useReducer for component state

### 4. Performance Optimizations

The results were impressive:

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Initial Load | 5.2s | 1.8s | 65% faster |
| TTI | 6.1s | 2.3s | 62% faster |
| Bundle Size | 2.4MB | 890KB | 63% smaller |
| Onboarding | 3 weeks | 3 days | 85% faster |

## Key Takeaways

1. **Start with structure**: Good architecture makes code self-documenting
2. **Invest in DX**: Better tooling = faster development = happier team
3. **Measure everything**: You can't improve what you don't measure
4. **Iterate**: Perfect is the enemy of good

The best part? This architecture scaled effortlessly as we added 15+ new features over the next 6 months.

## What's Next?

I'm now exploring:
- React Server Components for even better performance
- Edge computing for global latency reduction
- AI-powered code generation for boilerplate

Stay tuned for more insights from my journey!`,
    date: "2026-03-28",
    readTime: "8 min read",
    tags: ["Next.js", "React", "Architecture", "Performance"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
    published: true,
  },
  {
    slug: "reducing-operational-costs-crm",
    title: "How I Cut Operational Costs by ₹15K/Month with a Custom CRM",
    excerpt: "A deep dive into building a CRM system that streamlined operations for 50+ daily users and saved the company significant money.",
    content: `At Internovo Ventures, we had a problem: our operations team was spending hours daily on manual tasks that could easily be automated.

## The Problem

Our team was managing:
- Property listings across multiple platforms
- Client communications through scattered channels
- Payment tracking with spreadsheets
- Broker coordination via WhatsApp groups

This was costing us:
- 4-5 hours daily per team member
- ₹15,000+ per month in inefficiency
- Lost leads due to poor follow-up

## Building the Solution

I designed and built a custom CRM with these features:

### Tech Stack

- **Frontend**: Next.js with Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: MySQL for structured data, Redis for caching
- **Payments**: Integrated Cashfree and PayU

### Key Features

1. **Unified Dashboard**: All operations in one place
2. **Automated Lead Assignment**: Smart routing based on broker availability
3. **Payment Gateway Integration**: Seamless transactions
4. **Real-time Notifications**: Never miss a follow-up
5. **Analytics Dashboard**: Data-driven decisions

## The Impact

The results exceeded expectations:

- **₹15,000/month saved** in operational costs
- **50+ daily active users** across the organization
- **40% reduction** in lead response time
- **95% user adoption** within the first week

## Lessons Learned

### 1. Talk to Users First

I spent a week shadowing the operations team before writing a single line of code. This understanding was invaluable.

### 2. Start Simple, Iterate Fast

We launched with core features and added complexity based on actual usage patterns.

### 3. Mobile-First Matters

60% of our users accessed the CRM from phones. Responsive design wasn't optional.

### 4. Payment Integration is Hard

Cashfree and PayU have different APIs, documentation quality, and error handling. Plan for extra testing time.

## What's Next?

We're now adding:
- AI-powered lead scoring
- Automated follow-up sequences
- Advanced analytics with predictive insights

Building internal tools is one of the most impactful things a developer can do. The ROI is immediate and measurable.`,
    date: "2026-03-15",
    readTime: "6 min read",
    tags: ["CRM", "Node.js", "MySQL", "Business"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    published: true,
  },
  {
    slug: "real-time-stock-screener",
    title: "Building a Real-Time Stock Screener with 10x Performance Boost",
    excerpt: "How I reduced data refresh time from 10 minutes to under 1 minute using React, Flask, and Redis.",
    content: `One of my most rewarding projects at Internovo was building a live stock screener that dramatically improved trading decisions.

## The Challenge

Our existing stock screener had major issues:

- Data refreshed only every 10 minutes
- Traders were missing critical opportunities
- Manual data compilation was error-prone
- No real-time alerts

## The Architecture

I designed a three-tier system:

### Frontend (React)
- Real-time charts with WebSocket connections
- Custom screener UI with draggable columns
- Alert system for price thresholds
- Responsive design for mobile trading

### Backend (Flask)
- REST API for historical data
- WebSocket server for live updates
- Data processing pipeline
- Alert trigger system

### Cache Layer (Redis)
- Sub-second data retrieval
- Pub/Sub for real-time broadcasting
- Session management
- Rate limiting

## Performance Improvements

| Metric | Before | After |
|--------|--------|-------|
| Data Refresh | 10 minutes | < 1 minute |
| API Response | 2-3 seconds | < 200ms |
| User Engagement | Low | 3x increase |
| Trading Profits | Baseline | +20% |

## Technical Deep Dive

### Redis Pub/Sub Implementation

\`\`\`python
# Flask backend publishing to Redis
import redis
import json

r = redis.Redis()

def publish_stock_data(symbol, price):
    data = json.dumps({
        'symbol': symbol,
        'price': price,
        'timestamp': time.time()
    })
    r.publish('stock_updates', data)
\`\`\`

### React WebSocket Hook

\`\`\`typescript
function useStockWebSocket(symbol: string) {
  const [data, setData] = useState<StockData | null>(null);
  
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:5000/stocks');
    
    ws.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      if (parsed.symbol === symbol) {
        setData(parsed);
      }
    };
    
    return () => ws.close();
  }, [symbol]);
  
  return data;
}
\`\`\`

## Results

The impact was immediate:

- **20% increase** in stakeholder profits
- **10x faster** data refresh
- **Real-time alerts** preventing missed opportunities
- **Positive user feedback** within the first day

## Key Takeaways

1. **Redis is a game-changer** for real-time applications
2. **WebSockets > Polling** for live data
3. **Flask + React** is a powerful combination
4. **Performance monitoring** is essential post-launch

This project taught me that the right architecture can turn an unusable tool into a profit-generating asset.`,
    date: "2026-02-20",
    readTime: "10 min read",
    tags: ["React", "Flask", "Redis", "Real-time", "Finance"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    published: true,
  },
  {
    slug: "loan-marketplace-architecture",
    title: "Engineering a Loan Marketplace with Automated Filtering",
    excerpt: "Building a lender-borrower matching platform that increased banker efficiency from manual screening to serving 50+ users daily.",
    content: `At Internovo, we identified a bottleneck in our lending operations: bankers were spending hours manually screening loan applicants.

## The Vision

Create a marketplace that:
- Automatically matches applicants with suitable lenders
- Reduces manual screening time
- Provides real-time application tracking
- Ensures compliance with lending regulations

## Technical Implementation

### Database Design (MySQL)

\`\`\`sql
CREATE TABLE loan_applicants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  credit_score INT,
  income DECIMAL(10,2),
  loan_amount DECIMAL(10,2),
  loan_purpose VARCHAR(100),
  employment_status ENUM('employed', 'self_employed', 'unemployed'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lenders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  min_credit_score INT,
  max_loan_amount DECIMAL(10,2),
  interest_rate DECIMAL(5,2),
  preferred_sectors JSON,
  is_active BOOLEAN DEFAULT true
);
\`\`\`

### Matching Algorithm

The core algorithm considers:
1. Credit score requirements
2. Loan amount limits
3. Purpose restrictions
4. Geographic availability
5. Lender capacity

### Frontend (Next.js)

- Applicant dashboard with application status
- Lender portal for managing approvals
- Admin panel for monitoring marketplace health
- Real-time notifications via WebSockets

## Results

- **50+ daily active users** in the first month
- **75% reduction** in screening time
- **Improved match quality** leading to higher approval rates
- **Scalable architecture** ready for expansion

## Lessons Learned

### 1. Data Quality Matters

The algorithm is only as good as the data. We spent significant time on:
- Input validation
- Credit score verification APIs
- Duplicate detection

### 2. Compliance is Complex

Financial products require:
- KYC integration
- AML checks
- Regulatory reporting
- Audit trails

### 3. UX Drives Adoption

Bankers are busy. The interface needed to be:
- Fast (under 2 seconds per action)
- Intuitive (minimal training required)
- Mobile-friendly (field access)

This project reinforced my belief that well-designed internal tools can transform business operations.`,
    date: "2026-01-10",
    readTime: "7 min read",
    tags: ["Next.js", "Express.js", "MySQL", "Fintech"],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop",
    published: true,
  },
  {
    slug: "otp-authentication-migration",
    title: "Migrating from Password to OTP-Based Authentication",
    excerpt: "How I redesigned our authentication system to improve security and user experience simultaneously.",
    content: `One of the most impactful changes I made at Internovo was completely overhauling our authentication system.

## The Problem with Passwords

Our users were struggling with:
- Forgotten passwords (40% of support tickets)
- Weak, reused passwords
- Password fatigue across multiple platforms
- Security concerns with stored credentials

## The Solution: Mobile OTP

I proposed and implemented a mobile OTP-based system:

### Flow

1. User enters mobile number
2. System sends 6-digit OTP via SMS
3. User enters OTP within 5 minutes
4. Session created with JWT token
5. No passwords stored anywhere

### Implementation

\`\`\`typescript
// Backend OTP generation
import crypto from 'crypto';

function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString();
}

// SMS integration
async function sendOTP(mobile: string, otp: string) {
  const response = await smsProvider.send({
    to: mobile,
    message: \`Your verification code is: \${otp}\`
  });
  
  // Store OTP with expiry
  await redis.set(
    \`otp:\${mobile}\`,
    otp,
    'EX', 300 // 5 minutes
  );
}

// Verification
async function verifyOTP(mobile: string, otp: string): Promise<boolean> {
  const storedOTP = await redis.get(\`otp:\${mobile}\`);
  
  if (!storedOTP || storedOTP !== otp) {
    return false;
  }
  
  await redis.del(\`otp:\${mobile}\`);
  return true;
}
\`\`\`

## Results

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Support Tickets | 40% password-related | 5% | 87% reduction |
| Login Success Rate | 68% | 96% | 41% increase |
| User Satisfaction | 3.2/5 | 4.7/5 | 47% increase |
| Security Incidents | 3/month | 0 | 100% reduction |

## Security Considerations

### Rate Limiting
- Max 3 OTP attempts per request
- 10-minute cooldown after failed attempts
- IP-based blocking for suspicious activity

### SMS Security
- OTP expiry: 5 minutes
- Single-use tokens
- Encrypted transmission
- Audit logging

## User Feedback

The response was overwhelmingly positive:

> "Finally, I don't have to remember another password!" - Regular user

> "Our support team has 80% fewer password reset tickets." - Support lead

## Key Learnings

1. **SMS costs money** - but support ticket savings offset it 3x
2. **International numbers** require different providers
3. **Fallback is essential** - keep email OTP as backup
4. **Education matters** - some users needed reassurance about security

This migration proved that security and usability don't have to be trade-offs. Sometimes, they go hand in hand.`,
    date: "2025-12-05",
    readTime: "8 min read",
    tags: ["Authentication", "Security", "Node.js", "Redis"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
    published: true,
  },
];

export function getPublishedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.published);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug && post.published);
}

export function getAllSlugs(): string[] {
  return blogPosts.filter((post) => post.published).map((post) => post.slug);
}

export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter(
    (post) => post.published && post.tags.includes(tag)
  );
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  blogPosts.forEach((post) => {
    if (post.published) {
      post.tags.forEach((tag) => tags.add(tag));
    }
  });
  return Array.from(tags).sort();
}
