/* Catalog as of the path-and-timeframe pass. The live page is HTML in
   roadmap.html; this file is the same node list for later reuse. */
window.ROADMAP = {
  nodes: [
    {
      id: "start",
      title: "Start",
      stage: "start",
      x: 48,
      y: 220,
      kinds: ["skill"],
      tracks: [],
      level: "beginner",
      briefing: "Order matters. The gate cert, then a practical cert, then a project.",
      why: "Order matters. The gate cert, then a practical cert, then a project.",
      next: ["security-plus"],
      links: []
    },
    {
      id: "security-plus",
      title: "Security+",
      stage: "certs",
      x: 320,
      y: 220,
      kinds: ["cert"],
      tracks: [],
      level: "beginner",
      briefing: "The gate cert. Broad vocabulary across threats, controls, and operations. Plan on 1 to 3 months.",
      why: "Gate cert first. Not a specialty, and not the last cert.",
      next: ["practical-cert"],
      links: [
        { label: "CompTIA Security+", href: "https://www.comptia.org/en-us/certifications/security/" },
        { label: "Professor Messer: free SY0-801 course", href: "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/" },
        { label: "Professor Messer: free SY0-701 course", href: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }
      ]
    },
    {
      id: "practical-cert",
      title: "Practical certification",
      stage: "certs",
      x: 600,
      y: 220,
      kinds: ["cert"],
      tracks: [],
      level: "intermediate",
      briefing: "Hands-on certs that test doing, not memorizing. Four ways forward: Certified CyberDefenders Level 1, Blue Team Level 1, HTB Certified Defensive Security Analyst, and TryHackMe Security Analyst Level 1. Plan on 3 to 6 months.",
      why: "You already have Security+. Do not sit another trivia exam.",
      next: ["ccd-l1", "btl1", "htb-cdsa", "thm-sal1"],
      links: []
    },
    {
      id: "ccd-l1",
      title: "Certified CyberDefenders Level 1",
      stage: "certs",
      x: 900,
      y: 40,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Certified CyberDefenders Level 1. Practical blue-team work: investigations, detections, and labs that score what you can do.",
      why: "One of the practical paths after Security+.",
      next: ["projects"],
      links: [{ label: "CyberDefenders CCDL1", href: "https://cyberdefenders.org/certifications/certified-cyberdefender-level1/" }]
    },
    {
      id: "btl1",
      title: "Blue Team Level 1",
      stage: "certs",
      x: 900,
      y: 400,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Blue Team Level 1. A hands-on defensive cert. Labs, not trivia.",
      why: "One of the practical paths after Security+.",
      next: ["projects"],
      links: [{ label: "Centri BTL1", href: "https://www.centri.org/certifications/blue-team-level-1" }]
    },
    {
      id: "htb-cdsa",
      title: "HTB Certified Defensive Security Analyst",
      stage: "certs",
      x: 900,
      y: 520,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "A week-long investigation and a written incident report. Needs the HTB Academy SOC Analyst path first.",
      why: "One of the practical paths after Security+.",
      next: ["projects"],
      links: [{ label: "Hack The Box CDSA", href: "https://academy.hackthebox.com/preview/certifications/htb-certified-defensive-security-analyst" }]
    },
    {
      id: "thm-sal1",
      title: "TryHackMe Security Analyst Level 1",
      stage: "certs",
      x: 900,
      y: 640,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Alert triage in a simulated SOC, plus graded incident reports. 24 hours at your own pace.",
      why: "One of the practical paths after Security+.",
      next: ["projects"],
      links: [{ label: "TryHackMe SAL1", href: "https://tryhackme.com/certification/security-analyst-level-1" }]
    },
    {
      id: "projects",
      title: "Projects",
      stage: "break-in",
      x: 1220,
      y: 220,
      kinds: ["project"],
      tracks: [],
      level: "intermediate",
      briefing: "One project, written up. Something a hiring manager can read in five minutes.",
      why: "Proof of work. Certs without a writeup do not travel.",
      next: [],
      links: []
    }
  ],
  edges: [
    { from: "start", to: "security-plus" },
    { from: "security-plus", to: "practical-cert" },
    { from: "practical-cert", to: "ccd-l1" },
    { from: "practical-cert", to: "btl1" },
    { from: "ccd-l1", to: "projects" },
    { from: "btl1", to: "projects" },
    { from: "practical-cert", to: "htb-cdsa" },
    { from: "practical-cert", to: "thm-sal1" },
    { from: "htb-cdsa", to: "projects" },
    { from: "thm-sal1", to: "projects" }
  ],
  labels: [
    {
      id: "choose-practical",
      text: "Choose one",
      between: ["ccd-l1", "btl1", "htb-cdsa", "thm-sal1"]
    }
  ],
  timeline: {
    maxMonths: 6,
    bands: [
      {
        id: "security-plus-time",
        label: "1–3 months",
        startMonth: 1,
        endMonth: 3,
        nodeIds: ["security-plus"]
      },
      {
        id: "practical-time",
        label: "3–6 months",
        startMonth: 3,
        endMonth: 6,
        nodeIds: ["practical-cert"]
      }
    ]
  }
};
