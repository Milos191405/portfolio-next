// Single source of truth for certificates (files live in public/)
export const CERTIFICATES = [
  {
    code: "DP-700",
    label: "Microsoft DP-700 (Fabric Data Engineer)",
    href: "/DP-700.jpg",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/milosmirkovic-3205/credentials/d3fa82428feb26c9",
  },
  {
    code: "DP-600",
    label: "Microsoft DP-600 (Fabric)",
    href: "/DP-600.jpg",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/milosmirkovic-3205/credentials/3e155c0c99936c6c",
  },
  {
    code: "PL-300",
    label: "Microsoft PL-300 (Power BI)",
    href: "/PL-300.jpg",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/milosmirkovic-3205/credentials/d00e0450ec709abe",
  },
  {
    code: "SQL",
    label: "SQL Data Analyst Associate (DataCamp)",
    href: "/SQL Data Analyst Associate-DataCamp.pdf",
    verifyUrl: "https://www.datacamp.com/certificate/DAA0016555239643",
  },
];

// Lookup by code, e.g. CERT_BY_CODE["PL-300"]
export const CERT_BY_CODE = Object.fromEntries(
  CERTIFICATES.map((cert) => [cert.code, cert]),
);
