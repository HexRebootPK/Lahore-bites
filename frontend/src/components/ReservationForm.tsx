"use client";

import { FormEvent, useEffect, useState } from "react";
import { createReservation } from "@/lib/api";
import { SITE } from "@/lib/site";

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-card px-4 py-3.5 text-base outline-none placeholder:text-muted";

export function ReservationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  // The date is filled in after the page loads. Reading the clock during
  // the server render would bake today's date into the static page.
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [guests, setGuests] = useState("2");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const value = new Date().toISOString().slice(0, 10);
    setToday(value);
    setDate(value);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");
    try {
      await createReservation({
        name: name.trim(),
        phone: phone.trim(),
        date,
        time,
        guests: Number(guests),
      });
      setStatus("saved");
      setMessage(
        `Table requested. We will call ${phone.trim()} to confirm ${date} at ${time} for ${guests}.`,
      );
      setName("");
      setPhone("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : `Could not save the request. Call ${SITE.phoneDisplay}.`,
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-white/10 bg-card/60 p-4 sm:p-6">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
          Name
        </label>
        <input
          id="name"
          required
          minLength={2}
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          className={inputClass}
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
          Phone
        </label>
        <input
          id="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={inputClass}
          placeholder="03xx xxxxxxx"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm font-semibold">
            Date
          </label>
          <input
            id="date"
            type="date"
            required
            min={today || undefined}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="time" className="mb-1.5 block text-sm font-semibold">
            Time
          </label>
          <input
            id="time"
            type="time"
            required
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="guests" className="mb-1.5 block text-sm font-semibold">
          Guests
        </label>
        <select
          id="guests"
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
          className={inputClass}
        >
          {Array.from({ length: 12 }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "saving" || date === ""}
        className="w-full rounded-full bg-brand px-5 py-3.5 text-base font-semibold text-ink disabled:opacity-60"
      >
        {status === "saving" ? "Saving..." : "Request a table"}
      </button>

      {message ? (
        <p
          role="status"
          className={
            status === "error"
              ? "rounded-2xl bg-red-950/60 px-4 py-3 text-sm leading-6 text-red-100"
              : "rounded-2xl bg-emerald-950/50 px-4 py-3 text-sm leading-6 text-emerald-100"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
