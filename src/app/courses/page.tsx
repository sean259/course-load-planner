import CourseCard from "@/components/CourseCard";
import CoursePlanner, { type Course } from "@/components/CoursePlanner";
import TermSection from "@/components/TermSection";

// Server Component: no "use client" here.
// BS Computer Engineering courses (Third and Fourth Year), each with a unique id.
const courses: Course[] = [
  // Third Year · First Semester
  { id: 1, code: "CPE331", title: "Data and Digital Communications", lec: 3, lab: 0, units: 3, prerequisites: ["ECE204", "ECE254"], year: 3, semester: 1 },
  { id: 2, code: "CPE333", title: "Basic Occupational Safety and Health", lec: 3, lab: 0, units: 3, prerequisites: [], year: 3, semester: 1 },
  { id: 3, code: "CPE335", title: "Feedback and Control Systems", lec: 3, lab: 0, units: 3, prerequisites: ["CPE234", "EE231A", "EE281A"], year: 3, semester: 1 },
  { id: 4, code: "CPE361", title: "Logic Circuits and Design", lec: 3, lab: 1, units: 4, prerequisites: ["ECE204", "ECE254"], year: 3, semester: 1 },
  { id: 5, code: "CPE363", title: "Software Design", lec: 3, lab: 1, units: 4, prerequisites: ["CPE264"], year: 3, semester: 1 },
  { id: 6, code: "CPE381", title: "Computer Engineering Drafting and Design", lec: 0, lab: 1, units: 1, prerequisites: ["ECE204", "ECE254"], year: 3, semester: 1 },
  { id: 7, code: "CPEPE361", title: "Track Course 1", lec: 2, lab: 1, units: 3, prerequisites: ["CPE262", "CPE264"], year: 3, semester: 1 },
  { id: 8, code: "ES038", title: "Technopreneurship", lec: 3, lab: 0, units: 3, prerequisites: [], year: 3, semester: 1 },

  // Third Year · Second Semester
  { id: 9, code: "CPE334", title: "Methods of Research", lec: 3, lab: 0, units: 3, prerequisites: ["CPE361", "ENGL031", "ES031"], year: 3, semester: 2 },
  { id: 10, code: "CPE336", title: "CPE Laws and Professional Practice", lec: 2, lab: 0, units: 2, prerequisites: [], year: 3, semester: 2 },
  { id: 11, code: "CPE364", title: "Computer Networks and Security", lec: 3, lab: 1, units: 4, prerequisites: ["CPE331"], year: 3, semester: 2 },
  { id: 12, code: "CPE366", title: "Microprocessors", lec: 3, lab: 1, units: 4, prerequisites: ["CPE361"], year: 3, semester: 2 },
  { id: 13, code: "CPE368", title: "Fundamentals of Mixed Signals and Sensors", lec: 3, lab: 1, units: 4, prerequisites: ["CPE162", "CPE361", "ECE254"], year: 3, semester: 2 },
  { id: 14, code: "CPE382", title: "Introduction to HDL", lec: 0, lab: 1, units: 1, prerequisites: ["CPE162", "CPE361", "ECE254"], year: 3, semester: 2 },
  { id: 15, code: "CPEPE362", title: "Track Course 2", lec: 2, lab: 1, units: 3, prerequisites: ["CPEPE361"], year: 3, semester: 2 },
  { id: 16, code: "GE-CPE3", title: "General Education Elective 3", lec: 3, lab: 0, units: 3, prerequisites: [], year: 3, semester: 2 },

  // Fourth Year · First Semester
  { id: 17, code: "CPE461", title: "Embedded Systems", lec: 3, lab: 1, units: 4, prerequisites: ["CPE366"], year: 4, semester: 1 },
  { id: 18, code: "CPE463", title: "Computer Architecture and Organization", lec: 3, lab: 1, units: 4, prerequisites: ["CPE366"], year: 4, semester: 1 },
  { id: 19, code: "CPE465", title: "Digital Signal Processing", lec: 3, lab: 1, units: 4, prerequisites: ["CPE335"], year: 4, semester: 1 },
  { id: 20, code: "CPE481", title: "CPE Practice and Design 1", lec: 0, lab: 2, units: 2, prerequisites: ["CPE334", "CPE366"], year: 4, semester: 1 },
  { id: 21, code: "CPECC481", title: "CPE Comprehensive Evaluation Course 1", lec: 0, lab: 1, units: 1, prerequisites: ["Fourth Year standing"], year: 4, semester: 1 },
  { id: 22, code: "CPEPE463", title: "Track Course 3", lec: 2, lab: 1, units: 3, prerequisites: ["CPEPE362"], year: 4, semester: 1 },
  { id: 23, code: "ES032", title: "Engineering Economics", lec: 3, lab: 0, units: 3, prerequisites: ["ES031"], year: 4, semester: 1 },

  // Fourth Year · Second Semester
  { id: 24, code: "CPE432", title: "Emerging Technologies in CPE", lec: 3, lab: 0, units: 3, prerequisites: ["CPE363"], year: 4, semester: 2 },
  { id: 25, code: "CPE462", title: "CPE Practice and Design 2", lec: 2, lab: 2, units: 4, prerequisites: ["CPE481"], year: 4, semester: 2 },
  { id: 26, code: "CPE482", title: "Seminars and Field Trips", lec: 0, lab: 1, units: 1, prerequisites: ["CPE481"], year: 4, semester: 2 },
  { id: 27, code: "ES034", title: "Engineering Management", lec: 3, lab: 0, units: 3, prerequisites: [], year: 4, semester: 2 },
  { id: 28, code: "RIZAL031", title: "The Life and Works of Rizal", lec: 3, lab: 0, units: 3, prerequisites: [], year: 4, semester: 2 },
  { id: 29, code: "SOCSCI031", title: "Readings in Philippine History", lec: 3, lab: 0, units: 3, prerequisites: [], year: 4, semester: 2 },
];

// The four terms, in curriculum order
const terms = [
  { year: 3, semester: 1 },
  { year: 3, semester: 2 },
  { year: 4, semester: 1 },
  { year: 4, semester: 2 },
];

export default function CoursesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <CoursePlanner courses={courses}>
        {terms.map((term, index) => {
          // Courses that belong to this year + semester
          const termCourses = courses.filter(
            (course) => course.year === term.year && course.semester === term.semester
          );

          return (
            <TermSection
              key={`${term.year}-${term.semester}`}
              year={term.year}
              semester={term.semester}
              courseCount={termCourses.length}
              units={termCourses.reduce((sum, course) => sum + course.units, 0)}
              lec={termCourses.reduce((sum, course) => sum + course.lec, 0)}
              lab={termCourses.reduce((sum, course) => sum + course.lab, 0)}
              index={index}
            >
              {termCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  code={course.code}
                  title={course.title}
                  units={course.units}
                  lec={course.lec}
                  lab={course.lab}
                  prerequisites={course.prerequisites}
                />
              ))}
            </TermSection>
          );
        })}
      </CoursePlanner>
    </main>
  );
}
