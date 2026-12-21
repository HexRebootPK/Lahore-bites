"use client";

import { FormEvent, useEffect, useState } from "react";
import { createReservation } from "@/lib/api";
import { SITE } from "@/lib/site";

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-card px-4 py-3.5 text-base outline-none placeholder:text-muted";

function formatReservationDateTime(date: string, time: string) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
  const formattedTime = `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${
    hour < 12 ? "AM" : "PM"
  }`;

  return `${formattedDate}, ${formattedTime}`;
}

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
    setMessage("");

const trimmedName = name.trim();
if (trimmedName.length < 2) {
setStatus("error");
  setMessage("Please enter your full name.");
  return;
}
if (/\d/.test(trimmedName)) {
setStatus("error");
  setMessage("Name cannot contain numbers. Please use letters only.");
  return;
}
if (!/^[\p{L}][\p{L}\s'-]*$/u.test(trimmedName)) {
setStatus("error");
  setMessage("Please enter a valid name using letters only.");
  return;
    }

    const normalizedPhone = phone.replace(/[\s-]/g, "");
    if (!/^03\d{9}$/.test(normalizedPhone)) {
      setStatus("error");
      setMessage("Please enter a valid phone number starting with 03 and containing 11 digits.");
      return;
    }

    const [hour, minute] = time.split(":").map(Number);
    const timeInMinutes = hour * 60 + minute;
    if (
      !Number.isFinite(timeInMinutes) ||
      (timeInMinutes > 60 && timeInMinutes < 10 * 60)
    ) {
      setStatus("error");
      setMessage("Please choose a time between 10:00 AM and 1:00 AM.");
      return;
    }

    setStatus("saving");
    try {
      await createReservation({
        name: trimmedName,
        phone: normalizedPhone,
        date,
        time,
        guests: Number(guests),
      });
      setStatus("saved");
      setMessage(
        `Table requested. We will call ${normalizedPhone} to confirm ${formatReservationDateTime(date, time)} for ${guests}.`,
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
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setMessage("");
          }}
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
          onChange={(event) => {
            setPhone(event.target.value);
            setMessage("");
          }}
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
            onChange={(event) => {
              setDate(event.target.value);
              setMessage("");
            }}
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
            onChange={(event) => {
              setTime(event.target.value);
              setMessage("");
            }}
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
          onChange={(event) => {
            setGuests(event.target.value);
            setMessage("");
          }}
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
