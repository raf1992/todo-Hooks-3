import { useEffect, useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>3. useRef</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Ketik sesuatu..."
      />
    </div>
  );
}

export default InputFocus;