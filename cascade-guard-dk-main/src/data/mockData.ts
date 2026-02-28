// ============ DASHBOARD ============
export const dashboardStats = {
  totalInvoices: 12847,
  activeAlerts: 47,
  avgRiskScore: 34,
  blockedTransactions: 12,
  invoiceTrend: '+8.2%',
  alertTrend: '+12.5%',
  riskTrend: '-3.1%',
  blockedTrend: '+2',
};

export const invoiceTrendData = [
  { month: 'Jul', invoices: 820, flagged: 22 },
  { month: 'Aug', invoices: 950, flagged: 31 },
  { month: 'Sep', invoices: 1100, flagged: 28 },
  { month: 'Oct', invoices: 1040, flagged: 35 },
  { month: 'Nov', invoices: 1200, flagged: 42 },
  { month: 'Dec', invoices: 980, flagged: 38 },
  { month: 'Jan', invoices: 1150, flagged: 29 },
  { month: 'Feb', invoices: 1300, flagged: 47 },
];

export const riskDistribution = [
  { name: 'Low', value: 65, fill: 'hsl(142, 71%, 45%)' },
  { name: 'Medium', value: 22, fill: 'hsl(38, 92%, 50%)' },
  { name: 'High', value: 9, fill: 'hsl(25, 95%, 53%)' },
  { name: 'Critical', value: 4, fill: 'hsl(0, 72%, 51%)' },
];

export const tierExposureData = [
  { tier: 'Manufacturer', exposure: 245, financed: 220 },
  { tier: 'Distributor', exposure: 310, financed: 280 },
  { tier: 'Logistics', exposure: 95, financed: 82 },
  { tier: 'Wholesaler', exposure: 180, financed: 165 },
  { tier: 'Retailer', exposure: 130, financed: 115 },
];

export const recentAlerts = [
  { id: 'ALT-001', invoiceId: 'INV-78432', entity: 'Zenith Distributors', tier: 'Tier 2 – Distributor', type: 'Duplicate Invoice', severity: 'Critical', time: '2 min ago', amount: '₹52,00,000' },
  { id: 'ALT-002', invoiceId: 'INV-78445', entity: 'Omega Mfg Ltd', tier: 'Tier 1 – Manufacturer', type: 'Phantom Invoice', severity: 'High', time: '15 min ago', amount: '₹38,50,000' },
  { id: 'ALT-003', invoiceId: 'INV-78401', entity: 'Metro Wholesale', tier: 'Tier 4 – Wholesaler', type: 'Circular Trade', severity: 'High', time: '32 min ago', amount: '₹27,00,000' },
  { id: 'ALT-004', invoiceId: 'INV-78390', entity: 'Prime Retail Corp', tier: 'Tier 5 – Retailer', type: 'Dilution Fraud', severity: 'Medium', time: '1 hr ago', amount: '₹15,20,000' },
  { id: 'ALT-005', invoiceId: 'INV-78378', entity: 'Nova Logistics', tier: 'Tier 3 – Logistics', type: 'Route Deviation', severity: 'Medium', time: '2 hr ago', amount: '₹8,50,000' },
];

// ============ TIER 1: MANUFACTURER ============
export const manufacturerStats = {
  totalInvoices: 3248,
  erpValidated: 3102,
  anomaliesDetected: 89,
  phantomSuspects: 14,
};

