'use client';

import React, { useState } from 'react';

// Dynamically import jspdf and html2canvas when needed.
// This is a workaround for a single-file Next.js component to use these libraries.
const getPDFLibs = () => {
  return Promise.all([
    // import('jspdf'),
    // import('html2canvas')
  ]);
};

// Define a type for the student data to ensure type safety.
type StudentData = {
  examination: string;
  branch: string;
  rollNo: string;
  name: string;
  fatherName: string;
  institute: string;
  semester: string;
  status: string;
  imageUrl: string;
};

const StudentInfoGenerator: React.FC = () => {
  // Use state to manage all form inputs.
  const [studentInfo, setStudentInfo] = useState<StudentData>({
    examination: 'EXAMINATION JUNE-2025',
    branch: 'Bachelor of Technology ( Computer Science & Engineering )',
    rollNo: '0100CS23D00',
    name: 'Mr Zee',
    fatherName: 'S/D/W/O Mr Jack',
    institute: 'Bhopal Institute of Technology',
    semester: 'III',
    status: 'Regular',
    imageUrl: 'https://www.shutterstock.com/image-photo/portrait-young-happy-smiling-indian-600nw-2010062042.jpg',
  });
  
  const [isGenerating, setIsGenerating] = useState(false);

  // Handle changes to form inputs.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setStudentInfo(prevInfo => ({
      ...prevInfo,
      [id]: value,
    }));
  };

  // Function to generate the PDF.
  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      // Get the PDF libraries.
      const [jspdfModule, html2canvasModule] = await getPDFLibs();
      // FIX: Access the specific named export for jspdf and the default for html2canvas
      const jsPDF = jspdfModule.jsPDF;
      const html2canvas = html2canvasModule.default;

      const inputCard = document.getElementById('student-card');
      if (!inputCard) {
        throw new Error('Could not find the student card element.');
      }

      // Convert the HTML element to a canvas.
      const canvas = await html2canvas(inputCard, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('student_info.pdf');
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      // In a real app, you might show a user-friendly error message here.
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="w-full max-w-4xl rounded-xl bg-white p-8 shadow-2xl space-y-8">
        
        {/* Input Form Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center">Enter Student Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="examination" className="block text-sm font-medium text-gray-700 mb-1">Examination</label>
              <input type="text" id="examination" value={studentInfo.examination} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
              <input type="text" id="branch" value={studentInfo.branch} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="rollNo" className="block text-sm font-medium text-gray-700 mb-1">Roll No.</label>
              <input type="text" id="rollNo" value={studentInfo.rollNo} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" id="name" value={studentInfo.name} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700 mb-1">Father's Name</label>
              <input type="text" id="fatherName" value={studentInfo.fatherName} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="institute" className="block text-sm font-medium text-gray-700 mb-1">Institute</label>
              <input type="text" id="institute" value={studentInfo.institute} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
              <input type="text" id="semester" value={studentInfo.semester} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <input type="text" id="status" value={studentInfo.status} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-green-600 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input type="url" id="imageUrl" value={studentInfo.imageUrl} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Student Information Card (Preview) */}
        <div 
          id="student-card" 
          className="relative w-full rounded-md bg-white p-8 shadow-inner border border-gray-200 bg-cover h-[1100px]"
          style={{ backgroundImage: `url('https://www.rgpv.ac.in/StudentLife/RGPV-Marksheet-Front.jpg')` }}
        >
          {/* Header Section */}
          <header className="mb-6 space-y-1 text-center">   
            <h1 className="text-xl font-bold text-gray-900 md:text-2xl">{studentInfo.examination}</h1>
            <h2 className="text-sm font-medium text-gray-700 md:text-base">{studentInfo.branch}</h2>
          </header>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3 md:gap-8">

            {/* Student Details Section */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">ROLL NO. :</span>
                <span className="text-gray-600">{studentInfo.rollNo}</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">NAME :</span>
                <span className="text-gray-600">{studentInfo.name}</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">FATHER'S NAME :</span>
                <span className="text-gray-600">{studentInfo.fatherName}</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">INSTT. :</span>
                <span className="text-gray-600">{studentInfo.institute}</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">SEMESTER :</span>
                <span className="text-gray-600">{studentInfo.semester}</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="font-bold text-gray-800">STATUS :</span>
                <span className="font-bold text-green-600">{studentInfo.status}</span>
              </div>
            </div>

            {/* Student Image Section */}
            <div className="flex justify-center md:col-span-1 md:justify-end">
              <div className="h-28 w-28 overflow-hidden rounded-lg border-2 border-gray-200 p-1 shadow-inner">
                <img
                  id="student-pic"
                  src={studentInfo.imageUrl || 'https://placehold.co/80x80/E5E7EB/2B2B2B?text=No+Image'}
                  alt="Student Photograph"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Button to generate PDF */}
        <div className="flex justify-center">
          <button
            onClick={generatePDF}
            disabled={isGenerating}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate PDF'}
          </button>
        </div>

      </div>
    </main>
  );
};

export default StudentInfoGenerator;
