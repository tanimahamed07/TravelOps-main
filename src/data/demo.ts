export type Role = "owner" | "officer";
export type Section = "Overview" | "Clients" | "Applications" | "Documents" | "Tasks" | "Officer portal";
export type ApplicationStatus = "Documents pending" | "Document verification" | "Officer review" | "Submitted" | "Processing" | "Approved" | "Rejected" | "Cancelled";
export type Application = {
  id: string;
  client: string;
  initials: string;
  destination: string;
  service: string;
  status: ApplicationStatus;
  due: string;
  progress: number;
  officer: string;
  assignedToOfficer: boolean;
};

export const applications: Application[] = [
  { id: "APP-24018", client: "Aisha Rahman", initials: "AR", destination: "United Kingdom", service: "Visitor visa", status: "Officer review", due: "Today", progress: 72, officer: "Mei Chen", assignedToOfficer: true },
  { id: "APP-24017", client: "Rafiq Hassan", initials: "RH", destination: "Canada", service: "Study permit", status: "Documents pending", due: "Dec 21", progress: 34, officer: "Daniel Kim", assignedToOfficer: false },
  { id: "APP-24016", client: "Nusrat Jahan", initials: "NJ", destination: "Australia", service: "Visitor visa", status: "Processing", due: "Dec 22", progress: 86, officer: "Mei Chen", assignedToOfficer: true },
  { id: "APP-24015", client: "Tanvir Ahmed", initials: "TA", destination: "United States", service: "Business visa", status: "Document verification", due: "Dec 23", progress: 58, officer: "Omar Faruk", assignedToOfficer: false },
  { id: "APP-24014", client: "Samia Karim", initials: "SK", destination: "United Kingdom", service: "Student visa", status: "Submitted", due: "Dec 24", progress: 91, officer: "Mei Chen", assignedToOfficer: true },
  { id: "APP-24013", client: "Imran Chowdhury", initials: "IC", destination: "Schengen area", service: "Tourist visa", status: "Approved", due: "Completed", progress: 100, officer: "Daniel Kim", assignedToOfficer: false },
  { id: "APP-24012", client: "Farzana Alam", initials: "FA", destination: "Canada", service: "Visitor visa", status: "Officer review", due: "Dec 27", progress: 74, officer: "Mei Chen", assignedToOfficer: true },
];

export const clients = [
  { name: "Aisha Rahman", initials: "AR", email: "aisha.rahman@email.com", phone: "+880 1712 345 678", cases: 2, updated: "Dec 17, 2026", tag: "Returning client" },
  { name: "Rafiq Hassan", initials: "RH", email: "rafiq.hassan@email.com", phone: "+880 1812 908 341", cases: 1, updated: "Dec 16, 2026", tag: "New client" },
  { name: "Nusrat Jahan", initials: "NJ", email: "nusrat.jahan@email.com", phone: "+880 1911 224 560", cases: 3, updated: "Dec 16, 2026", tag: "Returning client" },
  { name: "Tanvir Ahmed", initials: "TA", email: "tanvir.a@email.com", phone: "+880 1614 777 092", cases: 1, updated: "Dec 15, 2026", tag: "New client" },
  { name: "Samia Karim", initials: "SK", email: "samia.karim@email.com", phone: "+880 1755 008 115", cases: 2, updated: "Dec 14, 2026", tag: "Returning client" },
  { name: "Imran Chowdhury", initials: "IC", email: "imran.c@email.com", phone: "+880 1866 431 200", cases: 1, updated: "Dec 13, 2026", tag: "New client" },
];

export const tasks = [
  { id: "TSK-081", title: "Review bank statements", client: "Aisha Rahman", priority: "High", assignee: "Mei Chen", due: "Today", status: "In progress", subtasks: "2 / 3" },
  { id: "TSK-080", title: "Request updated enrollment letter", client: "Rafiq Hassan", priority: "Medium", assignee: "Omar Faruk", due: "Dec 20", status: "To do", subtasks: "0 / 2" },
  { id: "TSK-079", title: "Verify travel itinerary", client: "Nusrat Jahan", priority: "Low", assignee: "Mei Chen", due: "Dec 21", status: "In progress", subtasks: "1 / 2" },
  { id: "TSK-078", title: "Prepare application summary", client: "Tanvir Ahmed", priority: "High", assignee: "Daniel Kim", due: "Dec 22", status: "To do", subtasks: "0 / 4" },
  { id: "TSK-077", title: "Submit passport copy", client: "Samia Karim", priority: "Medium", assignee: "Mei Chen", due: "Dec 23", status: "Done", subtasks: "3 / 3" },
  { id: "TSK-076", title: "Confirm appointment slot", client: "Farzana Alam", priority: "Low", assignee: "Omar Faruk", due: "Dec 24", status: "To do", subtasks: "0 / 1" },
];

export const documents = [
  { name: "Bank statement.pdf", kind: "Financial", client: "Aisha Rahman", date: "Dec 17, 2026", size: "2.4 MB", status: "Needs review", assignedToOfficer: true },
  { name: "Passport scan.pdf", kind: "Identity", client: "Samia Karim", date: "Dec 17, 2026", size: "1.8 MB", status: "Approved", assignedToOfficer: true },
  { name: "Travel itinerary.pdf", kind: "Travel plan", client: "Nusrat Jahan", date: "Dec 16, 2026", size: "840 KB", status: "Approved", assignedToOfficer: true },
  { name: "Enrollment letter.pdf", kind: "Education", client: "Rafiq Hassan", date: "Dec 15, 2026", size: "1.1 MB", status: "Correction requested", assignedToOfficer: false },
  { name: "Employment letter.pdf", kind: "Employment", client: "Aisha Rahman", date: "Dec 14, 2026", size: "620 KB", status: "Approved", assignedToOfficer: true },
];

export const activity = [
  { initials: "MC", name: "Mei Chen", action: "approved passport scan", subject: "Samia Karim", time: "12 min ago", tone: "green" },
  { initials: "OF", name: "Omar Faruk", action: "requested a correction on", subject: "Rafiq Hassan's enrollment letter", time: "48 min ago", tone: "amber" },
  { initials: "DK", name: "Daniel Kim", action: "created an application for", subject: "Tanvir Ahmed", time: "2 hours ago", tone: "blue" },
  { initials: "MC", name: "Mei Chen", action: "completed bank statement review for", subject: "Aisha Rahman", time: "3 hours ago", tone: "green" },
];

export const statusFlow: ApplicationStatus[] = ["Documents pending", "Document verification", "Officer review", "Submitted", "Processing", "Approved"];
