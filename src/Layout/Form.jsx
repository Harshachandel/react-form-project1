import { useState } from "react"

function Form() {

  const [user, setUser] = useState({

    hobbies: [],

  })
  const [Show, setShow] = useState(false)

  const Input = (e) => {
    const { name, value, type, checked } = e.target;


    if (type === "checkbox") {
      if (checked) {
        //  Add selected hobby
        setUser({
          ...user,
          [name]: [...user.hobbies, value]
        });
      } else {
        // Remove unselected hobby
        setUser({
          ...user,
          [name]: user.hobbies.filter((hobby) => hobby !== value)
        });
      }
    } else {
      // 💡 Normal input (text/email/date etc.)
      setUser({
        ...user,
        [name]: value
      });
    }

    console.log("This is user", user)
  }

  const ShowData = (e) => {
    alert("You Register Successfully ✅")
    e.preventDefault()
    setShow(true)

  }

  return (
    <>
      <div className="container">
        <h1>Registration Form</h1>
        <form className="form" onSubmit={ShowData}>


          {/* Conditional rendering  */}
          {
            user.length == 0 && <h1>Loading.............</h1>
          }

          {/* Full Name */}
          <label>Full Name</label>
          <input type="text" onChange={(e) => Input(e)} name="fullname" placeholder="Enter your full name" />
          <p>{user?.fullname}</p>
          {/* Email */}
          <label>Email</label>
          <input type="email" onChange={(e) => Input(e)} name="email" placeholder="Enter your email" />
          <p>{user?.email}</p>

          {/* Phone */}
          <label>Phone Number</label>
          <input type="number" onChange={(e) => Input(e)} name="phone_num" placeholder="Enter your phone number" />
          <p>{user?.phone_num}</p>
          {/* Date of Birth */}
          <label>Date of Birth</label>
          <input name="date" onChange={(e) => Input(e)} type="date" />
          <p>{user?.date}</p>
          {/* Course Selection */}
          <label>Course Selection</label>
          <select name="course" onChange={(e) => Input(e)} >
            <option >Select a course</option>
            <option value="Full Stack">Full Stack</option>
            <option value={"Python Development"}>Python Development</option>
            <option value={"Ai & ML Development"}>Ai & ML Development</option>
            <option value={"Data Science"}>Data Science</option>
            <option value={"Cyber Security"}>Cyber Security</option>
          </select>

          {/* Class Mode */}
          <label>Gender Selection</label>
          <div className="radio-group">
            <label><input type="radio" name="gender" onChange={(e) => Input(e)} value="Female" /> Female</label>
            <label><input type="radio" name="gender" onChange={(e) => Input(e)} value={"Male"} /> Male</label>
            <label><input type="radio" name="gender" onChange={(e) => Input(e)} value={"Other"} /> Other</label>
          </div>

          {/* Batch Timing */}
          <label>Batch Timing</label>
          <div className="radio-group">
            <label><input type="radio" onChange={(e) => Input(e)} name="batch" value={"Morning (8 AM - 10 AM)"} /> Morning (8 AM - 10 AM)</label>
            <label><input type="radio" onChange={(e) => Input(e)} name="batch" value={"Afternoon (2 PM - 4 PM)"} /> Afternoon (2 PM - 4 PM)</label>
            <label><input type="radio" onChange={(e) => Input(e)} name="batch" value={"Evening (6 PM - 8 PM)"} /> Evening (6 PM - 8 PM)</label>
          </div>

          {/* Class Mode */}
          <label>Class Mode</label>
          <div className="radio-group">
            <label><input type="radio" name="mode" onChange={(e) => Input(e)} value={"Online Classes"} /> Online</label>
            <label><input type="radio" name="mode" onChange={(e) => Input(e)} value={"Offline Classes"} /> Offline</label>
          </div>

          {/* Hobbies */}
          {/* <label>Hobbies & Interests</label>
        <div className="checkbox-group" >
          <label><input type="checkbox" name="hobbies" onChange={(e)=> Input(e)} value="Coding"checked={user.hobbies.includes("Coding")}
/> Coding / Programming Challenges</label>
          <label><input type="checkbox" name="hobbies" onChange={(e)=> Input(e)} value="Gaming" checked={user.hobbies.includes("Gaming")}/> Gaming / eSports</label>
          <label><input type="checkbox" name="hobbies" onChange={(e)=> Input(e)}  value="Blogging" checked={user.hobbies.includes("Blogging")}/> Blogging / Technical Writing</label>
          <label><input type="checkbox" name="hobbies" onChange={(e)=> Input(e)} value="Fitness" checked={user.hobbies.includes("Fitness")}/> Fitness / Gym / Yoga</label>
          <label><input type="checkbox" name="hobbies" onChange={(e)=> Input(e)} value="Photography" checked={user.hobbies.includes("Photography")}/> Photography / Videography</label>
        </div> */}

          <label>Hobbies & Interests</label>
          <div className="d-flex flex-wrap gap-3 mb-3">
            {["Coding", "Gaming", "Photography", "Fitness", "Writing"].map(
              (hobby) => (
                <label key={hobby}>
                  <input
                    type="checkbox"
                    name="hobbies"
                    value={hobby}
                    checked={user.hobbies?.includes(hobby) || false}
                    onChange={Input}
                  />{" "}
                  {hobby}
                </label>
              )
            )}
          </div>

          {/* Address */}
          <label>Address</label>
          <textarea name="address" onChange={(e) => Input(e)} placeholder="Enter your address" rows="3"></textarea>
          <p>{user?.address}</p>

          {/* Submit */}
          <button type="submit">Register</button>
        </form>
      </div>

      {
        Show ? <div className="container">

          <div className=" text-center w-100 pe-2" >
            <img src="https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png" width={150} alt="" />
          </div>

          <div className="row ">

            <div className="col-md-6">
              <div className="p-3 border rounded shadow-sm bg-dark text-light">
                <div className="p-1 text-center">
                  <label>Batch Time </label>
                </div>
                <div className="p-1">
                  <label>Full Name : <span className="ps-2">{user.fullname || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Email : <span className="ps-2">{user?.email || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Phone Number : <span className="ps-2">{user?.phone_num || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Date of Birth : <span className="ps-2">{user?.date || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Address : <span className="ps-2">{user?.address || "Null"}</span></label>
                </div>
              </div>
            </div>

            <div className=" col-md-6">
              <div className="p-3 border rounded shadow-sm bg-dark text-light">
                <div className="p-1 text-center">
                  <label>Batch Time </label>
                </div>
                <div className="p-1">
                  <label>Course : <span className="ps-2">{user?.course || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Gender : <span className="ps-2">{user?.gender || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Batch Time : <span className="ps-2">{user?.batch || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Batch Mode : <span className="ps-2">{user?.mode || "Null"}</span></label>
                </div>
                <div className="p-1">
                  <label>Hobbies : <span className="ps-2">{user?.hobbies.join(" | ") || "Null"}</span></label>
                </div>

              </div>
            </div>


          </div>




        </div> : ""
      }

    </>
  )
}

export default Form
