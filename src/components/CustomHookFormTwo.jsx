import useInputStateObject from "../hooks/useInputStateObject";

const CustomHookFormTwo = () => {
  const nameState = useInputStateObject("sojoni");
  const emailState = useInputStateObject("sojoni@go.com");
  const passwordState = useInputStateObject("123456");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form data", nameState.value);
    console.log("form data", emailState.value);
    console.log("form data", passwordState);
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">Custom Hook Form 2</h1>
        <input
          {...nameState}
          type="text"
          name="fullName"
          placeholder="your fullName"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          {...emailState}
          type="email"
          name="email"
          placeholder="your email"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          {...passwordState}
          type="password"
          name="password"
          placeholder="your password"
          className="border-2 border-gray-400"
        />
        <br />
        <input type="submit" value="Submit" className="bg-green-500 p-2" />
      </form>
    </div>
  );
};

export default CustomHookFormTwo;
