export interface Certification {
  title: string;
  issuer: string;
  description: string;
  credentialUrl: string;
  logo: string;
}

export const certifications: Certification[] = [
  {
    title: "Develop Serverless Apps with Firebase",
    issuer: "Google Cloud",
    description:
      "Demonstrates the ability to design and build serverless applications using Firebase services such as Authentication, Firestore, Cloud Functions, and Hosting, including end-to-end deployment and debugging on Google Cloud.",
    credentialUrl:
      "https://www.credly.com/badges/94265e1c-38d0-49ee-8c70-0b6ed720f09e/public_url",
    logo: "google-cloud"
  },
  {
    title: "Analyze BigQuery Data in Connected Sheets",
    issuer: "Google Cloud",
    description:
      "Shows proficiency in querying public and sample datasets in BigQuery using the web UI and analyzing them in Google Sheets via Connected Sheets to build live, shareable reports and dashboards.",
    credentialUrl:
      "https://www.credly.com/badges/39eb6c93-a815-4367-bba9-eb1418bf4fdc/public_url",
    logo: "google-cloud"
  },
  {
    title: "Analyze Sentiment with Natural Language API",
    issuer: "Google Cloud",
    description:
      "Validates skills in using the Cloud Natural Language API to extract sentiment from unstructured text, interpret sentiment scores and magnitudes, and integrate the API into applications.",
    credentialUrl:
      "https://www.credly.com/badges/c9710302-ccce-433c-956b-9542e283bc18/public_url",
    logo: "google-cloud"
  },
  {
    title: "Manage Kubernetes in Google Cloud",
    issuer: "Google Cloud",
    description:
      "Covers building and containerizing applications, creating and managing Google Kubernetes Engine clusters with kubectl, and deploying workloads using modern deployment and CI/CD practices.",
    credentialUrl:
      "https://www.credly.com/badges/d141fac4-8c8b-4e1a-8a79-19d28a1da1f0/public_url",
    logo: "google-cloud"
  },
  {
    title: "Build Real World AI Applications with Gemini and Imagen",
    issuer: "Google Cloud",
    description:
      "Demonstrates the ability to build end-to-end AI applications using Gemini and Imagen for text understanding, image recognition, and image generation, and deploy them on Vertex AI.",
    credentialUrl:
      "https://www.credly.com/badges/7ba62a0d-d92f-401e-a729-06cd4d8091a4/public_url",
    logo: "google-cloud"
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    description:
      "Verifies advanced knowledge of Oracle Cloud Infrastructure generative AI services, including prompt design, model selection, governance, security, and integrating GenAI into enterprise solutions.",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=A8E90F06BC6053B4C6F9988B3DA34AC095501B1A13827A8F0A4830F7AC53FD22",
    logo: "oracle"
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    description:
      "Demonstrates foundational understanding of AI and machine learning concepts, responsible AI, and how to use Oracle Cloud Infrastructure services to build basic AI solutions.",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=1ECE738F4DC169332771B14B9976924383304648DCDA1C7D0CEF9B8800F15C37",
    logo: "oracle"
  },
  {
    title: "Java Programming Certification",
    issuer: "GeeksforGeeks",
    description:
      "Validates understanding of core Java concepts including object-oriented programming, collections, exception handling, and basic data structures through hands-on coding problems.",
    credentialUrl:
      "https://www.geeksforgeeks.org/certificate/10a7114ae73ef4eee89a2c12459d75a9",
    logo: "geeksforgeeks"
  },
  {
    title: "AWS Certified Solutions Architect",
    issuer: "GeeksforGeeks",
    description:
      "Industry-recognized certification validating the ability to design, implement, and optimize secure, scalable, and cost-effective architectures on AWS.",
    credentialUrl:
      "https://www.geeksforgeeks.org/certificate/0ac65e9bfd865362aa1277541b9cda3d",
    logo: "geeksforgeeks"
  },
  {
    title: "MongoDB Certification",
    issuer: "GeeksforGeeks",
    description:
      "Covers modeling data in MongoDB, designing schemas, and using CRUD operations, indexing, and aggregation to build performant NoSQL applications.",
    credentialUrl:
      "https://www.geeksforgeeks.org/certificate/fbee720a6a99058479cb4f50d0111994",
    logo: "geeksforgeeks"
  }
];
