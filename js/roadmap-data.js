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
      next: ["specialty"],
      links: []
    },
    {
      id: "specialty",
      title: "Pick a specialty",
      stage: "specialty",
      x: 1500,
      y: 220,
      kinds: ["cert"],
      tracks: [],
      level: "intermediate",
      briefing: "One topic that makes you better at SOC work. Seven to choose from.",
      why: "Tier 1 candidates look alike on paper. One specialty, learned hands-on, gives you more to say in the interview and more to do on shift.",
      next: ["topic-pentest", "topic-cloud", "topic-malware", "topic-forensics", "topic-detection", "topic-hunting", "topic-ai"],
      links: []
    },
    {
      id: "topic-pentest",
      title: "Penetration testing",
      stage: "specialty",
      x: 1800,
      y: 40,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Learn the attacks you will catch in logs. TCM PJPT, TryHackMe PT1, TCM PNPT, HTB CPTS, OffSec OSCP.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "OffSec OSCP", href: "https://www.offsec.com/courses/pen-200/" }]
    },
    {
      id: "topic-cloud",
      title: "Cloud security",
      stage: "specialty",
      x: 1800,
      y: 150,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Read cloud logs and investigate attacks in Azure, Microsoft 365, and AWS. Microsoft SC-200, AWS Security Specialty.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "Microsoft SC-200", href: "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/" }]
    },
    {
      id: "topic-malware",
      title: "Malware analysis",
      stage: "specialty",
      x: 1800,
      y: 260,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Take a suspicious file apart instead of escalating it. TCM PMRP, plus courses.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "TCM PMRP", href: "https://certifications.tcm-sec.com/pmrp/" }]
    },
    {
      id: "topic-forensics",
      title: "Forensics",
      stage: "specialty",
      x: 1800,
      y: 370,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Work out what happened on a machine after the alert. 13Cubed, INE eCDFP, CyberDefenders CCDL2.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "13Cubed training", href: "https://training.13cubed.com/" }]
    },
    {
      id: "topic-detection",
      title: "Detection engineering",
      stage: "specialty",
      x: 1800,
      y: 480,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Write, test, and tune the rules that fire alerts. Splunk Cybersecurity Defense Engineer, Centri CDEA, HTB CDEP.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "Splunk Certified Cybersecurity Defense Engineer", href: "https://www.splunk.com/en_us/training/certification-track/splunk-certified-cybersecurity-defense-engineer.html" }]
    },
    {
      id: "topic-hunting",
      title: "Threat hunting",
      stage: "specialty",
      x: 1800,
      y: 590,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Go looking for attackers your alerts missed. TCM PSAP, OffSec OSTH, INE eCTHP.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "TCM PSAP", href: "https://certifications.tcm-sec.com/psap/" }]
    },
    {
      id: "topic-ai",
      title: "AI security",
      stage: "specialty",
      x: 1800,
      y: 700,
      kinds: ["cert"],
      tracks: ["soc"],
      level: "intermediate",
      briefing: "Recognize attacks on AI apps. TryHackMe AI1, HTB COAE, OffSec OSAI.",
      why: "One of the specialty topics after Projects.",
      next: [],
      links: [{ label: "TryHackMe AI1", href: "https://tryhackme.com/aisecurity" }]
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
    { from: "thm-sal1", to: "projects" },
    { from: "projects", to: "specialty" },
    { from: "specialty", to: "topic-pentest" },
    { from: "specialty", to: "topic-cloud" },
    { from: "specialty", to: "topic-malware" },
    { from: "specialty", to: "topic-forensics" },
    { from: "specialty", to: "topic-detection" },
    { from: "specialty", to: "topic-hunting" },
    { from: "specialty", to: "topic-ai" }
  ],
  labels: [
    {
      id: "choose-practical",
      text: "Choose one",
      between: ["ccd-l1", "btl1", "htb-cdsa", "thm-sal1"]
    },
    {
      id: "choose-specialty",
      text: "Pick a topic",
      between: ["topic-pentest", "topic-cloud", "topic-malware", "topic-forensics", "topic-detection", "topic-hunting", "topic-ai"]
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
