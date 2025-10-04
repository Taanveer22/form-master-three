import { useEffect, useRef } from "react";

const RefHookForm = () => {
  const nameRef = useRef(null);
  const eamilRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef);
    console.log(nameRef.current);
    console.log(nameRef.current.value);
    console.log(eamilRef.current.value);
    console.log(passwordRef.current.value);
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="text-xl font-bold text-red-500">Ref Hook Form</h1>
        <input
          ref={nameRef}
          defaultValue={"rojoniKlanto"}
          type="text"
          name="fullName"
          placeholder="your fullName"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          ref={eamilRef}
          defaultValue={"rojoniKlanto@gandu.com"}
          type="email"
          name="email"
          placeholder="your email"
          className="border-2 border-gray-400"
        />
        <br />
        <input
          ref={passwordRef}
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

export default RefHookForm;
