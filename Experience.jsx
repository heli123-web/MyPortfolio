import React from 'react'

function Experience() {
    const education = [
    {
      title: "10th (SSC)",
      institute: "Sabarmati Kanya Vidhyala",
      year: "2019",
      result: "85%",
    },
    {
      title: "Diploma in Computer Engineering",
      institute: "Government Polytechnic For Girls",
      year: "2022",
      result: "8.5 CGPA",
    },
    {
      title: "BE Computer Engineering",
      institute: "Ahmedabad Institute Of Technology",
      year: "2026",
      result: "8.0 CGPA",
    },
  ];
  return (
    <div className="py-10 px-5">
      <h1 className="text-4xl font-bold text-center mb-10">
        🎓 My Education
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {education.map((item, index) => (
          <div key={index}
            className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-xl font-semibold mb-2 text-blue-900">
              {item.title}
            </h2>
            <p className="text-gray-700">{item.institute}</p>
            <p className="text-gray-500">Year: {item.year}</p>
            <p className="font-medium mt-2">Result: {item.result}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
