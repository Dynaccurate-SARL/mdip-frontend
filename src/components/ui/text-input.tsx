import { forwardRef, useId } from "react";

interface TextInputProps extends React.HTMLProps<HTMLTextAreaElement> {
  label?: string;
  helper?: string;
  height?: number;
  inputBG?: string;
}

const TextInput = forwardRef<HTMLTextAreaElement, TextInputProps>(
  ({ label, helper, height = 110, inputBG ='bg-indigo-50', ...props }, ref) => {
    const id = useId();

    const focus = helper ? "ring-red-600 border-red-600" : "";
    return (
      <div className="grid w-full">
        <label
          htmlFor={id}
          className="block text-sm md:text-base lg:text-lg leading-4 font-medium text-gray-900 pb-2"
        >
          {label}
        </label>
        <textarea
          {...props}
          id={id}
          ref={ref}
          style={{ height: height }}
          className={`enabled:border disabled:border-b border-gray-300 disabled:border-gray-400 rounded  text-gray-900 focus:ring-indigo-700 focus:border-indigo-700 w-full px-2.5 ${props.className} ${focus} ${inputBG} resize-x-none`}
        />
        <p id={id} className="block mb-2 text-sm font-medium text-red-500">
          {helper}
        </p>
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
export default TextInput;