export const manufacturerInvoices = [
  { id: 'INV-78432', supplier: 'Omega Mfg Ltd', amount: '₹50,00,000', poMatch: true, grnMatch: true, revFeasibility: 'Normal', riskScore: 12, status: 'Cleared' },
  { id: 'INV-78445', supplier: 'Alpha Industries', amount: '₹38,50,000', poMatch: true, grnMatch: false, revFeasibility: 'Suspicious', riskScore: 72, status: 'Flagged' },
  { id: 'INV-78460', supplier: 'Beta Steels', amount: '₹1,25,00,000', poMatch: false, grnMatch: false, revFeasibility: 'Anomalous', riskScore: 91, status: 'Blocked' },
  { id: 'INV-78471', supplier: 'Gamma Chemicals', amount: '₹22,30,000', poMatch: true, grnMatch: true, revFeasibility: 'Normal', riskScore: 8, status: 'Cleared' },
  { id: 'INV-78485', supplier: 'Delta Polymers', amount: '₹67,00,000', poMatch: true, grnMatch: true, revFeasibility: 'Marginal', riskScore: 45, status: 'Under Review' },
  { id: 'INV-78499', supplier: 'Sigma Metals', amount: '₹43,00,000', poMatch: false, grnMatch: true, revFeasibility: 'Suspicious', riskScore: 68, status: 'Flagged' },
];

// ============ TIER 2: DISTRIBUTOR ============
export const distributorStats = {
  totalInvoices: 4102,
  duplicatesFound: 23,
  crossLenderFlags: 8,
  collusionSuspects: 5,
};

export const distributorInvoices = [
  { id: 'INV-D-001', distributor: 'Zenith Distributors', hash: 'a3f2...9c1b', duplicateStatus: 'Duplicate Found', lender: 'HDFC Bank', cascadeFlag: true, riskScore: 88, status: 'Blocked' },
  { id: 'INV-D-002', distributor: 'Apex Distribution', hash: 'b7e1...4d2a', duplicateStatus: 'Unique', lender: 'SBI', cascadeFlag: false, riskScore: 15, status: 'Cleared' },
  { id: 'INV-D-003', distributor: 'Metro Supply Co', hash: 'c9d3...7f4e', duplicateStatus: 'Suspected', lender: 'ICICI Bank', cascadeFlag: true, riskScore: 62, status: 'Flagged' },
  { id: 'INV-D-004', distributor: 'Global Dist Ltd', hash: 'd2a5...1b8c', duplicateStatus: 'Unique', lender: 'Axis Bank', cascadeFlag: false, riskScore: 22, status: 'Cleared' },
  { id: 'INV-D-005', distributor: 'Prime Distributors', hash: 'e5f8...3a9d', duplicateStatus: 'Duplicate Found', lender: 'HDFC Bank', cascadeFlag: true, riskScore: 79, status: 'Flagged' },
];

// ============ TIER 3: LOGISTICS PROVIDER ============
export const logisticsProviderStats = {
  totalShipments: 8420,
  routeDeviations: 34,
  weightMismatches: 19,
  fakeDeliveries: 6,
  gpsAnomalies: 28,
  timeManipulations: 11,
};

export const logisticsProviderData = [
  { id: 'SHP-001', provider: 'Nova Logistics', route: 'Mumbai → Delhi', gpsDeviation: 2.1, weightMismatch: 0.5, deliveryStatus: 'Delivered', timeAnomaly: false, anomalyScore: 12, status: 'Normal' },
  { id: 'SHP-002', provider: 'TransIndia Corp', route: 'Chennai → Bangalore', gpsDeviation: 45.3, weightMismatch: 18.2, deliveryStatus: 'Suspicious', timeAnomaly: true, anomalyScore: 89, status: 'Flagged' },
  { id: 'SHP-003', provider: 'FastTrack Movers', route: 'Kolkata → Patna', gpsDeviation: 8.7, weightMismatch: 3.1, deliveryStatus: 'Delivered', timeAnomaly: false, anomalyScore: 28, status: 'Under Review' },
  { id: 'SHP-004', provider: 'SafeHaul Ltd', route: 'Ahmedabad → Jaipur', gpsDeviation: 1.2, weightMismatch: 0.8, deliveryStatus: 'Delivered', timeAnomaly: false, anomalyScore: 8, status: 'Normal' },
  { id: 'SHP-005', provider: 'QuickShip India', route: 'Pune → Hyderabad', gpsDeviation: 67.8, weightMismatch: 42.0, deliveryStatus: 'Not Confirmed', timeAnomaly: true, anomalyScore: 96, status: 'Blocked' },
  { id: 'SHP-006', provider: 'Nova Logistics', route: 'Delhi → Lucknow', gpsDeviation: 12.4, weightMismatch: 8.5, deliveryStatus: 'Suspicious', timeAnomaly: true, anomalyScore: 72, status: 'Flagged' },
];

