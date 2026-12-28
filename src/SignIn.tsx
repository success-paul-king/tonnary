import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function SignIn() {
  const navigate = useNavigate();
  const [visible, show] = useState(false);
  return (
    <div className="access">
      <section className="intro">
        <form
          autoComplete="off"
          onSubmit={(event) => {
            event.preventDefault();
            event.currentTarget.reset();
            navigate("/", { replace: true });
          }}
        >
          <small>TONNARY workspace</small>
          <h1 className="text-4xl">Sign In</h1>
          <label htmlFor="work-email">Work email</label>
          <input
            id="work-email"
            type="email"
            placeholder="name@example.com"
            required
            pattern=".+@.+[.].+"
          />
          <label htmlFor="access-password">Password</label>
          <div className="relative">
            <input
              id="access-password"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter a sample password"
              required
              pattern=".*\S.*"
              style={{ paddingRight: 52 }}
            />
            <button
              type="button"
              className="absolute top-1.5 right-0 h-11 w-12 grid place-items-center"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => show(!visible)}
            >
              {visible ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
          <button type="submit" className="btn w-full mt-2">
            Sign In <ArrowRight />
          </button>
          <Link className="more mt-5" to="/signup">
            New to TONNARY? Sign up
          </Link>
        </form>
      </section>
    </div>
  );
}
