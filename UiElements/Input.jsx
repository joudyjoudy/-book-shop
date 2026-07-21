import classes from "./Input.module.css";

export default function Input({
  id,
  label,
  placeholder,
  errorText,
  value = "",
  valid = false,
  touched = false,
  onChange,
  onBlur,
  name,
  type,
  minLength,
}) {
  return (
    <div className={classes["form-input"]}>
      <label htmlFor={id}>{label}</label>

      {type === "textarea" ? (
        <textarea
          id={id}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          name={name || id}
          value={value}
          minLength={minLength}
        ></textarea>
      ) : (
        <input
  type={type}
  id={id}
  name={name || id}
  placeholder={placeholder}
  onChange={onChange}
  onBlur={onBlur}
  value={value || ""}
  minLength={minLength}
/>
      )}

      <p className={classes["error"]}>
        {!valid && touched ? errorText : ""}
      </p>
    </div>
  );
}