// ============ TIER 4: WHOLESALER ============
export const wholesalerStats = {
  totalInvoices: 2890,
  circularTrades: 7,
  velocityAnomalies: 18,
  communityClusters: 4,
};

export const wholesalerInvoices = [
  { id: 'INV-W-001', wholesaler: 'Metro Wholesale', tradePattern: 'Linear', velocityScore: 0.12, cycleDetected: false, riskScore: 10, status: 'Cleared' },
  { id: 'INV-W-002', wholesaler: 'National Traders', tradePattern: 'Circular', velocityScore: 0.89, cycleDetected: true, riskScore: 92, status: 'Blocked' },
  { id: 'INV-W-003', wholesaler: 'Eastern Wholesale', tradePattern: 'Branched', velocityScore: 0.45, cycleDetected: false, riskScore: 38, status: 'Under Review' },
  { id: 'INV-W-004', wholesaler: 'Western Supply Hub', tradePattern: 'Circular', velocityScore: 0.78, cycleDetected: true, riskScore: 85, status: 'Flagged' },
  { id: 'INV-W-005', wholesaler: 'Central Goods Ltd', tradePattern: 'Linear', velocityScore: 0.15, cycleDetected: false, riskScore: 14, status: 'Cleared' },
];

// ============ TIER 5: RETAILER ============
export const retailerStats = {
  totalInvoices: 2607,
  collectionIssues: 34,
  dilutionAlerts: 12,
  paymentDelays: 56,
};

export const retailerInvoices = [
  { id: 'INV-R-001', retailer: 'Prime Retail Corp', collectionRatio: 0.45, agingDays: 120, zScore: -2.8, paymentStatus: 'Overdue', riskScore: 78, status: 'Flagged' },
  { id: 'INV-R-002', retailer: 'MegaMart India', collectionRatio: 0.92, agingDays: 15, zScore: 0.3, paymentStatus: 'On Time', riskScore: 8, status: 'Cleared' },
  { id: 'INV-R-003', retailer: 'Urban Bazaar', collectionRatio: 0.38, agingDays: 180, zScore: -3.5, paymentStatus: 'Defaulted', riskScore: 95, status: 'Blocked' },
  { id: 'INV-R-004', retailer: 'FreshChoice Stores', collectionRatio: 0.85, agingDays: 30, zScore: 0.1, paymentStatus: 'On Time', riskScore: 12, status: 'Cleared' },
  { id: 'INV-R-005', retailer: 'ValuePlus Retail', collectionRatio: 0.62, agingDays: 75, zScore: -1.4, paymentStatus: 'Delayed', riskScore: 52, status: 'Under Review' },
];

// ============ CASCADE EXPOSURE ============
export const cascadeData = [
  { chainId: 'CSC-001', tiers: 'Omega Mfg → Zenith Dist → Nova Logistics → Metro Wholesale → Prime Retail', totalFinanced: '₹1,65,00,000', actualValue: '₹50,00,000', multiplier: 3.3, riskLevel: 'Critical' },
  { chainId: 'CSC-002', tiers: 'Alpha Ind → Apex Dist → TransIndia → Eastern Wholesale → MegaMart', totalFinanced: '₹95,00,000', actualValue: '₹42,00,000', multiplier: 2.26, riskLevel: 'High' },
  { chainId: 'CSC-003', tiers: 'Beta Steels → Global Dist → FastTrack → Central Goods → FreshChoice', totalFinanced: '₹72,00,000', actualValue: '₹38,00,000', multiplier: 1.89, riskLevel: 'Medium' },
  { chainId: 'CSC-004', tiers: 'Gamma Chem → Metro Supply → SafeHaul → Western Hub → ValuePlus', totalFinanced: '₹48,00,000', actualValue: '₹30,00,000', multiplier: 1.6, riskLevel: 'Low' },
];

