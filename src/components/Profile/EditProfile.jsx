import "./EditProfile.css";

const EditProfile = () => {
  return (
    <>
      <div className="container flex justify-end  ">
        <div className="general_info xl:w-2/3 w-full mr-2">
          <div className="bg-white shadow-sm mb-4 border border-gray-200 rounded-lg">
            <h1>General information</h1>

            <form action="">
              <div className="centre">
                <div className="mb-3 mx-auto md:w-1/2">
                  <label htmlFor="first_name">First Name</label>
                  <input
                    type="text"
                    name="first name"
                    id="first"
                    placeholder="Enter your first name"
                  />
                </div>

                <div className="last-name mb-3 mx-auto md:w-1/2">
                  <label htmlFor="last-name mb-3 mx-auto md:w-1/2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last name"
                    id="last name"
                    placeholder="Also your last name"
                  />
                </div>
              </div>

              <div className="centre">
                <div className="birthday mb-3 mx-auto md:w-1/2">
                  <label htmlFor="birthday">Birthday</label>
                  <input type="date" name="birthday" id="birthday" />
                </div>

                <div className="gender mb-3 mx-auto md:w-1/2">
                  <label htmlFor="gender">Gender</label>
                  <select name="gender" id="gender" placeholder="Gender">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="centre">
                <div className="email mb-3 mx-auto md:w-1/2">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="name@email.com"
                  />
                </div>

                <div className="phone mb-3 mx-auto md:w-1/2">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="phone"
                    name="phone"
                    id="phone"
                    placeholder="07XX XXX XXX"
                  />
                </div>
              </div>
              <div className = "group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 mt-10">
                <button type="submit">Save all</button>
              </div>
            </form>
          </div>
        </div>

        <div className="profile-section">
          <img className="card-image mt-4"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU" alt="profile" />

          <h1 className=" text-center text-2xl mb-3">John Doe</h1>
          <p className=" max-w-md" contentEditable={true}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque tempore reiciendis quae. Impedit veritatis aliquam vitae vel rerum praesentium earum amet provident, saepe voluptas explicabo, itaque consequatur quam voluptate reiciendis.</p>
          <div className="change p-5">
            <label htmlFor="text">Choose image</label>
            <input type="file"/>
          </div>
          <div className = "group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 mt-10">
            <button>UPDATE</button>
          </div>
        </div>

      </div>
    </>
  );
};

export default EditProfile;
