import React from "react";

const StudentAssesment = () => {
  return (
    <div className="bg-white col-span-1 md:col-span-2  shadow-lg  overflow-hidden">
      <div className="p-4 py-5 ">
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Practice Flight Performance
          </h1>
        </div>

        <p className="text-gray-600 mb-4">
          Here you can view your practice flight performance assessments:
        </p>
        <table className="table-auto w-full mb-4">
          <thead>
            <tr>
              <th className="px-4 py-2 text-gray-600 font-medium text-sm">
                Flight Booking
              </th>
              <th className="px-4 py-2 text-gray-600 font-medium text-sm">
                Assessment Notes
              </th>
              <th className="px-4 py-2 text-gray-600 font-medium text-sm">
                Instructor Name
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                Booking 1
              </td>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                Good job! Keep practicing!
              </td>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                John Smith
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                Booking 2
              </td>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                Needs improvement in landing techniques.
              </td>
              <td className="border px-4 py-2 text-gray-600 font-medium text-sm">
                Jane Doe
              </td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-600 mb-4">
          For more detailed feedback, please schedule a review session with your
          instructor.
        </p>
        <button className="border-2 border-blue-900 text-blue-500 hover:border-white hover:bg-blue-500 hover:text-white rounded py-2 px-4 mt-72">
          Schedule Review Session
        </button>
      </div>
    </div>
  );
};

export default StudentAssesment;
