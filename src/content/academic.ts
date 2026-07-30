/**
 * academic.ts — Academic experience content.
 *
 * Populate from CV. No supervision section — omit entirely until
 * verified content is supplied.
 *
 * Date strings are free-form (e.g. "2020", "March 2018").
 * Leave endDate undefined for a current role.
 */

export interface Course {
  code?: string;
  name: string;
  /** e.g. "Undergraduate" | "Postgraduate" */
  level?: string;
  /** Teaching periods, e.g. "TP3 2020, TP1 2021" */
  periods?: string;
}

export interface AcademicRole {
  id: string;
  institution: string;
  title: string;
  department?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description?: string;
  courses?: Course[];
}

// Populated from LinkedIn and CV — most recent first
const academic: AcademicRole[] = [
  {
    id: "rmit-course-coordinator",
    institution: "RMIT University",
    title: "Course Coordinator, Lecturer & Lead Facilitator",
    department: "Data Science",
    location: "Melbourne, VIC",
    startDate: "November 2019",
    endDate: "June 2022",
    description:
      "Led curriculum design and delivery across RMIT's online and campus data science programs. Coordinated Data Visualisation & Communication, recognised as one of the Top Five courses by OSI, School of Science (2022). Recipient of the RMITOnline Star Facilitator Award (2021) and RMITOnline Rising Star Award (2020).",
    courses: [
      { name: "Data Visualisation & Communication", periods: "S1 2022 (Course Coordinator)" },
      { name: "Data Visualisation & Communicating Insights in Business", periods: "Subject Matter Expert / Course Designer" },
      { name: "Data Visualisation", periods: "S1 2020, S2 2020, TP6 2020, S1 2021, TP4 2021, TP2 2022" },
      { name: "Data Wrangling", periods: "TP3 2020, TP1 2021, S1 2021" },
      { name: "Practical Data Science with Python", periods: "TP4 2020, TP2 2021, TP6 2021" },
      { name: "Applied Analytics", periods: "TP5 2020, TP3 2021, TP1 2022" },
      { name: "Big Data Analysis (VIS week), Guest Lecturer", periods: "S1 2020" },
    ],
  },
  {
    id: "uoa-lead-facilitator",
    institution: "University of Adelaide",
    title: "Lead Academic Facilitator",
    department: "Master of Data Science (Online)",
    location: "Remote",
    startDate: "May 2020",
    endDate: "April 2022",
    description:
      "Managed the academic delivery team for the Master of Data Science (Online) program, achieving 100% student satisfaction across all 15 courses.",
    courses: [
      { name: "Applied Data Science", periods: "TP2 2020, TP6 2020" },
      { name: "Data Taming, Modelling & Visualisation", periods: "TP4 2020" },
      { name: "Human Factors & Ethics in Computer Science", periods: "TP3 2020" },
      { name: "Python A", periods: "TP5 2020" },
      { name: "Python B", periods: "TP1 2021" },
      { name: "Working with Big Data", periods: "TP2 2021, TP2 2022" },
      { name: "Application of Data Science", periods: "TP2 2021" },
      { name: "Using Machine Learning Tools", periods: "TP3 2021" },
      { name: "Big Data Analysis and Industry Project", periods: "TP4 2021" },
      { name: "Research Methods", periods: "TP6 2021" },
      { name: "Decision Science", periods: "TP1 2022" },
      { name: "Data Science Research Capstone — Part I", periods: "TP2 2022" },
      { name: "Data Science Research Capstone — Part II", periods: "TP3 2022" },
    ],
  },
  {
    id: "monash-head-tutor",
    institution: "Monash University",
    title: "Head Tutor, Data Science",
    location: "Melbourne, VIC",
    startDate: "July 2018",
    endDate: "December 2021",
    description:
      "Head tutor for data science courses. Recipient of Best Teaching Award Nominations from students in 2019, 2020, and 2021.",
    courses: [
      { name: "Data Visualisation", periods: "2020, 2021" },
      { name: "Data Wrangling", periods: "2018, 2019, 2020" },
      { name: "Data Exploration and Visualisation, Guest Tutor", periods: "S1 2019" },
    ],
  },
  {
    id: "sichuan-tutor",
    institution: "Sichuan University",
    location: "Chengdu, China",
    title: "Tutor & Guest Tutor",
    startDate: "2011",
    endDate: "2014",
    courses: [
      { name: "Operating System, Tutor", periods: "S1 2012" },
      { name: "Computer Science Courses, Guest Tutor", periods: "S2 2011, S2 2014" },
    ],
  },
];

export default academic;
