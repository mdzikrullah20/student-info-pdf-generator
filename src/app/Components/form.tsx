'use client';

import { useState } from 'react';

// Defines the structure for a single subject
interface Subject {
  subjectCode: string;
  subjectName: string;
  totalCredit: number | '';
  creditEarned: number | '';
  grade: string;
}

// Defines the main component for the page
export default function Home() {
  const [studentData, setStudentData] = useState({
    examSession: 'EXAMINATION JUNE-2025',
    instt: '',
    name: '',
    rollNo: '',
    semester: '',
    status: 'Regular',
    photoUrl: 'https://placehold.co/80x80/E0E7FF/000000?text=Photo',
  });

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [cgpa, setCgpa] = useState('');
  const [sgpa, setSgpa] = useState('');

  // Function to handle changes in the main student information fields
  const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStudentData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Function to handle changes in a specific subject's fields
  const handleSubjectChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const newSubjects = [...subjects];
    // Convert credit fields to numbers
    if (name === 'totalCredit' || name === 'creditEarned') {
      newSubjects[index] = { ...newSubjects[index], [name]: Number(value) || '' };
    } else {
      newSubjects[index] = { ...newSubjects[index], [name]: value };
    }
    setSubjects(newSubjects);
  };

  // Function to add a new empty subject row
  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        subjectCode: '',
        subjectName: '',
        totalCredit: '',
        creditEarned: '',
        grade: '',
      },
    ]);
  };

  // Function to remove a subject row
  const removeSubject = (index: number) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
  };

  // Calculate total credits for display
  const totalCredits = subjects.reduce((sum, subject) => sum + (Number(subject.totalCredit) || 0), 0);
  const creditsEarned = subjects.reduce((sum, subject) => sum + (Number(subject.creditEarned) || 0), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-sm text-gray-800 antialiased">
      <main className="mx-auto w-full max-w-4xl rounded-xl bg-white p-8 shadow-lg">
        {/* Header and Student Details */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-start md:gap-12">
          <div className="flex w-full flex-col">
            <h1 className="mb-2 text-center text-xl font-bold text-slate-800 md:text-2xl">
              {studentData.examSession}
            </h1>
            <p className="mb-4 text-center font-medium text-blue-700">
              Bachelor of Technology (Computer Science &amp; Engineering)
            </p>

            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-300 p-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Roll No */}
              <div className="flex items-center gap-2">
                <span className="font-bold">ROLL NO.:</span>
                <input
                  type="text"
                  name="rollNo"
                  value={studentData.rollNo}
                  onChange={handleStudentChange}
                  placeholder="e.g., 0174CS233D39"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs"
                />
              </div>

              {/* Name */}
              <div className="col-span-1 flex items-center gap-2 lg:col-span-2">
                <span className="font-bold">NAME:</span>
                <input
                  type="text"
                  name="name"
                  value={studentData.name}
                  onChange={handleStudentChange}
                  placeholder="e.g., MD ZIKRULLAH"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs"
                />
              </div>

              {/* Instt */}
              <div className="flex items-center gap-2">
                <span className="font-bold">INSTT.:</span>
                <input
                  type="text"
                  name="instt"
                  value={studentData.instt}
                  onChange={handleStudentChange}
                  placeholder="e.g., Bhopal Institute of Technology"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs"
                />
              </div>

              {/* Semester */}
              <div className="flex items-center gap-2">
                <span className="font-bold">SEMESTER:</span>
                <input
                  type="text"
                  name="semester"
                  value={studentData.semester}
                  onChange={handleStudentChange}
                  placeholder="e.g., VI"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs"
                />
              </div>

              {/* Status */}
              <div className="flex items-center gap-2">
                <span className="font-bold">STATUS:</span>
                <input
                  type="text"
                  name="status"
                  value={studentData.status}
                  onChange={handleStudentChange}
                  className="w-full rounded-md border border-gray-300 p-1 text-xs"
                />
              </div>
            </div>
          </div>
          <div className="flex-shrink-0">
            <img
              src={studentData.photoUrl}
              alt="Student Photo"
              className="h-24 w-24 rounded-full border-2 border-gray-400 object-cover"
            />
          </div>
        </div>

        {/* Subject Table */}
        <div className="mt-8 overflow-x-auto">
          <table className="w-full table-auto rounded-lg border border-gray-300 text-sm">
            <thead>
              <tr className="bg-blue-50 text-slate-800">
                <th className="rounded-tl-lg border border-gray-300 px-2 py-2 text-center font-bold">
                  SUBJECT CODE
                </th>
                <th className="border border-gray-300 px-4 py-2 text-center font-bold">
                  SUBJECT NAME
                </th>
                <th colSpan={2} className="border border-gray-300 px-2 py-2 text-center font-bold">
                  CREDITS
                </th>
                <th className="rounded-tr-lg border border-gray-300 px-2 py-2 text-center font-bold">
                  GRADE
                </th>
                <th className="border-l border-gray-300 px-2 py-2 text-center font-bold">
                  ACTIONS
                </th>
              </tr>
              <tr className="bg-blue-50 text-slate-800">
                <th className="hidden"></th>
                <th className="hidden"></th>
                <th className="border border-gray-300 px-2 py-2 text-center font-bold">
                  TOTAL CREDIT
                </th>
                <th className="border border-gray-300 px-2 py-2 text-center font-bold">
                  CREDIT EARNED
                </th>
                <th className="hidden"></th>
                <th className="hidden"></th>
              </tr>
            </thead>
            <tbody>
              {subjects.length > 0 ? (
                subjects.map((subject, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-2 py-2 text-center">
                      <input
                        type="text"
                        name="subjectCode"
                        value={subject.subjectCode}
                        onChange={(e) => handleSubjectChange(index, e)}
                        className="w-full rounded-md border border-gray-300 p-1 text-xs text-center"
                      />
                    </td>
                    <td className="px-4 py-2 text-left">
                      <input
                        type="text"
                        name="subjectName"
                        value={subject.subjectName}
                        onChange={(e) => handleSubjectChange(index, e)}
                        className="w-full rounded-md border border-gray-300 p-1 text-xs"
                      />
                    </td>
                    <td className="w-1/12 px-2 py-2 text-center">
                      <input
                        type="number"
                        name="totalCredit"
                        value={subject.totalCredit}
                        onChange={(e) => handleSubjectChange(index, e)}
                        className="w-full rounded-md border border-gray-300 p-1 text-xs text-center"
                      />
                    </td>
                    <td className="w-1/12 px-2 py-2 text-center">
                      <input
                        type="number"
                        name="creditEarned"
                        value={subject.creditEarned}
                        onChange={(e) => handleSubjectChange(index, e)}
                        className="w-full rounded-md border border-gray-300 p-1 text-xs text-center"
                      />
                    </td>
                    <td className="w-1/12 px-2 py-2 text-center">
                      <input
                        type="text"
                        name="grade"
                        value={subject.grade}
                        onChange={(e) => handleSubjectChange(index, e)}
                        className="w-full rounded-md border border-gray-300 p-1 text-xs text-center"
                      />
                    </td>
                    <td className="w-1/12 px-2 py-2 text-center">
                      <button
                        onClick={() => removeSubject(index)}
                        className="rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-sm transition-colors hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400">
                    Click "Add Subject" to start
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2} className="rounded-bl-lg border border-gray-300 px-4 py-2 text-center font-bold">
                  TOTAL
                </td>
                <td className="border border-gray-300 px-2 py-2 text-center font-bold">
                  {totalCredits}
                </td>
                <td className="border border-gray-300 px-2 py-2 text-center font-bold">
                  {creditsEarned}
                </td>
                <td className="rounded-br-lg border border-gray-300"></td>
                <td className="rounded-br-lg border-l border-gray-300"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <button
            onClick={addSubject}
            className="w-full rounded-lg bg-blue-500 p-3 text-lg font-bold text-white shadow-md transition-colors hover:bg-blue-600 md:w-auto"
          >
            Add Subject
          </button>
          
          <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
            <div className="flex items-center gap-2">
                <span className="font-bold">SGPA:</span>
                <input
                  type="text"
                  name="sgpa"
                  value={sgpa}
                  onChange={(e) => setSgpa(e.target.value)}
                  placeholder="e.g., 8.5"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs md:w-20"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">CGPA:</span>
                <input
                  type="text"
                  name="cgpa"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="e.g., 8.2"
                  className="w-full rounded-md border border-gray-300 p-1 text-xs md:w-20"
                />
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
