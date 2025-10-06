import SimpleForm from "./components/SimpleForm";
import StateHookForm from "./components/StateHookForm";
import RefHookForm from "./components/RefHookForm";
import CustomHookForm from "./components/CustomHookForm";
import CustomHookFormTwo from "./components/CustomHookFormTwo";
import ReusableForm from "./components/ReusableForm";

function App() {
  const handleSignUpSubmit = (data) => {
    console.log("sign up : ", data);
  };

  const handleUpdateProfileSubmit = (data) => {
    console.log("update profile : ", data);
  };
  return (
    <>
      <h1 className="text-4xl font-bold text-green-500 text-center">
        Form Master
      </h1>
      <SimpleForm></SimpleForm>
      <StateHookForm></StateHookForm>
      <RefHookForm></RefHookForm>
      <CustomHookForm></CustomHookForm>
      <CustomHookFormTwo></CustomHookFormTwo>
      <ReusableForm
        formTitle="Resuable Form 01"
        handleSubmit={handleSignUpSubmit}
      >
        <div>
          <h2>Please sign up right now</h2>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
            alias ea accusantium consectetur consequatur iure, corporis
            perspiciatis cupiditate ratione facilis.
          </p>
        </div>
      </ReusableForm>
      <ReusableForm
        formTitle="Reusable Form 02"
        submitBtnText="Update"
        handleSubmit={handleUpdateProfileSubmit}
      >
        <div>
          <h2>Please Update Profile right now</h2>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
            alias ea accusantium consectetur consequatur iure, corporis
            perspiciatis cupiditate ratione facilis.
          </p>
        </div>
      </ReusableForm>
    </>
  );
}

export default App;
