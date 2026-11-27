import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, fetchUser } from "./userSlice";

const AddUser = () => {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName || !email) {
      alert("Please fill in both fields.");
      return;
    }

    const newUser = {
      first_name: firstName, // Ensure the key matches what the API expects
      email: email,
    };

    // Dispatch the async action
    dispatch(addUser(newUser));

    // Reset the form fields after submission
    setFirstName("");
    setEmail("");
  };

  const status = useSelector((state) => state.users.status);
  const users = useSelector((state) => state.users.users);

  useEffect(() => {
    if (status === "idel") {
      dispatch(fetchUser());
    }
    console.log(users);
  }, [status, dispatch]);

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="d-flex flex-column justify-content-center align-items-center mt-4 border bg-light py-4"
      >
        <div>
          <label className="form-label">First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="form-control mb-3"
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="form-control"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary mt-3 btn-sm rounded-pill"
        >
          Submit
        </button>
      </form>

      {/* Render status messages */}
      {status === "loading" && <p className="mt-5">Loading...</p>}
      {status === "failed" && (
        <p className="mt-5 text-danger fs-20">Something went wrong</p>
      )}

      <div className="row mt-5">
        {users &&
          users.length > 0 &&
          users.map((user, index) => (
            <div className="col-lg-4 col-sm-4" key={index}>
              <div className="card border">
                <div className="card-body">
                  <h6 className="fw-bold">{user.first_name}</h6>
                  <p>{user.email}</p>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default AddUser;
