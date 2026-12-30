"use client";

import { useActionState, useId } from "react";
import { submitContact, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

/** subject en message vullen het formulier alvast in, bijvoorbeeld vanuit de subsidiecheck. */
export function ContactForm({ subject = "", message }: { subject?: string; message?: string }) {
  const id = useId();
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const v = state.values;
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="done" role="status">
        <div className="tick">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5 9-10" /></svg>
        </div>
        <h2>Thanks for your message!</h2>
        <p>We will get back to you within two working days.</p>
      </div>
    );
  }

  return (
    <form className="cform" action={formAction} noValidate>
      {state.status === "error" && state.message && <div className="form-msg error" role="alert">{state.message}</div>}

      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-name`}>Name *</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required defaultValue={v?.name} aria-invalid={!!e.name} />
          {e.name && <span className="err">{e.name}</span>}
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Email address *</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required defaultValue={v?.email} aria-invalid={!!e.email} />
          {e.email && <span className="err">{e.email}</span>}
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-phone`}>Phone number</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" defaultValue={v?.phone} aria-invalid={!!e.phone} />
          {e.phone && <span className="err">{e.phone}</span>}
        </div>
        <div className="field">
          <label htmlFor={`${id}-postcode`}>Postal code</label>
          <input id={`${id}-postcode`} name="postcode" autoComplete="postal-code" defaultValue={v?.postcode} aria-invalid={!!e.postcode} />
          {e.postcode && <span className="err">{e.postcode}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${id}-subject`}>Subject *</label>
        <select id={`${id}-subject`} name="subject" required defaultValue={v?.subject ?? subject} aria-invalid={!!e.subject}>
          <option value="" disabled>Choose a subject</option>
          <option>Consultation</option>
          <option>Quote</option>
          <option>Existing installation</option>
          <option>Grant check</option>
          <option>Other</option>
        </select>
        {e.subject && <span className="err">{e.subject}</span>}
      </div>

      <div className="field">
        <label htmlFor={`${id}-message`}>Message *</label>
        <textarea id={`${id}-message`} name="message" required defaultValue={v?.message ?? message} aria-invalid={!!e.message} />
        {e.message && <span className="err">{e.message}</span>}
      </div>

      {/* Honeypot tegen spambots: verborgen voor mensen */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this field empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="check">
        <input type="checkbox" name="consent" />
        <span>I agree that my details may be used to contact me about this request. *</span>
      </label>
      {e.consent && <span className="err" style={{ color: "#c72223", fontSize: ".8125rem" }}>{e.consent}</span>}

      <button className="btn btn-cta" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
