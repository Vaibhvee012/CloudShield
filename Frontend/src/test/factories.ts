export type AccountState = "NOT_CONNECTED" | "NO_DATA" | "READY";

// Shape of GET /api/security
export const posture = (state: AccountState = "READY") => ({
  data:
    state === "READY"
      ? {
          state,
          securityScore: 82,
          totalFindings: 3,
          severity: { critical: 1, high: 1, medium: 1, low: 0 },
          resources: { total: 6, healthy: 4, healthPercentage: 67 },
        }
      : {
          state,
          securityScore: null,
          totalFindings: 0,
          severity: { critical: 0, high: 0, medium: 0, low: 0 },
          resources: { total: 0, healthy: 0, healthPercentage: 0 },
        },
});

// Shape of one row from GET /api/findings
export const makeFinding = (id: string, title: string, severity: string) => ({
  id,
  title,
  severity,
  resourceId: `res-${id}`,
  resourceType: "S3",
  region: "us-east-1",
  status: "OPEN",
  category: "Storage",
  description: `${title} description`,
  resource: {
    id: `res-${id}`,
    name: `bucket-${id}`,
    type: "S3",
    region: "us-east-1",
    status: "active",
    environment: "prod",
    riskLevel: "HIGH",
    source: "AWS",
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});
