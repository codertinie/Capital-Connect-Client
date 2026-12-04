const fixedInputClass = "cc-auth-input";

export default function Input({
  handleChange,
  value,
  labelText,
  labelFor,
  id,
  name,
  type,
  isRequired = false,
  placeholder,
  customClass = "",
}) {
  return (
    <div className="cc-auth-field">
      <label htmlFor={id || labelFor}>{labelText}</label>
      <input
        onChange={handleChange}
        value={value}
        id={id}
        name={name}
        type={type}
        required={isRequired}
        autoComplete={name === "confirm-password" ? "new-password" : name}
        className={fixedInputClass + (customClass ? ` ${customClass}` : "")}
        placeholder={placeholder}
      />
    </div>
  );
}
