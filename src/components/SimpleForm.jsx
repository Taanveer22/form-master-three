const SimpleForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e);
    console.log(e.target);
    console.log(e.target.fullName);
    console.log(e.target.fullName.value);
    console.log(e.target.email.value);
    console.log(e.target.password.value);
    console.log("form submitted done");
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">Simple Form</h1>
        <input
          type="text"
          name="fullName"
          placeholder="your fullName"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="your email"
          className="border-2 border-gray-400"
        />
        <br />
        <input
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

export default SimpleForm;
