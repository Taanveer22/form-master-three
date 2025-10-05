import useInputStateArray from "../hooks/useInputStateArray";

const CustomHookForm = () => {
  const [inputName, handleNameChange] = useInputStateArray("rojoni");
  const [inputEmail, handleEmailChange] = useInputStateArray();
  const [inputPassword, handlePasswordChange] = useInputStateArray();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputName);
    console.log(inputEmail);
    console.log(inputPassword);
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">Custom Hook Form</h1>
        <input
          value={inputName}
          onChange={handleNameChange}
          type="text"
          name="fullName"
          placeholder="your fullName"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          value={inputEmail}
          onChange={handleEmailChange}
          type="email"
          name="email"
          placeholder="your email"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          value={inputPassword}
          onChange={handlePasswordChange}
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

export default CustomHookForm;
