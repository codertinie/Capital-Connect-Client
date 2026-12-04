import Header from "../Header";
import Signup from "../Signup";
import "../styles/Login.css";

export default function SignupPage() {
  return (
    <main className="cc-auth-page">
      <section className="cc-auth-card">
        <Header
          heading="Create your account"
          paragraph="Already registered?"
          linkName="Sign in"
          linkUrl="/"
        />
        <Signup />
        <p className="cc-auth-footnote">Capital Connect Aviation · Flight training portal</p>
      </section>
    </main>
  );
}
