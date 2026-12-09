export const mockDashboardData = {
  user: {
    firstName: "Sarah",
    lastName: "Jenkins",
    role: "Senior Broker",
  },
  summary: {
    newLeads: 18,
    meetings: 5,
    followUps: 3,
    aiSuggestions: 2,
  },
  kpis: {
    newLeads: {
      value: 124,
      trend: 12.5,
      isPositive: true,
      sparkline: [40, 50, 45, 60, 55, 70, 80]
    },
    qualifiedLeads: {
      value: 45,
      trend: 5.2,
      isPositive: true,
      sparkline: [20, 22, 25, 23, 28, 30, 35]
    },
    appointments: {
      value: 28,
      trend: -2.4,
      isPositive: false,
      sparkline: [15, 12, 14, 10, 16, 12, 11]
    },
    revenue: {
      value: "$2.4M",
      trend: 18.2,
      isPositive: true,
      sparkline: [1.2, 1.4, 1.3, 1.8, 1.7, 2.1, 2.4]
    },
    conversionRate: {
      value: "8.4%",
      trend: 1.2,
      isPositive: true,
      sparkline: [6.5, 7.0, 7.2, 7.5, 7.8, 8.1, 8.4]
    },
    responseTime: {
      value: "4.2m",
      trend: 15.0, // improvement
      isPositive: true,
      sparkline: [10, 9, 8, 7, 5, 4.5, 4.2]
    }
  }
};
