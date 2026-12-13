import { ShieldUser, EyeOff, Eye } from "lucide-react";
import { useState } from "react";
import AccountNav from "../components/AccountNav";
import { demoPassword, passwordRules } from "../hooks/useDemoAccount";

export default function ChangePassword() {
  // js
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Show or hide passwords
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Check the new password
  function checkPassword() {
    const password = newPassword;
    const [length, uppercase, number, special] = passwordRules(password);

    let score = 0;
    if (length) score += 25;
    if (uppercase) score += 25;
    if (number) score += 25;
    if (special) score += 25;

    let strengthText;
    if (password === "") {
      strengthText = "Not started";
    } else if (score < 50) {
      strengthText = "Weak";
    } else if (score < 100) {
      strengthText = "Medium";
    } else {
      strengthText = "Strong";
    }

    return { length, uppercase, number, special, score, strengthText };
  }

  const { length, uppercase, number, special, score, strengthText } = checkPassword();

  // both passwords are the same
  function checkMatch() {
    if (confirmPassword === "") {
      return { matchMessage: "Re-enter the new password to confirm it.", matchColor: "text-charcoal/80" };
    } else if (newPassword === confirmPassword) {
      return { matchMessage: "Passwords match.", matchColor: "text-green-800" };
    } else {
      return { matchMessage: "Passwords do not match.", matchColor: "text-red-800" };
    }
  }

  const { matchMessage, matchColor } = checkMatch();

  // Show a message on the page
  function showMessage(message, success) {
    setFormMessage(message);
    setSuccess(success);
  }

  // when the user clicks Update Password
  function handleSubmit(event) {
    event.preventDefault();
    if (currentPassword.trim() === "") {
      showMessage("Please enter your current password.", false);
    } else if (currentPassword !== demoPassword) {
      showMessage("Enter the current demo password.", false);
    } else if (score !== 100) {
      showMessage("Meet all four password requirements.", false);
    } else if (newPassword === currentPassword) {
      showMessage("Choose a password different from your current one.", false);
    } else if (newPassword !== confirmPassword) {
      showMessage("The new passwords do not match.", false);
    } else {
      resetForm();
      showMessage(
        "All checks passed. The shared demo password remains unchanged.",
        true,
      );
    }
  }

  // Reset
  function resetForm() {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    setFormMessage("");
    setSuccess(false);
  }

  // Forgot message
  function forgotPassword() {
    showMessage("Please contact CityRide Support to reset your password.", false);
  }

  return (
    <AccountNav>
        <main className="mx-auto max-w-7xl px-3 min-[360px]:px-4 sm:px-6 py-6">

            <div className="mb-6 flex flex-wrap justify-between gap-3 text-sm text-slate">
                <p>Home › My Account › <span className="font-semibold text-gold-ink">Security &amp; Password</span></p>
                <p className="rounded-full bg-white px-4 py-2 text-xs text-charcoal">
                    <span className="text-green-500">●</span> ACCOUNT SECURITY
                </p>
            </div>

            <section className="mb-8 flex flex-wrap items-center justify-between gap-5">
                <div>
                    <p className="mb-2 inline-block rounded bg-gold/20 px-3 py-1 text-xs font-bold text-gold-ink">
                        CLIENT SECURITY
                    </p>
                    <h1 id="page-title" className="text-3xl font-bold sm:text-4xl">Change Password</h1>
                    <p className="mt-2 text-sm text-slate">
                        Use sample passwords only. This demo checks your entries without saving changes.
                    </p>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-white p-4 shadow">

                  <div className="rounded-2xl bg-primary p-4">
                    <ShieldUser className="w-7 h-7 text-white" />
                </div>
                    <div>
                        <p className="font-semibold">CityRide Member</p>
                        <p className="text-xs text-gold-ink">Shared demo account</p>
                        <p className="text-xs text-slate">Account Security Settings</p>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                {/* Change Password form */}
                <section id="password-card" className="rounded-lg bg-white p-3 min-[360px]:p-4 shadow sm:p-7 md:col-span-2">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-5">
                        <div>
                            <p className="text-xs font-bold text-gold-ink">PRIMARY ACCESS CONTROL</p>
                            <h3 className="mt-1 text-2xl font-semibold">Password Settings</h3>
                        </div>
                    </div>

                    <form id="passwordForm" onSubmit={handleSubmit} onReset={resetForm} onChange={() => setFormMessage("")} className="space-y-6">

                        {/* Current Password */}
                        <div>
                            <div className="mb-2 flex justify-between gap-2">
                                <label htmlFor="currentPassword" className="text-sm font-semibold">Current Password *</label>
                                <button type="button" id="forgotPassword" onClick={forgotPassword} className="text-xs text-gold-ink hover:underline">
                                    Forgot Password?
                                </button>
                            </div>

                            <div className="flex rounded border border-primary/20 bg-canvas focus-within:border-gold">
                                <input type={showCurrent ? "text" : "password"} id="currentPassword" name="currentPassword"
                                    autoComplete="current-password" value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} required
                                    placeholder="Enter your current password" className="w-full bg-transparent pl-2 sm:px-4 py-3 text-sm max-sm:placeholder:text-sm outline-none" />
                                <button type="button" data-toggle="currentPassword" onClick={() => setShowCurrent(!showCurrent)}
                                    aria-label={showCurrent ? "Hide current password" : "Show current password"} className="px-3 sm:px-4 text-slate">
                                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p className="mt-2 text-xs text-slate">Enter the password you use to sign in.</p>
                        </div>

                        {/* new Password */}
                        <div>
                            <label htmlFor="newPassword" className="mb-2 block text-sm font-semibold">New Password *</label>

                            <div className="flex rounded border border-primary/20 bg-canvas focus-within:border-gold">
                                <input type={showNew ? "text" : "password"} id="newPassword" name="newPassword"
                                    autoComplete="new-password" value={newPassword} onChange={event => setNewPassword(event.target.value)} required
                                placeholder="Create a new password" className="w-full bg-transparent pl-2 sm:px-4 py-3 text-sm max-sm:placeholder:text-sm outline-none" />
                                <button type="button" data-toggle="newPassword" onClick={() => setShowNew(!showNew)}
                                    aria-label={showNew ? "Hide new password" : "Show new password"} className="px-3 sm:px-4 text-slate">
                                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>

                            <div className="mt-4 flex justify-between text-xs font-semibold">
                                <span>PASSWORD STRENGTH</span>
                                <span id="strengthText" role="status">{strengthText}</span>
                            </div>

                            <div className="mt-2 grid grid-cols-4 gap-1">
                                <div className={score >= 25 ? "h-2 rounded bg-gold" : "h-2 rounded bg-primary/10"} data-strength-bar=""></div>
                                <div className={score >= 50 ? "h-2 rounded bg-gold" : "h-2 rounded bg-primary/10"} data-strength-bar=""></div>
                                <div className={score >= 75 ? "h-2 rounded bg-gold" : "h-2 rounded bg-primary/10"} data-strength-bar=""></div>
                                <div className={score >= 100 ? "h-2 rounded bg-gold" : "h-2 rounded bg-primary/10"} data-strength-bar=""></div>
                            </div>
                            <p className="mt-2 text-xs text-slate">Use a strong password that is difficult to guess.</p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold">Confirm New Password *</label>

                            <div className="flex rounded border border-primary/20 bg-canvas focus-within:border-gold">
                                <input type={showConfirm ? "text" : "password"} id="confirmPassword" name="confirmPassword"
                                    autoComplete="new-password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required
                                    placeholder="Enter your new password again" className="w-full bg-transparent pl-2 sm:px-4 py-3 text-sm max-sm:placeholder:text-sm outline-none" />
                                <button type="button" data-toggle="confirmPassword" onClick={() => setShowConfirm(!showConfirm)}
                                    aria-label={showConfirm ? "Hide confirm new password" : "Show confirm new password"} className="px-3 sm:px-4 text-slate">
                                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p id="matchMessage" role="status" className={"mt-2 text-xs " + matchColor}>{matchMessage}</p>
                        </div>

                        <div className="rounded bg-surface p-4">
                            <label className="flex items-start gap-3">
                                <input type="checkbox" disabled className="mt-1" />
                                <span>
                                    <strong className="text-sm">Enable Additional Account Security</strong>
                                    <span className="mt-1 block text-xs text-charcoal/80">
                                        Notifications are unavailable on the shared demo account.
                                    </span>
                                </span>
                            </label>
                        </div>

                        <p id="formMessage" role="status" className={success ? "text-sm text-green-800" : "text-sm text-red-800"}>{formMessage}</p>


                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3">
                            <button type="submit" className="rounded bg-gold px-6 py-3 text-sm font-semibold text-primary hover:bg-gold-hover">Check Password </button>
                            <button type="reset" className="rounded bg-surface px-6 py-3 text-sm hover:bg-primary/15"> Reset</button>
                        </div>
                    </form>
                </section>

                {/* Password Requirements */}
                <aside className="space-y-6">
                    <section className="rounded-lg bg-white p-5 shadow">
                        <h3 className="text-xl font-semibold">Password Requirements</h3>
                        <p className="mb-5 mt-1 text-xs text-slate">CITYRIDE SECURITY GUIDE</p>

                        <div className="space-y-3">
                            <div className="flex gap-3 rounded bg-surface p-3">
                                <span id="check-length" className="text-gold-ink">{length ? "✓" : "○"}</span>
                                <div>
                                    <p className="text-sm font-semibold">Password Length</p>
                                    <p className="text-xs text-charcoal/80">At least 8 characters</p>
                                </div>
                            </div>

                            <div className="flex gap-3 rounded bg-surface p-3">
                                <span id="check-uppercase" className="text-gold-ink">{uppercase ? "✓" : "○"}</span>
                                <div>
                                    <p className="text-sm font-semibold">Uppercase Letter</p>
                                    <p className="text-xs text-charcoal/80">At least one capital letter (A-Z).</p>
                                </div>
                            </div>

                            <div className="flex gap-3 rounded bg-surface p-3">
                                <span id="check-number" className="text-gold-ink">{number ? "✓" : "○"}</span>
                                <div>
                                    <p className="text-sm font-semibold">Number</p>
                                    <p className="text-xs text-charcoal/80">At least one number (0-9).</p>
                                </div>
                            </div>

                            <div className="flex gap-3 rounded bg-surface p-3">
                                <span id="check-special" className="text-gold-ink">{special ? "✓" : "○"}</span>
                                <div>
                                    <p className="text-sm font-semibold">Special Character</p>
                                    <p className="text-xs text-charcoal/80">A symbol such as !, @, #, or $.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 rounded border p-4">
                            <p className="text-xs text-slate">PASSWORD SCORE</p>
                            <p id="strengthScore" className="mt-1 text-2xl font-bold">{score}%</p>
                        </div>
                    </section>

                    <section id="support" className="rounded-lg bg-primary p-5 text-white">
                        <h3 className="font-semibold">Need Help?</h3>
                        <p className="mt-2 text-sm text-canvas/75">
                            Contact CityRide support if you have a problem accessing your account.
                        </p>
                        <a href="mailto:info@cityride.com" className="mt-4 inline-block text-sm text-gold hover:underline">
                            Contact Support →
                        </a>
                    </section>
                </aside>
            </div>

            <p className="mt-8 text-center text-xs text-slate">
                Keep your password private. Never share your account password with anyone
            </p>

        </main>
    </AccountNav>
  );
}
