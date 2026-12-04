export default function FormAction({
  type = "Button",
  action = "submit",
  text,
  disabled = false,
  loading = false,
}) {
  if (type !== "Button") return null;
  return (
    <button
      type={action}
      disabled={disabled}
      className="cc-auth-submit"
    >
      {loading ? "Signing in…" : text}
    </button>
  );
}
