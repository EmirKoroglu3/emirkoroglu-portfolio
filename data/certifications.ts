export type CertificationRecord = {
  slug: string;
  issuer: string;
  /** Year-month (YYYY-MM); formatted per locale at render time. */
  issued: string;
  url: string;
};

export const certificationRecords: CertificationRecord[] = [
  {
    slug: "ai-coder-claude-code",
    issuer: "Udemy",
    issued: "2026-12",
    url: "https://www.udemy.com/certificate/UC-84c8f2ac-a95c-4486-bc69-bcf22046517c/",
  },
  {
    slug: "claude-code-practical-guide",
    issuer: "Udemy",
    issued: "2026-12",
    url: "https://www.udemy.com/certificate/UC-69c04039-29f4-4d8a-97dc-f1af8b0e763b/",
  },
  {
    slug: "claude-101",
    issuer: "Anthropic",
    issued: "2026-11",
    url: "https://academy.claude.com/verify/d909c4d88092b23018a3265c389d1812",
  },
  {
    slug: "claude-code-101",
    issuer: "Anthropic",
    issued: "2026-11",
    url: "https://academy.claude.com/verify/e91b8aa3d08e5ffe8f3099931d076601",
  },
  {
    slug: "generative-ai",
    issuer: "Udemy",
    issued: "2026-03",
    url: "https://www.udemy.com/certificate/UC-c8e302ba-4a6f-4808-be42-79587d78d78d/",
  },
  {
    slug: "react-redux",
    issuer: "Udemy",
    issued: "2026-01",
    url: "https://www.udemy.com/certificate/UC-354ecb33-4c5d-44b9-b120-e948b017d810/",
  },
  {
    slug: "docker-a-to-z",
    issuer: "Udemy",
    issued: "2025-12",
    url: "https://www.udemy.com/certificate/UC-e14e65ad-3834-4ee0-8255-3fe98f2c5dc7/",
  },
  {
    slug: "aspnet-core-security",
    issuer: "Udemy",
    issued: "2025-12",
    url: "https://www.udemy.com/certificate/UC-473ffc3d-c73b-4716-a669-7873b7269b0c/",
  },
  {
    slug: "owasp-secure-coding",
    issuer: "Udemy",
    issued: "2025-11",
    url: "https://www.udemy.com/certificate/UC-3d288687-c547-4e8e-b352-e7432781617c/",
  },
  {
    slug: "fullstack-web",
    issuer: "Udemy",
    issued: "2025-09",
    url: "https://www.udemy.com/certificate/UC-ce75d965-9249-4e37-b400-7df06b5a8baa/",
  },
  {
    slug: "csharp-oop-layers",
    issuer: "Udemy",
    issued: "2025-08",
    url: "https://www.udemy.com/certificate/UC-8e82f478-c741-4fc3-b1f3-1e9e49d7fd28/",
  },
  {
    slug: "frontend-web",
    issuer: "Udemy",
    issued: "2025-08",
    url: "https://www.udemy.com/certificate/UC-06a0a909-31a7-4ce9-beec-301f412f96e5/",
  },
  {
    slug: "net8-clean-architecture",
    issuer: "Udemy",
    issued: "2025-07",
    url: "https://www.udemy.com/certificate/UC-f6edd868-a236-4bc5-9690-279c4bde490b/",
  },
  {
    slug: "sql-applications",
    issuer: "Udemy",
    issued: "2025-07",
    url: "https://www.udemy.com/certificate/UC-34c6093e-cfeb-42ed-8d85-6ef4942f2e5e/",
  },
  {
    slug: "python-bootcamp",
    issuer: "Udemy",
    issued: "2025-05",
    url: "https://www.udemy.com/certificate/UC-496c3b60-32e7-45a0-9ab9-a7653ed7d74c/",
  },
  {
    slug: "csharp-fundamentals",
    issuer: "Udemy",
    issued: "2025-04",
    url: "https://www.udemy.com/certificate/UC-d09501a6-48c0-4bea-b96d-df760e1411ae/",
  },
];
