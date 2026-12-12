import { Link } from "react-router";
import { useState } from "react";
import AccountNav from "../components/AccountNav";
import { demoPassword, passwordRules } from "../hooks/useDemoAccount";
export default function ChangePassword() {
  const [next, setNext] = useState(""),
    [visible, setVisible] = useState({}),
    [message, setMessage] = useState("");
  const rules = passwordRules(next);
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      d = new FormData(form);
    if (!rules.every(Boolean))
      return setMessage("Complete all four password requirements.");
    if (next !== d.get("confirm"))
      return setMessage("The passwords do not match.");
    if (next === d.get("current"))
      return setMessage("Choose a different password.");
    if (d.get("current") !== demoPassword)
      return setMessage("Enter the current password.");
    form.reset();
    setMessage("Validation passed.");
  }
  return (
    <main className="account-layout mx-auto grid max-w-[1440px] items-start gap-5 p-5 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <AccountNav />
      <div>
        <p className="text-sm uppercase text-[#755A26]">Account security</p>
        <h1 className="my-3 font-heading text-3xl font-bold">
          Change Password
        </h1>
        <p className="mb-4 text-sm">
          Demo only. Use sample passwords. This form checks the fields without
          saving changes.
        </p>
        <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
          <form
            onSubmit={submit}
            onReset={() => {
              setNext("");
              setMessage("");
              setVisible({});
            }}
            className="space-y-4 rounded-xl border bg-white p-5"
          >
            <h2 className="font-bold">Password Settings</h2>
            {[
              ["current", "Current password"],
              ["next", "New password"],
              ["confirm", "Confirm new password"],
            ].map(([id, label]) => (
              <div key={id}>
                <label htmlFor={id}>{label}</label>
                <div className="flex gap-2">
                  <input
                    id={id}
                    name={id}
                    required
                    type={visible[id] ? "text" : "password"}
                    autoComplete={
                      id === "current" ? "current-password" : "new-password"
                    }
                    onChange={
                      id === "next" ? (e) => setNext(e.target.value) : undefined
                    }
                    className="min-w-0 flex-1 rounded border p-2"
                  />
                  <button
                    aria-label={(visible[id] ? "Hide " : "Show ") + label}
                    type="button"
                    onClick={() =>
                      setVisible({ ...visible, [id]: !visible[id] })
                    }
                  >
                    {visible[id] ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            ))}
            <button className="rounded bg-gold/90 px-4 py-2 transition-colors duration-150 hover:bg-gold">
              Check Password
            </button>{" "}
            <button
              type="reset"
              className="rounded bg-primary text-canvas px-4 py-2 transition-colors duration-150 hover:bg-primary/90"
            >
              Reset form
            </button>
            <p role="status">{message}</p>
          </form>
          <div className="space-y-4">
            <section className="self-start rounded-xl border bg-white p-5">
              <h2 className="font-bold">Password Requirements</h2>
              {[
                "At least 8 characters",
                "Uppercase letter",
                "Number",
                "Special character",
              ].map((s, i) => (
                <p key={s}>
                  {rules[i] ? "✓" : "○"} {s}
                </p>
              ))}
            </section>
            <section className="rounded-xl bg-primary p-5 text-white">
              <h2 className="font-heading font-bold">Need help?</h2>
              <p className="my-2 text-sm">
                Contact the concierge for help with your account.
              </p>
              <Link className="text-gold underline" to="/contact">
                Contact concierge →
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
