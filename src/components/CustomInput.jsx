import {
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focusInput() {
      inputRef.current.focus();
    },
  }));

  return (
    <input
      ref={inputRef}
      placeholder="Ketik sesuatu..."
    />
  );
});

export default CustomInput;