import { useField } from "formik";
import { Input, Textarea } from "@/components/Input";

interface FormFieldProps {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}

/** A labelled Formik control that announces its own error. */
export const FormField = ({ name, label, multiline, type = "text", autoComplete }: FormFieldProps) => {
  const [field, meta] = useField<string>(name);
  const invalid = Boolean(meta.touched && meta.error);
  const errorId = `${name}-error`;
  const control = {
    ...field,
    id: name,
    "aria-invalid": invalid,
    "aria-describedby": invalid ? errorId : undefined,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">{label}</label>
      {multiline ? <Textarea {...control} rows={5} /> : <Input {...control} type={type} autoComplete={autoComplete} />}
      {invalid && <p id={errorId} className="mt-1 text-sm text-danger">{meta.error}</p>}
    </div>
  );
};