// ============ LOGISTICS (kept for backward compat) ============
export const logisticsStats = {
  totalShipments: 8420,
  routeDeviations: 34,
  weightMismatches: 19,
  fakeDeliveries: 6,
};

export const logisticsData = [
  { id: 'SHP-001', route: 'Mumbai → Delhi', gpsDeviation: 2.1, weightMismatch: 0.5, deliveryStatus: 'Delivered', anomalyScore: 12, status: 'Normal' },
  { id: 'SHP-002', route: 'Chennai → Bangalore', gpsDeviation: 45.3, weightMismatch: 18.2, deliveryStatus: 'Suspicious', anomalyScore: 89, status: 'Flagged' },
  { id: 'SHP-003', route: 'Kolkata → Patna', gpsDeviation: 8.7, weightMismatch: 3.1, deliveryStatus: 'Delivered', anomalyScore: 28, status: 'Under Review' },
  { id: 'SHP-004', route: 'Ahmedabad → Jaipur', gpsDeviation: 1.2, weightMismatch: 0.8, deliveryStatus: 'Delivered', anomalyScore: 8, status: 'Normal' },
  { id: 'SHP-005', route: 'Pune → Hyderabad', gpsDeviation: 67.8, weightMismatch: 42.0, deliveryStatus: 'Not Confirmed', anomalyScore: 96, status: 'Blocked' },
];

// ============ RISK SCORING ============
export const riskComponents = [
  { name: 'Invoice Validation', score: 28, weight: 0.15, description: 'PO-GRN-Invoice 3-way match via ERP integration' },
  { name: 'Anomaly Detection', score: 45, weight: 0.15, description: 'Isolation Forest & Autoencoder unseen pattern detection' },
  { name: 'Collusion Risk', score: 62, weight: 0.15, description: 'Graph-based community detection (Louvain algorithm)' },
  { name: 'Logistics Risk', score: 18, weight: 0.10, description: 'GPS deviation, weight mismatch & delivery verification' },
  { name: 'Dilution Risk', score: 35, weight: 0.10, description: 'Collection ratio, aging analysis & Z-score deviation' },
  { name: 'Cascade Exposure', score: 72, weight: 0.25, description: 'Cross-tier financing multiplier & dependency tracking' },
  { name: 'Forecast Risk', score: 40, weight: 0.10, description: 'Predictive model for future fraud probability' },
];

