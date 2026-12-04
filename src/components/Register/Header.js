import { Link } from "react-router-dom";

export default function Header({ heading, paragraph, linkName, linkUrl = "#" }) {
  return (
    <div className="cc-auth-header">
      <Link to="/" className="cc-auth-logo" aria-label="Capital Connect home">
        <img
          src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
          alt="Capital Connect Aviation"
        />
      </Link>
      <p className="cc-auth-eyebrow">FLIGHT TRAINING MANAGEMENT</p>
      <h1>{heading}</h1>
      <p className="cc-auth-switch">{paragraph} <Link to={linkUrl}>{linkName}</Link></p>
    </div>
  );
}
