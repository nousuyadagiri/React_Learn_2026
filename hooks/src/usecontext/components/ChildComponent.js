import SubChildComponent from "./SubChildComponent";

const ChildComponent = () => {
  return (
    <div>
      <h1>User ChildComponent</h1>
      <SubChildComponent />
    </div>
  );
};

export default ChildComponent;
