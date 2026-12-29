// Page content that changes over time: focus areas, credentials, projects.
// Keep this file accurate. Only list work that exists and can be verified.

export type FocusArea = {
  icon: "cloud" | "identity" | "automation" | "exposure" | "assurance" | "supplyChain";
  title: string;
  description: string;
};

export const focusAreas: FocusArea[] = [
  {
    icon: "cloud",
    title: "Cloud & Infrastructure Security",
    description:
      "Securing AWS and Azure environments through network segmentation, encryption, infrastructure as code and cloud-native security services, including AWS Security Hub, GuardDuty, Inspector, AWS Config and CloudTrail.",
  },
  {
    icon: "identity",
    title: "Identity & Access Management",
    description:
      "Implementing least privilege, identity federation, automated provisioning, conditional access, privileged access controls and access reviews across Microsoft Entra ID, Active Directory and AWS IAM.",
  },
  {
    icon: "automation",
    title: "DevSecOps & Security Automation",
    description:
      "Engineering preventive, detective and corrective security controls using cloud-native services, Terraform, Python, PowerShell, GitHub Actions and policy as code.",
  },
  {
    icon: "exposure",
    title: "Vulnerability & Exposure Management",
    description:
      "Configuring vulnerability scanners, conducting authenticated assessments, developing dashboards and prioritizing remediation using asset criticality, CVSS, EPSS and CISA’s Known Exploited Vulnerabilities catalog.",
  },
  {
    icon: "assurance",
    title: "Security Assurance & Compliance Engineering",
    description:
      "Assessing security controls against NIST standards, automating evidence collection, monitoring compliance and translating technical findings into business risks and practical remediation recommendations.",
  },
  {
    icon: "supplyChain",
    title: "Application & Software Supply Chain Security",
    description:
      "Building portfolio projects that integrate source code analysis, dependency scanning, secrets detection, container image scanning and software bills of materials into CI/CD pipelines.",
  },
];

export type Credential = {
  name: string;
  issuer: string;
  status: "earned" | "in-progress";
};

