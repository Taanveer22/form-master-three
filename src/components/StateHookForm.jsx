import { useState } from "react";

const StateHookForm = () => {
  const [name, setName] = useState("rojoni");
  const [email, setEmail] = useState("rojoni@sojoni.com");
  const [password, setPassword] = useState();
  const [error, setError] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted done");
    if (password.length < 6) {
      setError("password must be longer than 6 characters");
    } else {
      setError("good password");
      console.log(name);
      console.log(email);
      console.log(password);
    }
  };
  const handleNameChange = (e) => {
    // console.log(e);
    // console.log(e.target);
    // console.log(e.target.value);
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    // console.log(e.target.value);
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    // console.log(e.target.value);
    setPassword(e.target.value);
  };

  return (
    <div className="w-11/12 mx-auto my-10">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">State Hook Form</h1>
        <input
          onChange={handleNameChange}
          type="text"
          placeholder="your name"
          value={name}
          className="border-2 border-gray-400"
        />
        <br />
        <input
          onChange={handleEmailChange}
          type="email"
          placeholder="your email"
          value={email}
          className="border-2 border-gray-400"
        />
        <br />
        <input
          onChange={handlePasswordChange}
          type="password"
          placeholder="your password"
          className="border-2 border-gray-400"
          required
        />
        <br />
        <input type="submit" value="Submit" className="bg-green-500 p-2" />
        {error && <p>{error}</p>}
      </form>
    </div>
  );
};

export default StateHookForm;