// ============ ALERTS ============
export const alertsData = [
  { id: 'ALT-001', invoiceId: 'INV-78432', entity: 'Zenith Distributors', tier: 'Tier 2', type: 'Duplicate Invoice', severity: 'Critical', time: '2026-02-26 09:14', description: 'Same invoice hash detected across 2 lenders. SHA-256 fingerprint match confirmed.', action: 'Block financing immediately. Notify compliance team.', acknowledged: false },
  { id: 'ALT-002', invoiceId: 'INV-78445', entity: 'Omega Mfg Ltd', tier: 'Tier 1', type: 'Phantom Invoice', severity: 'High', time: '2026-02-26 08:59', description: 'GRN not matched. Revenue feasibility score exceeds 3σ threshold.', action: 'Hold disbursement. Request physical verification.', acknowledged: false },
  { id: 'ALT-003', invoiceId: 'INV-78401', entity: 'Metro Wholesale', tier: 'Tier 4', type: 'Circular Trade', severity: 'High', time: '2026-02-26 08:42', description: 'Graph cycle detected: Metro → Western → National → Metro. Louvain cluster ID: 4.', action: 'Escalate to fraud investigation unit.', acknowledged: true },
  { id: 'ALT-004', invoiceId: 'INV-78390', entity: 'Prime Retail Corp', tier: 'Tier 5', type: 'Dilution Fraud', severity: 'Medium', time: '2026-02-26 08:14', description: 'Collection ratio dropped to 0.45. Z-score: -2.8.', action: 'Increase monitoring frequency. Review collection history.', acknowledged: false },
  { id: 'ALT-005', invoiceId: 'INV-78378', entity: 'Nova Logistics', tier: 'Tier 3', type: 'Route Deviation', severity: 'Medium', time: '2026-02-26 07:14', description: 'GPS deviation 67.8% from expected route. Weight mismatch 42%.', action: 'Verify delivery with recipient. Cross-check GPS logs.', acknowledged: true },
  { id: 'ALT-006', invoiceId: 'INV-78355', entity: 'Alpha Industries', tier: 'Tier 1', type: 'Over-invoicing', severity: 'Low', time: '2026-02-26 06:30', description: 'Invoice amount 15% above historical average for similar goods.', action: 'Flag for periodic review.', acknowledged: true },
  { id: 'ALT-007', invoiceId: 'INV-78510', entity: 'TransIndia Corp', tier: 'Tier 3', type: 'Fake Delivery', severity: 'Critical', time: '2026-02-26 09:05', description: 'Delivery confirmation without GPS trail. Time manipulation detected.', action: 'Block all pending disbursements. Initiate physical audit.', acknowledged: false },
  { id: 'ALT-008', invoiceId: 'INV-78520', entity: 'National Traders', tier: 'Tier 4', type: 'Velocity Anomaly', severity: 'High', time: '2026-02-26 08:30', description: 'Invoice sequencing velocity 8x above normal. Rapid-fire submission pattern.', action: 'Pause auto-approval. Manual review required.', acknowledged: false },
];

// ============ FORECASTING ============
export const forecastData = [
  { month: 'Mar', predicted: 42, actual: null },
  { month: 'Apr', predicted: 48, actual: null },
  { month: 'May', predicted: 55, actual: null },
  { month: 'Jun', predicted: 51, actual: null },
  { month: 'Jul', predicted: 60, actual: null },
  { month: 'Aug', predicted: 58, actual: null },
];

export const historicalForecast = [
  { month: 'Sep', predicted: 30, actual: 28 },
  { month: 'Oct', predicted: 35, actual: 38 },
  { month: 'Nov', predicted: 40, actual: 42 },
  { month: 'Dec', predicted: 38, actual: 35 },
  { month: 'Jan', predicted: 32, actual: 29 },
  { month: 'Feb', predicted: 45, actual: 47 },
];

export const lossEstimates = {
  potentialLoss30: '₹2.4 Cr',
  potentialLoss60: '₹4.1 Cr',
  potentialLoss90: '₹6.8 Cr',
  accuracy: 92.4,
  precision: 88.7,
  recall: 94.1,
};

// ============ ANALYTICS ============
export const analyticsData = {
  detectionAccuracy: 92.4,
  falsePositiveRate: 7.6,
  avgProcessingTime: '1.2s',
  totalFraudsPrevented: 156,
  totalSaved: '₹48.2 Cr',
};

export const monthlyDetections = [
  { month: 'Jul', detected: 18, falsePositive: 2 },
  { month: 'Aug', detected: 24, falsePositive: 3 },
  { month: 'Sep', detected: 21, falsePositive: 1 },
  { month: 'Oct', detected: 28, falsePositive: 4 },
  { month: 'Nov', detected: 32, falsePositive: 2 },
  { month: 'Dec', detected: 26, falsePositive: 3 },
  { month: 'Jan', detected: 22, falsePositive: 1 },
  { month: 'Feb', detected: 35, falsePositive: 2 },
];

