import React from "react";

const Dynamic = () => {
  return (
    <>
      <div>
        <div className="bg-blue-500 mt-0">
          {/* <h1 className="text-white text-sm md:text-4xl font-bold py-8 px-4 md:px-8">

      </h1> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 mx-0 content-baseline bg-blue-500 shadow-lg">
            <div className=" ">
              <img
                className="h-80  w-full  "
                src="https://www.careeraddict.com/uploads/article/57988/find-internship.jpg"
                alt="employers"
              />
            </div>
            <div className=" justify-center">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Hire the best attachees/interns for any scope of work
              </h2>
              <h3 className="text-sm md:text-3xl font-medium text-white mb-4">
              Find top-rated intern candidates. Post an intern job for free and connect
              with talented students today.
              </h3>
              <p className="text-lg md:text-xl text-gray-700 leading-7">
                <ul className="text-xs md:text-sm font-medium text-white mb-4">
                  <li>
                    Short-term internships: Find go-to talent who can handle
                    your immediate needs
                  </li>
                  <li>
                    Recurring internships: Build trusted relationships with
                    skilled professionals
                  </li>
                  <li>
                    Long-term internships: Expand your organization's
                    capabilities by hiring talented interns
                  </li>
                </ul>
              </p>
              <div className=" py-0 px-2 ">
                <a href="register">
                  <button
                    className="rounded-full py-2 px-4 bg-transparent border-2 shadow border-white
                         hover:border-black text-white hover:text-black hover:bg-gray-700 transition duration-500 ease-in-out"
                  >
                    FIND INTERN
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dynamic;