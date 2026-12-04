import Header from "../Header";
import Login from "../Login";
import "../styles/Login.css";

export default function LoginPage() {
  return (
    <main className="cc-auth-page">
      <section className="cc-auth-card">
        <Header
          heading="Welcome back"
          paragraph="New to Capital Connect?"
          linkName="Create an account"
          linkUrl="/signup"
        />
        <Login />
        <p className="cc-auth-footnote">Capital Connect Aviation · Flight training portal</p>
      </section>
    </main>
  );
}
