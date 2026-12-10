"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearToken,
  createMenuItem,
  deleteMenuItem,
  fetchMenu,
  fetchReservations,
  getToken,
  updateMenuItem,
} from "@/lib/api";
import { formatRs } from "@/lib/site";
import { CATEGORIES, type MenuItem, type Reservation } from "@/lib/types";

type DishForm = {
  name: string;
  name_urdu: string;
  description: string;
  price: string;
  category: string;
  image_url: string;
  is_veg: boolean;
  is_spicy: boolean;
  is_popular: boolean;
};

const EMPTY: DishForm = {
  name: "",
  name_urdu: "",
  description: "",
  price: "",
  category: "BBQ",
  image_url: "",
  is_veg: false,
  is_spicy: false,
  is_popular: false,
};

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-ink px-4 py-3 text-base outline-none";

function toInput(item: MenuItem): DishForm {
  return {
    name: item.name,
    name_urdu: item.name_urdu,
    description: item.description,
    price: String(item.price),
    category: item.category,
    image_url: item.image_url,
    is_veg: item.is_veg,
    is_spicy: item.is_spicy,
    is_popular: item.is_popular,
  };
}

export function AdminDashboard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [form, setForm] = useState<DishForm>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function load(token: string) {
    const [menu, bookings] = await Promise.all([
      fetchMenu(),
      fetchReservations(token),
    ]);
    setItems(menu);
    setReservations(bookings);
  }

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/admin");
      return;
    }
    load(token)
      .then(() => setReady(true))
      .catch((caught: unknown) => {
        setError(caught instanceof Error ? caught.message : "Could not load the desk");
        if (!getToken()) router.replace("/admin");
        else setReady(true);
      });
  }, [router]);

  function logout() {
    clearToken();
    router.replace("/admin");
  }

  function startEdit(item: MenuItem) {
    setEditingId(item.id);
    setForm(toInput(item));
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = getToken();
    if (!token) {
      router.replace("/admin");
      return;
    }
    const price = Number(form.price);
    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a price in rupees, greater than 0.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    const body = {
      name: form.name.trim(),
      name_urdu: form.name_urdu.trim(),
      description: form.description.trim(),
      price,
      category: form.category,
      image_url: form.image_url.trim(),
      is_veg: form.is_veg,
      is_spicy: form.is_spicy,
      is_popular: form.is_popular,
    };

    try {
      if (editingId === null) {
        await createMenuItem(token, body);
        setMessage("Dish added.");
      } else {
        await updateMenuItem(token, editingId, body);
        setMessage("Dish updated.");
      }
      setForm(EMPTY);
      setEditingId(null);
      await load(token);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the dish");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: MenuItem) {
    const token = getToken();
    if (!token) return;
    const confirmed = window.confirm(`Delete ${item.name}?`);
    if (!confirmed) return;
    setError("");
    try {
      await deleteMenuItem(token, item.id);
      if (editingId === item.id) {
        setEditingId(null);
        setForm(EMPTY);
      }
      setMessage(`${item.name} deleted.`);
      await load(token);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the dish");
    }
  }

  if (!ready) {
    return <p className="px-4 py-16 text-center text-muted">Opening the kitchen desk...</p>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Admin</p>
          <h1 className="font-display text-4xl">Kitchen desk</h1>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold"
        >
          Log out
        </button>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-3 rounded-3xl border border-white/10 bg-card p-4">
        <h2 className="font-display text-2xl">{editingId === null ? "Add a dish" : "Edit dish"}</h2>
        <input
          required
          placeholder="Name, for example Chicken Tikka"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          className={inputClass}
        />
        <input
          placeholder="Urdu name"
          value={form.name_urdu}
          onChange={(event) => setForm({ ...form, name_urdu: event.target.value })}
          className={inputClass}
        />
        <textarea
          required
          rows={3}
          placeholder="Short description"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          className={inputClass}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            inputMode="numeric"
            placeholder="Price in Rs"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
            className={inputClass}
          />
          <select
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
            className={inputClass}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <input
          placeholder="Image URL (Unsplash or your own photo)"
          value={form.image_url}
          onChange={(event) => setForm({ ...form, image_url: event.target.value })}
          className={inputClass}
        />
        <div className="flex flex-wrap gap-4 text-sm">
          {(
            [
              ["is_veg", "Veg"],
              ["is_spicy", "Spicy"],
              ["is_popular", "Popular"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(event) => setForm({ ...form, [key]: event.target.checked })}
              />
              {label}
            </label>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-brand px-5 py-3 font-semibold text-ink disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId === null ? "Add dish" : "Save changes"}
          </button>
          {editingId !== null ? (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
              className="rounded-full border border-white/15 px-5 py-3 font-semibold"
            >
              Cancel edit
            </button>
          ) : null}
        </div>
        {message ? <p className="text-sm text-emerald-200">{message}</p> : null}
        {error ? <p className="text-sm text-red-200">{error}</p> : null}
      </form>

      <section className="mt-10">
        <h2 className="font-display text-3xl">Menu ({items.length})</h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {item.name}{" "}
                  <span lang="ur" className="font-urdu text-ember">
                    {item.name_urdu}
                  </span>
                </p>
                <p className="text-sm text-muted">
                  {item.category} · {formatRs(item.price)}
                  {item.is_veg ? " · Veg" : ""}
                  {item.is_spicy ? " · Spicy" : ""}
                  {item.is_popular ? " · Popular" : ""}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(item)}
                  className="rounded-full bg-red-900/70 px-4 py-2 text-sm font-semibold"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl">Reservations ({reservations.length})</h2>
        {reservations.length === 0 ? (
          <p className="mt-4 rounded-3xl border border-white/10 bg-card px-4 py-8 text-center text-muted">
            No table requests yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {reservations.map((booking) => (
              <li key={booking.id} className="rounded-3xl border border-white/10 bg-card p-4">
                <p className="font-semibold">{booking.name}</p>
                <p className="text-sm text-muted">
                  <a href={`tel:${booking.phone}`}>{booking.phone}</a>
                  {" · "}
                  {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
                </p>
                <p className="mt-1 text-sm">
                  {booking.date} at {booking.time}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
