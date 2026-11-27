import React, { useReducer } from "react";

const initialState = {
  data: [
    {
      id: 1,
      name: "Nousu Yadagiri",
      email: "nousuyadagiri20@gmail.com",
    },
    {
      id: 2,
      name: "Anvesh Reddy",
      email: "anveshreddy50@gmail.com",
    },
    {
      id: 3,
      name: "Akhil Reddy",
      email: "akhilreddy45@gmail.com",
    },
  ],
};

const reducer = (state, action) => {
  if (action.type === "DELETE_PERSON") {
    const newUsers = state.data.filter((eachPerson) => {
      return eachPerson.id !== action.payload;
    });
    console.log(newUsers);
    return {
      ...state,
      data: newUsers,
      length: state.data - 1,
    };
  }
  if (action.type === "EDIT_PERSON") {
    const editPerson = state.data.find((person) => person);
    editPerson.name = "rajesh";
    editPerson.email = "rajeshreddy12@gmail.com";
    console.log(editPerson);

    return {
      ...state,
      data: [editPerson],
    };
  }

  return state;
};

const Example1 = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const userDelete = (id) => {
    dispatch({
      type: "DELETE_PERSON",
      payload: id,
    });
  };
  const userEdit = (id) => {
    dispatch({
      type: "EDIT_PERSON",
      payload: id,
    });
  };

  return (
    <>
      <h1>Users Lenght: {state.data.length}</h1>
      {state.data.map((eachUser) => {
        const { name, id, email } = eachUser;
        return (
          <div key={id}>
            <h4>{name}</h4>
            <p>{email}</p>
            <button type="button" onClick={() => userEdit()}>
              Edit
            </button>
            <button type="button" onClick={() => userDelete(id)}>
              Delete
            </button>
          </div>
        );
      })}
    </>
  );
};

export default Example1;
