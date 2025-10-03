import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Data } from "../App";

export default function EditProfile() {
  const {
    fname,
    setFName,
    sname,
    setSName,
    email,
    setEmail,
    phoneNumber,
    setPhoneNumber,
  } = useContext(Data);

  const [newFName, setFNewName] = useState(fname);
  const [newSName, setSNewName] = useState(sname);
  const [newEmail, setNewEmail] = useState(email);
  const [newPhone, setNewPhone] = useState(phoneNumber);

  const handleChange = () => {
    setFName(newFName ? newFName : fname);
    setSName(newSName ? newSName : sname);
    setEmail(newEmail ? newEmail : email);
    setPhoneNumber(newPhone ? newPhone : phoneNumber);

    alert("Your data have been updated!");
  };

  return (
    <div className="container card mt-3 p-3">
      <h2 className="text-center">Edit Ptofile</h2>
      <hr />
      <div className="d-flex flex-column gap-2">
        <div>
          <label>First Name</label>
          <input
            type="text"
            className="form-control"
            placeholder={fname}
            onChange={(e) => setFNewName(e.target.value)}
          />
        </div>
        <div>
          <label>Second Name</label>
          <input
            type="text"
            className="form-control"
            placeholder={sname}
            onChange={(e) => setSNewName(e.target.value)}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder={email}
            onChange={(e) => setNewEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Phone Number</label>
          <input
            type="number"
            className="form-control"
            placeholder={phoneNumber}
            onChange={(e) => setNewPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="d-flex justify-content-between mt-3">
        <Link to="/profile">
          <button className="btn btn-outline-danger">
            <i className="bi bi-arrow-left me-2"></i> Cancel
          </button>
        </Link>

        <button className="btn btn-success" onClick={handleChange}>
          <i className="bi bi-check-circle me-2"></i>Save Changes
        </button>
      </div>
    </div>
  );
}
