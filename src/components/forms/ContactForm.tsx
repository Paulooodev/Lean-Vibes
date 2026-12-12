"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Loader2 } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { buttonClasses } from "../ui/Button";
import { useRef, useMemo, useState, type ChangeEvent, type ReactNode, type FormEvent } from "react";

// Constant and types

const INQUIRY_TYPES = [
    { value: "general", label: "General Inquiry" },
    { value: "press", label: "Press & Media" },
    { value: "booking", label: "Booking" },
    { value: "demo", label: "Demo Submission" },
    { value: "partnerships", label: "Partnerships & Sync" },
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number]["value"];

type FormValues = {
    name: string;
    email: string;
    type: InquiryType | "";
    message: string;
    link: string;
}

type Field = keyof FormValues
// FormErrors is an object where each allowed form field can optionally have a string error message.
type FormErrors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Helper functions

/** Check if a string is a valid http/https URL */
const isUrl = (value: string) => {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
};

/** Validate all form fields and return errors */
function validate(v: FormValues): FormErrors {
    const errors: FormErrors = {};

    // Reject the name if it’s empty or only one character long.
    if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
    // If no email is inputted, reject form submission.
    if(!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
    if (!v.type) errors.type = "Please choose an inquiry type.";
    if(v.message.trim().length < 10) errors.message = "Tell us a little more (10+ characters).";
    if(v.type === "demo" && !v.link.trim()) {
        errors.link = "Please include a streaming or private link to your demo."
    } else if (v.link.trim() && !isUrl(v.link.trim())) {
        errors.link = "Please enter a valid URL (https://…)."
    }
    return errors;
}

/** Small helper: add error border class when a field has an error */
function fieldClass(base: string, hasError: boolean) {
    return hasError ? `${base} border-accent` : base;
}

// FIELD WRAPPER

function FieldWrap({
    id,
    label,
    error,
    optional,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    optional?: boolean;
    children: ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="eyebrow flex items-center justify-between">
                <span>{label}</span>
                {optional && <span className="normal-case tracking-normal text-white/30">Optional</span>}
            </label>
            {children}
            <AnimatePresence initial={false}>
                {error && (
                   <motion.p
                      id={`${id}-error`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-2 text-xs text-accent"
                   >
                    {error}
                   </motion.p> 
                )}
            </AnimatePresence>
        </div>
    )
};

// MAIN FORM

const INITIAL: FormValues = { name: "", email: "", type: "", message: "", link: "" };

 export function ContactForm(){
    const params = useSearchParams();
    // Pre-fill inquiry type from URL (e.g. /contact?type=demo)
    const initialType = INQUIRY_TYPES.find((t) => t.value === params.get("type"))?.value ?? "";

    // Stores what the user has typed into every input, starting with defaults
    // plus any pre-selected inquiry type from the URL (?type=...)
    const [values, setValues] = useState<FormValues>({ ...INITIAL, type: initialType});

    // Tracks which field the user has clicked into and left blurred,
    // so we don't yell at them with red errors before they've even typed anything
    const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});

    // Tracks the form
    const [status, setStatus] = useState<Status>("idle");

    // Direct reference to the <form> HTML element (used to focus the first invalid field on error)
    const formRef = useRef<HTMLFormElement>(null);

    // Re-validate whenever values change
    const errors = useMemo(() => validate(values), [values]);

    // Only show error after the user has touched the field
    const errorFor = (f:Field) => (touched[f] ? errors[f] : undefined);

    // Takes a field name ("name", "email", etc.) and returns an onChange handler for that input
    const update = (field: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => 
        // Copy all previous form values (...v) and overwrite just the field that changed
        setValues((v) => ({ ...v, [field]: e.target.value }));

    // Returns an event handler that marks a specific field as "touched"
    const blur = (field: Field) => () => setTouched((t) => ({...t, [field]: true }))

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Mark everything as touched so errors show
        setTouched({ name: true, email: true, type: true, message: true, link: true });
        // returns only the keys with error
        const invalid = Object.keys(errors) as Field[];
        
        if(invalid.length) {
            // Focus the first invalid field
            formRef.current?.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)?.focus();
            return;
        }

        setStatus("submitting");
        try {
            // await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) });
            await new Promise((resolve) => setTimeout(resolve, 1200));
            setStatus("success");
        } catch {
           setStatus("error"); 
        }
    }

    const reset = () => {
        setValues(INITIAL);
        setTouched({});
        setStatus("idle");
    };

    const firstName = values.name.trim().split(" ")[0];

    return (
       <AnimatePresence mode="wait">
        {status === "success" ? (
           <motion.div
             key="success"
             role="status"
             aria-live="polite"
             initial={{ opacity: 0, y: 24 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -24 }}
             transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
             className="flex min-h-[420px] flex-col items-start justify-center"
            >
            <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
            <motion.circle
              cx="26" cy="26" r="24" fill="none" stroke="rgb(var(--accent))" strokeWidth="2"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            />
            <motion.path
              d="M15 27l7 7 15-15" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5, ease: EASE_OUT_EXPO }}
            />
          </svg>
            <h3 className="mt-8 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Message received.</h3>
            <p className="mt-4 max-w-md text-muted">
                Thanks{firstName ? `, ${firstName}` : ""}. The right person on our team will get back to you within 3–5
                business days.
            </p>
            <button
              type="button"
              onClick={reset}
              className={buttonClasses({ variant: "outline", className: "mt-10" })}
            >
                Send another message
            </button> 
        </motion.div> 
        ) : (
            // form
            <motion.form
               key="form"
               ref={formRef}
               noValidate
               onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
            >
              <div className="grid gap-8 sm:grid-cols-2">
                <FieldWrap
                   id="contact-name"
                   label="Name"
                   error={errorFor("name")}
                >
                    <input 
                        name="name" 
                        placeholder="Your full name" 
                        autoComplete="name"
                        id="contact-name" 
                        type="text" 
                        value={values.name}
                        onChange={update("name")}
                        onBlur={blur("name")}
                        className={fieldClass("field-input", Boolean(errorFor("name")))}
                    />
                </FieldWrap>

              <FieldWrap id="contact-email" label="Email" error={errorFor("email")}>
                <input 
                  type="email"
                  id="conatct-email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={values.email}
                  onChange={update("email")}
                  onBlur={blur("email")}
                  className={fieldClass("field-input", Boolean(errorFor("email")))}
                />
              </FieldWrap>  

              </div>  
              <FieldWrap id="contact-type" label="Inquiry Type" error={errorFor("type")}>
                <div className="relative">
                    <select 
                        id="contact-type"
                        name="type"
                        onChange={update("type")}
                        onBlur={blur("type")}
                        className={fieldClass(
                          `field-input cursor-pointer appearance-none pr-10 ${!values.type ? "text-white/30" : ""}`,
                          Boolean(errorFor("type"))
                        )}
                    >
                      <option value="" disabled className="bg-ink text-white/50">
                        Select an option
                      </option>
                      {INQUIRY_TYPES.map((t) => (
                        <option value={t.value} key={t.value} className="bg-ink text-white">
                            {t.label}
                        </option>
                      ))}
                    </select>
                 <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />   
                </div>
              </FieldWrap>

              <FieldWrap
                 id="contact-link"
                 label={values.type === "demo" ? "Demo Link" : "Link"}
                 optional={values.type !== "demo"}
                 error={errorFor("link")}
              >
                <input 
                  id="contact-link"
                  name="link"
                  type="url"
                  inputMode="url"
                  placeholder="https://soundcloud.com/… or private Dropbox/Drive link"
                  value={values.link}
                  onChange={update("link")}
                  onBlur={blur("link")}
                  className={fieldClass("field-input", Boolean(errorFor("link")))}
                />
              </FieldWrap>

             <FieldWrap id="contact-message" label="Message" error={errorFor("message")}>
                <textarea 
                    placeholder="Tell us about yourself, your project or your request…"
                    rows={5} 
                    name="message" 
                    id="contact-message"
                    value={values.message}
                    onChange={update("message")}
                    onBlur={blur("message")}
                    className={fieldClass("field-input resize-none", Boolean(errorFor("message")))}
                />
            </FieldWrap> 
            {status === "error" && (
               <p role="alert" className="text-sm text-accent">
                  Something went wrong. Please try again or email us directly.
               </p> 
            )}
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
               <p className="max-w-xs text-xs leading-relaxed text-muted">
                By submitting, you agree to our{" "}
                <a href="/privacy-policy" className="underline hover:text-white">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms" className="underline hover:text-white">
                  Terms
                </a>
                .
               </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className={buttonClasses({ size: "lg"})}
              >
                {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…  
                    </>
                ) : (
                    "Send Message"
                )}
                </button>  
            </div>
            </motion.form>
        )}
       </AnimatePresence> 
    );
 }