// ============ AUDIT TRAIL ============
export const auditTrail = [
  { id: 'AUD-001', timestamp: '2026-02-26 09:15:32', user: 'System', action: 'Invoice Blocked', target: 'INV-78432', details: 'Duplicate fingerprint detected. Auto-blocked.' },
  { id: 'AUD-002', timestamp: '2026-02-26 09:14:10', user: 'AI Engine', action: 'Alert Generated', target: 'ALT-001', details: 'Critical alert: duplicate invoice across lenders.' },
  { id: 'AUD-003', timestamp: '2026-02-26 08:59:45', user: 'AI Engine', action: 'Risk Score Updated', target: 'INV-78445', details: 'Risk score elevated to 72 due to GRN mismatch.' },
  { id: 'AUD-004', timestamp: '2026-02-26 08:42:00', user: 'System', action: 'Cycle Detected', target: 'CSC-001', details: 'Graph analysis found circular trade pattern.' },
  { id: 'AUD-005', timestamp: '2026-02-26 08:14:20', user: 'Analyst: Priya S.', action: 'Alert Acknowledged', target: 'ALT-003', details: 'Escalated to fraud investigation unit.' },
  { id: 'AUD-006', timestamp: '2026-02-26 07:30:00', user: 'System', action: 'Scan Completed', target: 'Batch-Feb-26', details: 'Daily batch scan: 1,300 invoices processed.' },
  { id: 'AUD-007', timestamp: '2026-02-26 09:05:00', user: 'AI Engine', action: 'Logistics Anomaly', target: 'SHP-005', details: 'Fake delivery flagged. GPS trail missing.' },
  { id: 'AUD-008', timestamp: '2026-02-26 08:30:00', user: 'System', action: 'Velocity Alert', target: 'INV-W-002', details: 'Rapid invoice sequencing detected for National Traders.' },
];

// ============ GRAPH NETWORK ============
export const graphNodes = [
  { id: 'omega', label: 'Omega Mfg', type: 'manufacturer', risk: 72, x: 100, y: 100 },
  { id: 'alpha', label: 'Alpha Ind', type: 'manufacturer', risk: 45, x: 100, y: 300 },
  { id: 'zenith', label: 'Zenith Dist', type: 'distributor', risk: 88, x: 270, y: 80 },
  { id: 'apex', label: 'Apex Dist', type: 'distributor', risk: 15, x: 270, y: 220 },
  { id: 'metro-s', label: 'Metro Supply', type: 'distributor', risk: 62, x: 270, y: 360 },
  { id: 'nova', label: 'Nova Logistics', type: 'logistics', risk: 35, x: 440, y: 60 },
  { id: 'transindia', label: 'TransIndia', type: 'logistics', risk: 78, x: 440, y: 200 },
  { id: 'metro-w', label: 'Metro Wholesale', type: 'wholesaler', risk: 92, x: 610, y: 100 },
  { id: 'national', label: 'National Traders', type: 'wholesaler', risk: 85, x: 610, y: 250 },
  { id: 'western', label: 'Western Hub', type: 'wholesaler', risk: 38, x: 610, y: 400 },
  { id: 'prime', label: 'Prime Retail', type: 'retailer', risk: 78, x: 780, y: 150 },
  { id: 'megamart', label: 'MegaMart', type: 'retailer', risk: 8, x: 780, y: 320 },
];

export const graphEdges = [
  { from: 'omega', to: 'zenith', amount: '₹50L', suspicious: true },
  { from: 'omega', to: 'metro-s', amount: '₹35L', suspicious: false },
  { from: 'alpha', to: 'apex', amount: '₹42L', suspicious: false },
  { from: 'alpha', to: 'metro-s', amount: '₹28L', suspicious: true },
  { from: 'zenith', to: 'nova', amount: '₹48L', suspicious: false },
  { from: 'apex', to: 'transindia', amount: '₹40L', suspicious: true },
  { from: 'nova', to: 'metro-w', amount: '₹55L', suspicious: true },
  { from: 'transindia', to: 'national', amount: '₹48L', suspicious: false },
  { from: 'metro-s', to: 'western', amount: '₹30L', suspicious: false },
  { from: 'metro-w', to: 'prime', amount: '₹60L', suspicious: true },
  { from: 'metro-w', to: 'national', amount: '₹25L', suspicious: true },
  { from: 'national', to: 'metro-w', amount: '₹20L', suspicious: true },
  { from: 'national', to: 'megamart', amount: '₹52L', suspicious: false },
  { from: 'western', to: 'megamart', amount: '₹35L', suspicious: false },
];

