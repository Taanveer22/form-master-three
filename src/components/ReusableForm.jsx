const ReusableForm = ({
  formTitle,
  submitBtnText = "Submit",
  handleSubmit,
  children,
}) => {
  const handleLocalSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.personName.value,
      email: e.target.personEmail.value,
      password: e.target.personPassword.value,
    };
    handleSubmit(data);
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleLocalSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">{formTitle}</h1>
        {children}
        <input
          type="text"
          name="personName"
          placeholder="your fullName"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          type="email"
          name="personEmail"
          placeholder="your email"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          type="password"
          name="personPassword"
          placeholder="your password"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          type="submit"
          value={submitBtnText}
          className="bg-green-500 p-2"
        />
      </form>
    </div>
  );
};

export default ReusableForm;
