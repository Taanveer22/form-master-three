import { useState } from "react";

const useInputStateArray = (defaultValue = null) => {
  const [value, setValue] = useState(defaultValue);
  const handleInputFieldChange = (e) => {
    setValue(e.target.value);
  };
  return [value, handleInputFieldChange];
};

export default useInputStateArray;
