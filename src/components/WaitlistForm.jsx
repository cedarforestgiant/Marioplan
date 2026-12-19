import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Pencil } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ROLES, joinWaitlist, validateSignup } from "@/lib/waitlist";

const SPRING = { type: "spring", stiffness: 380, damping: 36, mass: 0.9 };
const FADE = { duration: 0.2, ease: "easeOut" };

// One pill-shaped row that never changes size. Step 1: Email + arrow. Step 2 (after the arrow or Enter): the
// email shrinks to an editable chip, "I'm a…" slides into the freed space and opens its menu on its own, and the
// arrow widens into "Join the waitlist". Pressing Join before picking a role reopens the menu.
// Under Reduce Motion only the fades remain.
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [step, setStep] = useState("email"); // email | role
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState(null);
  const emailRef = useRef(null);
  const roleRef = useRef(null);
  const submitRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const moved = useRef(false); // only move focus after the visitor switches steps, never on page load

  useEffect(() => {
    if (!moved.current) return;
    if (step === "email") return emailRef.current?.focus();
    // Let the "I'm a…" field finish sliding in, so the menu opens right under it.
    const t = setTimeout(() => setMenuOpen(true), 220);
    return () => clearTimeout(t);
  }, [step]);

  const goTo = (next) => {
    moved.current = true;
    setError(null);
    setMenuOpen(false);
    setStep(next);
  };

  const submit = async (e) => {
    e.preventDefault();
    const invalid = validateSignup({ email: email.trim() });
    if (step === "email") return invalid ? setError(invalid) : goTo("role");
    // Honeypot: people never see this field, bots fill it in. Pretend it worked.
    if (new FormData(e.currentTarget).get("company")) return setStatus("done");
    if (invalid) return goTo("email");
    if (!role) return setMenuOpen(true);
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
            // Same space below as the form's reserved line, so the privacy note keeps its distance. On phones the
            // message gets two lines instead of being cut off.
            className="mb-[1.875rem] max-sm:mb-10 flex min-h-14 max-w-lg items-center gap-3 rounded-3xl border border-border bg-card px-5 py-3 shadow-sm sm:h-14 sm:rounded-full sm:py-0">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
            <div className="min-w-0 leading-snug sm:truncate">
              <span className="font-medium max-sm:block">You're on the list.</span>{" "}
              <span className="text-sm text-muted-foreground max-sm:block">We'll email you when early access opens.</span>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, transition: FADE }} className="max-w-2xl">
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
                    className="group inline-flex h-11 shrink-0 max-sm:hidden items-center gap-1.5 rounded-full bg-secondary/70 pl-3.5 pr-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:max-w-[17rem]"
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6, transition: FADE }}>
                    <span className="min-w-0 truncate">{email.trim()}</span>
                    <Pencil className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                )}
                {onRole && (
                  <motion.div key="role" className="relative min-w-0 flex-1"
                    initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: FADE }}
                    transition={{ ...SPRING, delay: 0.05 }}>
                    <Select value={role} onValueChange={setRole} open={menuOpen} onOpenChange={setMenuOpen}>
                      <SelectTrigger ref={roleRef} id="waitlist-role" aria-label="I'm a…"
                        className="h-11 min-w-0 cursor-pointer gap-2 rounded-full border-0 bg-transparent pl-3 pr-3 text-base shadow-none focus:ring-0 focus-visible:bg-secondary/60 [&>svg]:opacity-60">
                        <SelectValue placeholder="I'm a…" />
                      </SelectTrigger>
                      <SelectContent align="start" sideOffset={10} className="rounded-2xl p-1 shadow-lg"
                        // Once a role is picked, move on to the Join button so Enter finishes the signup.
                        onCloseAutoFocus={(e) => { if (role) { e.preventDefault(); submitRef.current?.focus(); } }}>
                        {ROLES.map((r) => (
                          <SelectItem key={r.value} value={r.value} className="cursor-pointer rounded-xl py-2.5 pl-3 text-base">{r.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button ref={submitRef} layout type="submit" disabled={sending} aria-label={onRole ? undefined : "Continue"}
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

            {/* Error line. Its space is always reserved, so an error never pushes the page down. On phones it
                also holds the email, which has no room inside the row next to "I'm a…", so it gets a little room below to
                stay apart from the privacy note. */}
            <div className="mt-2.5 min-h-[1.25rem] px-4 text-sm max-sm:mb-2.5">
              <AnimatePresence initial={false}>
                {onRole && !error && (
                  <motion.button key="email-line" type="button" onClick={() => goTo("email")} aria-label={`Edit email, ${email}`}
                    className="group inline-flex max-w-full items-center gap-1.5 text-muted-foreground hover:text-foreground sm:hidden"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={FADE}>
                    <span className="min-w-0 truncate">{email.trim()}</span>
                    <span aria-hidden="true" className="shrink-0 opacity-60">·</span>
                    <span className="shrink-0 text-foreground/80 underline underline-offset-2 group-hover:text-foreground">Change</span>
                  </motion.button>
                )}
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