export const credentials: Credential[] = [
  { name: "CISSP", issuer: "ISC2", status: "earned" },
  {
    name: "AWS Certified Solutions Architect - Associate",
    issuer: "AWS",
    status: "earned",
  },
  {
    name: "GIAC Defensible Security Architecture (GDSA)",
    issuer: "GIAC",
    status: "earned",
  },
  {
    name: "Azure Administrator Associate",
    issuer: "Microsoft",
    status: "earned",
  },
  {
    name: "Azure Network Engineer Associate",
    issuer: "Microsoft",
    status: "earned",
  },
  { name: "CCNA", issuer: "Cisco", status: "earned" },
  { name: "SecurityX", issuer: "CompTIA", status: "earned" },
  { name: "SecAI+", issuer: "CompTIA", status: "earned" },
  { name: "CySA+", issuer: "CompTIA", status: "earned" },
  { name: "Security+", issuer: "CompTIA", status: "earned" },
  {
    name: "AWS Certified Security - Specialty",
    issuer: "AWS",
    status: "earned",
  },
  {
    name: "Certified GRC Engineer - Practitioner (CGE-P)",
    issuer: "GRC Engineering Club",
    status: "in-progress",
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  // Repository name under your GitHub account. Leave out to show no link.
  repo?: string;
  status?: "Complete" | "In progress";
};

// Every card here links to a public repository.
export const projects: Project[] = [
  {
    title: "Operation Sentinel",
    description:
      "Self-healing AWS environment for a fictional financial firm that detects, quarantines, and audits over-privileged IAM roles and public S3 buckets the moment they appear.",
    tags: ["Terraform", "EventBridge", "Lambda", "CloudTrail", "OPA", "Checkov"],
    repo: "operation-sentinel",
    status: "In progress",
  },
  {
    title: "Cloud Network Segmentation",
    description:
      "Policy-driven AWS network segmentation. Allowed flows are written as policy, validated against guardrails, and translated into Terraform security group rules.",
    tags: ["Terraform", "Python", "Policy as Code", "MITRE ATT&CK"],
    repo: "cloud-network-segmentation",
  },
  {
    title: "From Docker to EKS",
    description:
      "Stage-by-stage container security build from local Docker through managed Kubernetes, with Trivy scanning and NIST 800-53 mapping at each layer.",
    tags: ["Docker", "EKS", "Trivy", "OpenTofu", "GitHub Actions"],
    repo: "container-security-progression",
  },
  {
    title: "Operation Aegis",
    description:
      "DevSecOps capstone on a FastAPI demo banking app, with security gates for code and dependency scanning built and the remaining phases underway.",
    tags: ["GitHub Actions", "Semgrep", "Trivy", "CodeQL"],
    repo: "operation-aegis",
    status: "In progress",
  },
  {
    title: "AWS Config Auto-Remediation",
    description:
      "AWS Config and Lambda remediation that revokes security group rules exposing SSH or RDP to the internet, mapped to NIST AC-4, CA-7, and SC-7.",
    tags: ["AWS Config", "Lambda", "CloudFormation", "NIST 800-53"],
    repo: "config-auto-revoke-sg",
  },
  {
    title: "Terraform Flask Lab",
    description:
      "Flask on EC2 provisioned with OpenTofu, authenticated from GitHub Actions with OIDC, using S3 remote state and NIST 800-53 control mapping.",
    tags: ["OpenTofu", "EC2", "GitHub OIDC", "S3 backend"],
    repo: "terraform-flask-lab",
    status: "Complete",
  },
  {
    title: "Application Vulnerability Scanning",
    description:
      "Multi-tool SAST and secrets scanning pipeline with pre-commit hooks and DefectDojo triage, mapped to NIST 800-53.",
    tags: ["Semgrep", "Gitleaks", "NJSScan", "DefectDojo", "GitHub Actions"],
    repo: "app-vuln-scanning",
    status: "Complete",
  },
  {
    title: "Container Image Scanning Pipeline",
    description:
      "CI workflow that scans container images with Trivy, enforces a vulnerability threshold, and produces SBOM and SAST reports for review.",
    tags: ["Trivy", "Syft", "Semgrep", "GitHub Actions"],
    repo: "trivy-image-scan-pipeline",
  },
];

// Not shown on the site. Move a card into `projects` and add its `repo`
// once the repository is public.
export const upcomingProjects: Project[] = [
  {
    title: "Secure GRC Pipeline",
    description:
      "Maps Terraform findings to NIST controls and MITRE ATT&CK techniques so compliance evidence comes from the infrastructure code itself.",
    tags: ["Terraform", "NIST 800-53", "MITRE ATT&CK"],
    status: "In progress",
  },
  {
    title: "Secure Incident Response",
    description:
      "Automated AWS incident response pipeline aligned to NIST 800-61, from detection through containment.",
    tags: ["AWS", "Incident Response", "NIST 800-61"],
    status: "In progress",
  },
  {
    title: "Secure Lighthouse Keeper",
    description:
      "Secrets management and encryption lab built around a fictional company, using Secrets Manager, KMS, RDS, and Lambda.",
    tags: ["Terraform", "Secrets Manager", "KMS", "RDS", "Lambda"],
    status: "In progress",
  },
  {
    title: "Private AI Workload on EKS",
    description:
      "A private document question-and-answer application on EKS with Amazon Bedrock, deployed in a personal AWS account.",
    tags: ["EKS", "Bedrock", "RAG"],
    status: "In progress",
  },
  {
    title: "Runtime Detection with Falco",
    description:
      "Falco runtime threat detection on a small EC2 host, with DVWA as the target workload to generate real alerts.",
    tags: ["Falco", "EC2", "Container security"],
  },
  {
    title: "Inspector Container Scanning",
    description:
      "Terraform lab that scans container images with Amazon Inspector and exports findings to S3.",
    tags: ["Terraform", "Amazon Inspector", "S3"],
  },
];
