import React from "react";
import { decrement, increment, reset } from "./compo/CounterSlice";
import { useDispatch, useSelector } from "react-redux";
import AddUser from "./compo/AddUser";

const Redux = () => {
  const countValue = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  // const status = useSelector((state) => state.users.status);
  // const users = useSelector((state) => state.users.users);

  // useEffect(() => {
  //   if (status === "idel") {
  //     dispatch(fetchUser());
  //   }
  //   console.log(users);
  // }, [status, dispatch]);

  // if (status == "failed") {
  //   <p>somehting went to wrong</p>;
  // }
  // if (status == "loading") {
  //   <p>loading</p>;
  // }

  return (
    <>
      <div className="row">
        <div className="col-12">
          <h1>React Redux</h1>

          <h2>{countValue}</h2>

          <button
            className="btn me-3 btn-success"
            onClick={() => dispatch(increment())}
          >
            Increment
          </button>
          <button
            className="btn me-3 btn-danger"
            onClick={() => dispatch(decrement())}
          >
            Decrement
          </button>
          <button
            className="btn me-3 btn-info"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <AddUser />
        </div>
        {/* <div className="col-12">
          {users &&
            users.length > 0 &&
            users.map((user, index) => (
              <div className="card" key={index}>
                <div className="card-body">
                  <h1>{user.first_name}</h1>
                  <p>{user.email}</p>
                </div>
              </div>
            ))}
        </div> */}
      </div>
    </>
  );
};

export default Redux;
