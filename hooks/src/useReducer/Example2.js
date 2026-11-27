import React, { useReducer } from "react";

const reducer = (state, action) => {
  if (action.type === "delete_person") {
    const newPersons = state.data.filter((eachPerson) => {
      return eachPerson.id !== action.payload;
    });
    console.log(newPersons);
    return {
      ...state,
      data: newPersons,
      length: state.length - 1,
    };
  }
};

const Example2 = () => {
  const initialState = {
    data: [
      { id: Math.random(), name: "Yadagiri", age: 27 },
      { id: Math.random(), name: "Anvesh", age: 28 },
      { id: Math.random(), name: "Akhil", age: 29 },
    ],
    length: 3,
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const handleDelete = (id) => {
    dispatch({
      type: "delete_person",
      payload: id,
    });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Current user length: {state.length}</h1>
      {state.data.map((echaData) => {
        const { id, name, age } = echaData;
        return (
          <div
            key={id}
            style={{
              background: "lightblue",
              padding: "20px",
              width: "300px",
              margin: "0 auto 20px",
              borderRadius: "8px",
            }}
          >
            <h1>{name}</h1>
            <p>{age}</p>
            <button onClick={() => handleDelete(id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default Example2;