// ============ AI/ML METHODOLOGY ============
export const mlApproaches = [
  {
    title: 'Supervised Learning',
    subtitle: 'Random Forest / XGBoost',
    icon: 'Brain',
    color: 'primary',
    description: 'Invoice risk classification using labeled fraud data',
    details: [
      'Training data: Historical invoices with fraud/non-fraud labels',
      'Features: Amount deviation, PO match, GRN match, revenue ratio, velocity',
      'Output: Risk score 0–100 with fraud category & confidence level',
      'Accuracy: 92.4% on validation set with 88.7% precision',
    ],
    features: ['invoice_amount', 'po_match_flag', 'grn_match_flag', 'revenue_ratio', 'supplier_history_score', 'tier_velocity', 'payment_delay_days', 'cross_lender_count'],
  },
  {
    title: 'Unsupervised Learning',
    subtitle: 'Isolation Forest / Autoencoders',
    icon: 'Search',
    color: 'info',
    description: 'Detect unseen fraud patterns without labels',
    details: [
      'Isolation Forest: Isolates anomalies via random partitioning',
      'Autoencoder: Learns normal invoice patterns, flags high reconstruction error',
      'Anomaly score: Normalized 0–1 (>0.65 = suspicious)',
      'Catches novel fraud types missed by supervised models',
    ],
    features: ['transaction_amount', 'frequency_score', 'time_delta', 'geo_distance', 'weight_ratio', 'invoice_velocity', 'network_centrality'],
  },
  {
    title: 'Graph Analytics',
    subtitle: 'Neo4j / NetworkX',
    icon: 'Network',
    color: 'warning',
    description: 'Network topology analysis for collusion detection',
    details: [
      'Nodes = Entities (manufacturer, distributor, logistics, wholesaler, retailer)',
      'Edges = Transactions with amount, date, lender',
      'Cycle detection: Identifies circular/carousel trades',
      'Community detection: Louvain algorithm for fraud clusters',
    ],
    features: ['degree_centrality', 'betweenness_centrality', 'cycle_membership', 'community_id', 'cascade_depth', 'exposure_multiplier'],
  },
  {
    title: 'Invoice Fingerprinting',
    subtitle: 'SHA-256 Hashing',
    icon: 'Fingerprint',
    color: 'destructive',
    description: 'Cross-lender duplicate detection via hash matching',
    details: [
      'Hash = SHA-256(invoice_number + GST + amount + date + supplier)',
      'Shared across lender consortium via secure API',
      'Detects same invoice financed by multiple banks',
      'Zero-knowledge proof: No raw data shared, only hashes',
    ],
    features: ['invoice_hash', 'lender_id', 'submission_timestamp', 'match_count', 'first_seen_date'],
  },
];

