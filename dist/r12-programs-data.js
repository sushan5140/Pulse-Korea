'use strict';
// Explicitly illustrative R12 examples.
const r12Seed={
  "isMock": true,
  "disclaimer": "All records, qualification conditions, funding categories, application statuses and planning dates are illustrative. No active calls, official deadlines, awards, or admissions guarantees. Images are generated editorial illustrations, not real programs or actual scholarship recipients.",
  "selectedProgram": "biz-award",
  "selectedMonth": "2027-01",
  "selectedDay": "2027-01-15",
  "compare": [
    "biz-award",
    "business-exchange"
  ],
  "programs": [
    {
      "id": "biz-award",
      "title": "Business merit scholarship",
      "provider": "Example university award",
      "type": "Scholarship",
      "level": "Undergraduate",
      "field": "Business & management",
      "country": "South Korea",
      "funding": "Tuition support",
      "date": "2027-01-15",
      "requirements": [
        "Academic results",
        "Personal statement",
        "Language evidence"
      ],
      "eligibility": "International undergraduate applicants (example only)",
      "description": "Explore tuition-support pathways for business and management study, and organize the evidence needed before applying.",
      "photo": "R12-Scholarship-Study.png",
      "sourceStatus": "Source needed",
      "sample": true
    },
    {
      "id": "business-exchange",
      "title": "Business school exchange",
      "provider": "Example semester program",
      "type": "Exchange",
      "level": "Undergraduate",
      "field": "Business & economics",
      "country": "South Korea",
      "funding": "Funding not specified",
      "date": "2027-01-22",
      "requirements": [
        "Academic results",
        "Home institution nomination",
        "Language evidence"
      ],
      "eligibility": "Currently enrolled undergraduate students (example only)",
      "description": "Explore a semester of case-based business study and cross-cultural teamwork. Verify institutional partnerships and funding separately.",
      "photo": "R12-Business-Exchange.png",
      "sourceStatus": "Source needed",
      "sample": true
    },
    {
      "id": "market-research",
      "title": "Market research fellowship",
      "provider": "Example research placement",
      "type": "Research",
      "level": "Undergraduate",
      "field": "Market research",
      "country": "South Korea",
      "funding": "Stipend pathway",
      "date": "2027-01-27",
      "requirements": [
        "Academic results",
        "Research proposal",
        "CV"
      ],
      "eligibility": "Undergraduate research applicants (example only)",
      "description": "Explore supervised market analysis and business research opportunities.",
      "sourceStatus": "Source needed",
      "sample": true
    },
    {
      "id": "industry-project",
      "title": "Industry-linked summer program",
      "provider": "Example industry placement",
      "type": "Internship",
      "level": "Undergraduate",
      "field": "Strategy & finance",
      "country": "South Korea",
      "funding": "Funding not specified",
      "date": "2027-02-05",
      "requirements": [
        "CV",
        "Personal statement",
        "Academic results"
      ],
      "eligibility": "Undergraduate applicants (example only)",
      "description": "Explore company-facing strategy projects and practical business work.",
      "sourceStatus": "Source needed",
      "sample": true
    },
    {
      "id": "venture-program",
      "title": "Student venture accelerator",
      "provider": "Example entrepreneurship program",
      "type": "Program",
      "level": "Undergraduate",
      "field": "Entrepreneurship",
      "country": "South Korea",
      "funding": "Project support",
      "date": "2027-02-12",
      "requirements": [
        "Project outline",
        "CV",
        "Personal statement"
      ],
      "eligibility": "Student venture teams (example only)",
      "description": "Explore mentorship and practical business model development.",
      "sourceStatus": "Source needed",
      "sample": true
    }
  ],
  "saved": [
    "biz-award",
    "business-exchange"
  ],
  "applications": [
    {
      "id": "a1",
      "programId": "biz-award",
      "stage": "Preparing",
      "checklist": [
        {
          "label": "Draft personal statement",
          "checked": true
        },
        {
          "label": "Organize academic records",
          "checked": true
        },
        {
          "label": "Verify language requirements",
          "checked": false
        },
        {
          "label": "Find official application source",
          "checked": false
        }
      ],
      "note": "Check the official award terms before committing time to an application.",
      "sample": true
    },
    {
      "id": "a2",
      "programId": "business-exchange",
      "stage": "Shortlisted",
      "checklist": [
        {
          "label": "Find institutional nomination criteria",
          "checked": false
        },
        {
          "label": "Confirm semester dates",
          "checked": false
        },
        {
          "label": "Check funding and language requirements",
          "checked": false
        }
      ],
      "note": "Confirm exchange partner eligibility first.",
      "sample": true
    }
  ]
};
const r12Records=r12Seed.programs.map(p=>({...p,id:'p-r12-'+p.id,name:p.title,sub:p.provider+' · Example listing',focus:p.type,desc:p.description}));
