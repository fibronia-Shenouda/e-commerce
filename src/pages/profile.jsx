import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Data } from "../App";

export default function Profile() {
  const {fname, sname, email, phoneNumber} = useContext(Data)

  return (
    <div className="container card mt-3">
      <div className="d-flex flex-column align-items-center p-3">
        <img
          width={100}
          height={100}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbsmMa5pDxMth6kn5gelIvtvgIU3QguTK4PVDqEbk8Bow4sx1vCiDLfefHaj5unuQ7aG0&usqp=CAU"
          alt=""
        />
        <h2>{fname} {sname}</h2>
        <Link to="/editProfile">
          <button className="btn btn-primary">
            <i className="bi bi-pencil-square me-2"></i>Edit Profile
          </button>
        </Link>
      </div>
      <hr />
      <div className="d-flex justify-content-between p-5">
        <div>
          <h3>Email</h3>
          <p>{email}</p>
        </div>
        <div>
          <h3>Phone Number</h3>
          <p>{phoneNumber}</p>
        </div>
      </div>
    </div>
  );
}
