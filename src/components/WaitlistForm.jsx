import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, MotionConfig, animate, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Pencil } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ROLES, joinWaitlist, validateSignup } from "@/lib/waitlist";

const SPRING = { type: "spring", stiffness: 380, damping: 36, mass: 0.9 };
const FADE = { duration: 0.2, ease: "easeOut" };
const TOSS_S = 0.75;
// When the email glides to the line below the row (phones), the field empties at once so there's only one copy.
const EMAIL_FIELD = {
  exit: (flying) => (flying ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -10, transition: FADE }),
};

// Blurs the field and resolves once the on-screen keyboard has closed (or right away if none is open). On phones
// the keyboard shrinks the visual viewport, so wait for it to grow back, with a time limit in case it never does.
function closeKeyboard(input) {
  const vv = window.visualViewport;
  const open = vv && document.activeElement === input && window.innerHeight - vv.height > 120;
  input.blur();
  if (!open) return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      vv.removeEventListener("resize", onResize);
      clearTimeout(limit);
      // One more frame so the page has settled where the keyboard was.
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    };
    const onResize = () => { if (window.innerHeight - vv.height < 60) setTimeout(finish, 80); };
    vv.addEventListener("resize", onResize);
    const limit = setTimeout(finish, 700);
  });
}

// One pill-shaped row that never changes size. Step 1: Email + arrow. Step 2 (after the arrow or Enter): the
// email shrinks to an editable chip, "I'm a…" slides into the freed space and opens its menu on its own, and the
// arrow widens into "Join the waitlist". Pressing Join before picking a role reopens the menu.
// The small slides here play under Reduce Motion too, so both feel largely the same; only the
// playful extras, the hop, tilt and bounce of the email toss, are left out.
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [open, setOpen] = useState(false); // starts as a small "Enter email" button that grows into the row
  const [step, setStep] = useState("email"); // email | role
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState(null);
  const emailRef = useRef(null);
  const roleRef = useRef(null);
  const submitRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const moved = useRef(false); // only move focus after the visitor switches steps, never on page load
  // On phones the email leaves the row for the line below it. Rather than fade out and reappear, the typed text
  // glides from the field to its new spot, so it's clear it was kept. flyFrom holds where the text started.
  const flyFrom = useRef(null);
  const flew = useRef(false);
  const closing = useRef(false);
  const emailTextRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Visitors who come here from a "Get early access" button have already asked to sign up, so the row is open when
  // they arrive instead of asking for a second tap. That covers the page being opened at #waitlist and any link to it.
  useEffect(() => {
    if (window.location.hash === "#waitlist") setOpen(true);
    const onClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (link && new URL(link.href, window.location.href).hash === "#waitlist") setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useLayoutEffect(() => {
    const from = flyFrom.current;
    const el = emailTextRef.current;
    flyFrom.current = null;
    if (step !== "role" || !from || !el) return;
    flew.current = true;
    const to = el.getBoundingClientRect();
    const scale = from.fontSize / parseFloat(getComputedStyle(el).fontSize);
    // A playful toss: the email hops up a little, arcs down to the line with a slight tilt, and settles with a
    // small bounce. Unhurried on purpose, so it's easy to follow with your eyes.
    const dx = from.x - to.left;
    const dy = from.y - (to.top + to.height / 2);
    // Under Reduce Motion the email still moves to its new line, just in a straight, calm glide: no hop, tilt or
    // bounce, so both versions feel largely the same. (Plain Web Animations here, because framer-motion's
    // animate() drops x/y movement on its own when Reduce Motion is on.)
    if (reduceMotion) {
      el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: "none" }],
        { duration: TOSS_S * 1000, easing: "cubic-bezier(0.25, 0.8, 0.3, 1)" });
      return;
    }
    animate(el, { x: [dx, 0], scale: [scale, 1] }, { duration: TOSS_S, ease: [0.25, 0.8, 0.3, 1] });
    animate(el, { y: [dy, dy - 14, 0, -5, 0], rotate: [0, -5, 2, -1, 0] },
      { duration: TOSS_S, times: [0, 0.28, 0.72, 0.86, 1], ease: ["easeOut", "easeIn", "easeOut", "easeIn"] });
  }, [step, reduceMotion]);

  useEffect(() => {
    if (!moved.current) return;
    if (step === "email") return emailRef.current?.focus();
    // Let the "I'm a…" field finish sliding in, so the menu opens right under it. On phones wait a little longer,
    // until the email is most of the way down, so the menu doesn't cover it mid-flight.
    const t = setTimeout(() => setMenuOpen(true), flew.current ? 450 : 220);
    flew.current = false;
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
    if (step === "email") {
      if (invalid) return setError(invalid);
      const input = emailRef.current;
      if (input && window.matchMedia("(max-width: 639px)").matches) {
        // The phone keyboard covers the line the email lands on, so the toss would happen out of sight. Close the
        // keyboard first and wait for it to slide away, then toss.
        if (closing.current) return;
        closing.current = true;
        await closeKeyboard(input);
        closing.current = false;
        const box = input.getBoundingClientRect();
        const style = getComputedStyle(input);
        flyFrom.current = { x: box.left + parseFloat(style.paddingLeft), y: box.top + box.height / 2, fontSize: parseFloat(style.fontSize) };
      }
      return goTo("role");
    }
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

  // Grow the button into the row and put the cursor in the field. The focus has to happen inside the tap itself,
  // or phones won't raise the keyboard, so the row is rendered right away with flushSync.
  const openForm = () => {
    flushSync(() => setOpen(true));
    emailRef.current?.focus({ preventScroll: true });
  };

  const sending = status === "sending";
  const onRole = step === "role";

  return (
    <MotionConfig reducedMotion="never" transition={SPRING}>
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
            {/* One element that is first the small "Enter email" button and then the whole row, so it grows in place.
                (Swapping two elements with a shared layoutId left the form unable to fade out after Join, so the
                confirmation never appeared.) */}
            <motion.div layout style={{ borderRadius: 999 }}
              className={cn("relative flex items-center rounded-full border border-border bg-card shadow-sm",
                open
                  ? "h-14 gap-1.5 p-1.5 transition-[border-color,box-shadow] duration-200 focus-within:border-primary/40 focus-within:shadow-[0_0_0_4px_hsl(var(--primary)/0.1)]"
                  : "h-12 w-fit transition-colors hover:bg-secondary")}>
              {!open ? (
                <button type="button" onClick={openForm} className="h-full rounded-full px-6 text-[15px] font-medium">
                  Enter email
                </button>
              ) : (
              <motion.div layout className="flex min-w-0 flex-1 items-center gap-1.5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...FADE, delay: 0.05 }}>
              <AnimatePresence mode="popLayout" initial={false} custom={Boolean(flyFrom.current)}>
                {!onRole && (
                  <motion.div key="email" className="flex min-w-0 flex-1"
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit="exit" variants={EMAIL_FIELD}>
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
                      <SelectContent align="start" sideOffset={10} className="paper-scatter rounded-2xl p-1 shadow-lg"
                        // Once a role is picked, move on to the Join button so Enter finishes the signup.
                        onCloseAutoFocus={(e) => { if (role) { e.preventDefault(); submitRef.current?.focus(); } }}>
                        {ROLES.map((r, i) => (
                          <SelectItem key={r.value} value={r.value} className="cursor-pointer rounded-xl py-2.5 pl-3 text-base"
                            style={{ "--i": i, "--n": ROLES.length, "--r": `${[-3, 2.5, -2, 3, -2.5][i % 5]}deg` }}>{r.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button ref={submitRef} layout type="submit" disabled={sending} aria-label={onRole ? undefined : "Continue"}
                className={cn("inline-flex h-11 shrink-0 items-center justify-center bg-primary text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60",
                  onRole ? "px-5" : "w-11")}
                style={{ borderRadius: 999 }} whileTap={{ scale: 0.97 }}
                // When the row has just grown out of the button, the arrow pops in once the row has reached its width.
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ opacity: { ...FADE, delay: 0.24 }, scale: { ...SPRING, delay: 0.24 }, layout: SPRING }}>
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
              </motion.div>
              )}
            </motion.div>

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
                    initial={flyFrom.current ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={FADE}>
                    <span ref={emailTextRef} className="min-w-0 origin-left truncate text-foreground">{email.trim()}</span>
                    <Pencil className="ml-1 h-3.5 w-3.5 shrink-0 opacity-70" />
                    <span className="shrink-0 underline underline-offset-2 group-hover:text-foreground">Change</span>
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