// ============ END USERS ============
export const endUsers = [
  {
    role: 'Banks & NBFCs',
    icon: 'Landmark',
    description: 'Primary financiers providing SCF credit',
    usage: ['Pre-disbursement risk scoring', 'Duplicate invoice detection across lenders', 'Portfolio-level cascade exposure monitoring', 'Automated block/hold decisions'],
  },
  {
    role: 'SCF Platforms',
    icon: 'Globe',
    description: 'Digital platforms facilitating invoice financing',
    usage: ['Real-time invoice validation API', 'Multi-tier transaction monitoring', 'Fraud heatmap for portfolio management', 'Integration with ERP systems'],
  },
  {
    role: 'Risk & Compliance Teams',
    icon: 'ShieldCheck',
    description: 'Internal risk management officers',
    usage: ['Dashboard for alert triage & escalation', 'Configurable risk thresholds', 'Audit trail for regulatory compliance', 'Fraud forecasting for provisioning'],
  },
  {
    role: 'Large Manufacturers',
    icon: 'Factory',
    description: 'Anchor buyers in supply chain',
    usage: ['Supplier risk assessment', 'Invoice authenticity verification', 'Supply chain network health monitoring', 'ERP integration for automated validation'],
  },
  {
    role: 'Auditors & Regulators',
    icon: 'FileSearch',
    description: 'External auditors and RBI/SEBI oversight',
    usage: ['Complete audit trail access', 'Regulatory reporting dashboards', 'Fraud pattern analysis reports', 'Cross-lender exposure reports'],
  },
];

// ============ FEATURE ENGINEERING ============
export const featureEngineering = [
  { category: 'Invoice-Level', features: ['Invoice-to-Revenue Ratio', 'PO-GRN-Invoice 3-way Match', 'Amount Deviation from Historical Mean', 'Supplier Invoice Frequency'] },
  { category: 'Tier-Level', features: ['Tier Growth Velocity', 'Cross-Tier Price Markup %', 'Invoice Sequencing Speed', 'Payment Delay Metrics'] },
  { category: 'Network-Level', features: ['Degree Centrality', 'Betweenness Centrality', 'Community Cluster ID', 'Cycle Membership Flag'] },
  { category: 'Logistics-Level', features: ['GPS Route Deviation %', 'Weight Mismatch Ratio', 'Delivery Confirmation Lag', 'Time Manipulation Score'] },
  { category: 'Cross-Tier', features: ['Cascade Exposure Multiplier', 'Cross-Lender Duplicate Count', 'Total Financed vs Actual Value', 'Collusion Network Score'] },
];

// ============ SYSTEM ARCHITECTURE ============
export const architectureSteps = [
  { step: 1, title: 'Data Ingestion', description: 'ERP feeds (PO, GRN, Invoice), Bank disbursement data, Logistics GPS/weight data', components: ['REST APIs', 'Kafka Streams', 'Batch ETL'] },
  { step: 2, title: 'Feature Engineering', description: 'Invoice-to-revenue ratio, tier velocity, payment delays, cross-tier exposure', components: ['Python/Pandas', 'Spark', 'Feature Store'] },
  { step: 3, title: 'Model Training', description: 'Fraud classification (XGBoost), Anomaly detection (Isolation Forest), Graph scoring (Neo4j)', components: ['Scikit-learn', 'TensorFlow', 'Neo4j GDS'] },
  { step: 4, title: 'Real-Time Scoring', description: 'Pre-disbursement API returning risk score, fraud category, confidence level', components: ['FastAPI', 'Redis Cache', 'Model Registry'] },
  { step: 5, title: 'Dashboard & Alerts', description: 'Fraud heatmap, tier-level visualization, network graph, real-time alerts', components: ['React', 'Recharts', 'WebSocket'] },
];

// ============ TECH STACK ============
export const techStack = [
  { category: 'Backend', items: ['Node.js / Python (FastAPI)', 'PostgreSQL', 'Redis Cache'] },
  { category: 'ML/AI', items: ['Scikit-learn / XGBoost', 'TensorFlow / PyTorch', 'SHAP (Explainability)'] },
  { category: 'Graph DB', items: ['Neo4j', 'NetworkX', 'Louvain Community Detection'] },
  { category: 'Streaming', items: ['Apache Kafka', 'Real-time Event Processing', 'WebSocket Alerts'] },
  { category: 'Frontend', items: ['React + TypeScript', 'Recharts + SVG', 'Tailwind CSS'] },
  { category: 'Cloud', items: ['AWS / Azure', 'Docker + Kubernetes', 'CI/CD Pipeline'] },
];
