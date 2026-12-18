import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROLES, joinWaitlist, validateSignup } from "@/lib/waitlist";

const SPRING = { type: "spring", stiffness: 380, damping: 36, mass: 0.9 };
const FADE = { duration: 0.2, ease: "easeOut" };

// One pill-shaped row that never changes size. Step 1: Email + arrow. Step 2 (after the arrow or Enter): the
// email shrinks to an editable chip, "I'm a…" slides into the freed space and the arrow widens into
// "Join the waitlist". Under Reduce Motion only the fades remain.
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [step, setStep] = useState("email"); // email | role
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState(null);
  const emailRef = useRef(null);
  const roleRef = useRef(null);
  const moved = useRef(false); // only move focus after the visitor switches steps, never on page load

  useEffect(() => {
    if (!moved.current) return;
    (step === "role" ? roleRef : emailRef).current?.focus();
  }, [step]);

  const goTo = (next) => {
    moved.current = true;
    setError(null);
    setStep(next);
  };

  const submit = async (e) => {
    e.preventDefault();
    const invalid = validateSignup({ email: email.trim() });
    if (step === "email") return invalid ? setError(invalid) : goTo("role");
    // Honeypot: people never see this field, bots fill it in. Pretend it worked.
    if (new FormData(e.currentTarget).get("company")) return setStatus("done");
    if (invalid) return goTo("email");
    setError(null);
    setStatus("sending");
    try {
      await joinWaitlist({ email, role });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again in a moment.");
    }
  };

  const sending = status === "sending";
  const onRole = step === "role";

  return (
    <MotionConfig reducedMotion="user" transition={SPRING}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div key="done" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            className="flex h-14 max-w-lg items-center gap-3 rounded-full border border-border bg-card px-5 shadow-sm">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
            <div className="min-w-0 truncate">
              <span className="font-medium">You're on the list.</span>{" "}
              <span className="text-sm text-muted-foreground">We'll email you when early access opens.</span>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, transition: FADE }} className="max-w-lg">
            <div className="relative flex h-14 items-center gap-1.5 rounded-full border border-border bg-card p-1.5 shadow-sm transition-[border-color,box-shadow] duration-200 focus-within:border-primary/40 focus-within:shadow-[0_0_0_4px_hsl(var(--primary)/0.1)]">
              <AnimatePresence mode="popLayout" initial={false}>
                {!onRole && (
                  <motion.div key="email" className="flex min-w-0 flex-1"
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10, transition: FADE }}>
                    <label htmlFor="waitlist-email" className="sr-only">Email</label>
                    <input ref={emailRef} id="waitlist-email" type="email" required autoComplete="email" maxLength={254} placeholder="Email"
                      value={email} onChange={(e) => { setEmail(e.target.value); setError(null); }}
                      aria-invalid={Boolean(error)} aria-describedby={error ? "waitlist-error" : undefined}
                      className="h-11 w-full min-w-0 bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground" />
                  </motion.div>
                )}
                {onRole && (
                  <motion.button key="chip" type="button" onClick={() => goTo("email")} aria-label={`Edit email, ${email}`}
                    className="group inline-flex h-11 max-w-[7.5rem] shrink-0 items-center gap-1.5 rounded-full bg-secondary/70 pl-3.5 pr-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:max-w-[11rem]"
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6, transition: FADE }}>
                    <span className="min-w-0 truncate">{email.trim()}</span>
                    <Pencil className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                )}
                {onRole && (
                  <motion.div key="role" className="relative min-w-0 flex-1"
                    initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: FADE }}
                    transition={{ ...SPRING, delay: 0.05 }}>
                    <label htmlFor="waitlist-role" className="sr-only">I'm a…</label>
                    <select ref={roleRef} id="waitlist-role" value={role} onChange={(e) => setRole(e.target.value)}
                      className={cn("h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full bg-transparent pl-3 pr-8 text-base outline-none",
                        !role && "text-muted-foreground")}>
                      <option value="">I'm a…</option>
                      {ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button layout type="submit" disabled={sending} aria-label={onRole ? undefined : "Continue"}
                className={cn("inline-flex h-11 shrink-0 items-center justify-center bg-primary text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60",
                  onRole ? "px-5" : "w-11")}
                style={{ borderRadius: 999 }} whileTap={{ scale: 0.97 }}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={onRole ? "join" : "arrow"} layout="position" className="inline-flex items-center gap-2 whitespace-nowrap"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ ...FADE, delay: 0.08 }}>
                    {sending && <Loader2 className="h-4 w-4 animate-spin" />}
                    {onRole
                      ? <><span className="sm:hidden">Join</span><span className="max-sm:hidden">Join the waitlist</span></>
                      : <ArrowRight className="h-[18px] w-[18px]" />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Honeypot, hidden from people and screen readers. */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0" />

            {/* Error line. Its space is always reserved, so an error never pushes the page down. */}
            <div className="mt-2.5 min-h-[1.25rem] px-4 text-sm">
              <AnimatePresence initial={false}>
                {error && (
                  <motion.p key="error" id="waitlist-error" role="alert" className="text-destructive"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={FADE}>
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
