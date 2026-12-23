"use client";

import { useActionState, useEffect, useRef, type ReactElement } from "react";
import { sendInquiry, type InquiryState } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactElement }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {optional && <span className="font-normal text-steel">(optional)</span>}
      </Label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<InquiryState, FormData>(sendInquiry, { status: "idle" });
  const topic = useRef<HTMLInputElement>(null);

  // Read here, not on the server, so the page has one form from the start and
  // nothing typed early is lost to a second copy streaming in.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("topic");
    if (asked && topic.current && !topic.current.value) topic.current.value = asked.slice(0, 120);
  }, []);

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-sm bg-mist p-8">
        <p className="display text-2xl">Thank you, {state.name}. We have your message.</p>
        <p className="mt-3 text-steel">We&apos;ll reply on the phone number you gave us.</p>
        {state.whatsapp && (
          <Button asChild variant="accent" size="xl" className="mt-6">
            <a href={state.whatsapp} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
          </Button>
        )}
      </div>
    );
  }

  const values = state.status === "error" ? state.values : { name: "", phone: "", email: "", vehicle: "", topic: "", message: "" };
  const errors = state.status === "error" ? state.errors : {};
  const props = (name: keyof typeof values) => ({
    id: name,
    name,
    defaultValue: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      {state.status === "error" && (
        <p role="alert" className="rounded-sm border border-destructive px-4 py-3 text-destructive sm:col-span-2">{state.message}</p>
      )}
      <Field id="name" label="Your name" error={errors.name}><Input {...props("name")} autoComplete="name" required /></Field>
      <Field id="phone" label="Phone number" error={errors.phone}><Input {...props("phone")} type="tel" autoComplete="tel" required /></Field>
      <Field id="email" label="Email" error={errors.email} optional><Input {...props("email")} type="email" autoComplete="email" /></Field>
      <Field id="vehicle" label="Your car" error={errors.vehicle} optional><Input {...props("vehicle")} placeholder="Make, model and year" /></Field>
      <div className="sm:col-span-2">
        <Field id="topic" label="What is it about?" error={errors.topic} optional><Input {...props("topic")} ref={topic} placeholder="Seat covers, lighting, a full interior…" /></Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="message" label="Message" error={errors.message}><Textarea {...props("message")} rows={6} required /></Field>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="xl" disabled={pending}>{pending ? "Sending…" : "Send message"}</Button>
      </div>
    </form>
  );
}
