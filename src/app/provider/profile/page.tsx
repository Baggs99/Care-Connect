"use client";

import { useEffect, useState } from "react";
import { useProviderPortal } from "../ProviderPortalContext";

const CARE_OPTIONS = [
  "Assisted living",
  "Memory care",
  "Residential care",
  "Short-stay respite",
  "Assisted living & respite",
] as const;

export default function ProviderProfilePage() {
  const { facility, replaceFacility } = useProviderPortal();
  const [savedFlash, setSavedFlash] = useState(false);

  const [name, setName] = useState(facility.name);
  const [street, setStreet] = useState(facility.street);
  const [city, setCity] = useState(facility.city);
  const [state, setState] = useState(facility.state);
  const [zip, setZip] = useState(facility.zip);
  const [pricePerDay, setPricePerDay] = useState(String(facility.pricePerDay));
  const [totalBeds, setTotalBeds] = useState(String(facility.totalBeds));
  const [bedsAvailable, setBedsAvailable] = useState(String(facility.bedsAvailable));
  const [description, setDescription] = useState(facility.description);
  const [phone, setPhone] = useState(facility.phone);
  const [email, setEmail] = useState(facility.email);
  const [careTypes, setCareTypes] = useState<Set<string>>(new Set(facility.careTypes));

  useEffect(() => {
    setName(facility.name);
    setStreet(facility.street);
    setCity(facility.city);
    setState(facility.state);
    setZip(facility.zip);
    setPricePerDay(String(facility.pricePerDay));
    setTotalBeds(String(facility.totalBeds));
    setBedsAvailable(String(facility.bedsAvailable));
    setDescription(facility.description);
    setPhone(facility.phone);
    setEmail(facility.email);
    setCareTypes(new Set(facility.careTypes));
  }, [facility]);

  function toggleCareType(label: string) {
    setCareTypes((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const price = Math.max(0, parseInt(pricePerDay, 10) || 0);
    const total = Math.max(0, parseInt(totalBeds, 10) || 0);
    let avail = Math.max(0, parseInt(bedsAvailable, 10) || 0);
    if (avail > total) avail = total;

    replaceFacility({
      ...facility,
      name: name.trim() || facility.name,
      street: street.trim(),
      city: city.trim(),
      state: state.trim().slice(0, 2).toUpperCase() || facility.state,
      zip: zip.replace(/\D/g, "").slice(0, 5) || facility.zip,
      careTypes: careTypes.size > 0 ? Array.from(careTypes) : facility.careTypes,
      pricePerDay: price,
      totalBeds: total,
      bedsAvailable: avail,
      description: description.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2500);
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Facility profile</h2>
        <p className="mt-1 text-sm text-slate-600">
          Update how your home appears to families searching Care Connect.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr,220px]">
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="pf-name" className="text-sm font-medium text-slate-700">
                Facility name
              </label>
              <input
                id="pf-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-street" className="text-sm font-medium text-slate-700">
                Street address
              </label>
              <input
                id="pf-street"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="pf-city" className="text-sm font-medium text-slate-700">
                City
              </label>
              <input id="pf-city" value={city} onChange={(e) => setCity(e.target.value)} className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="pf-state" className="text-sm font-medium text-slate-700">
                  State
                </label>
                <input
                  id="pf-state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  maxLength={2}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pf-zip" className="text-sm font-medium text-slate-700">
                  ZIP
                </label>
                <input
                  id="pf-zip"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  inputMode="numeric"
                  maxLength={5}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-slate-700">Care types</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {CARE_OPTIONS.map((opt) => (
                <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={careTypes.has(opt)}
                    onChange={() => toggleCareType(opt)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="pf-price" className="text-sm font-medium text-slate-700">
                Price per day ($)
              </label>
              <input
                id="pf-price"
                type="number"
                min={0}
                value={pricePerDay}
                onChange={(e) => setPricePerDay(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="pf-total" className="text-sm font-medium text-slate-700">
                Total beds
              </label>
              <input
                id="pf-total"
                type="number"
                min={0}
                value={totalBeds}
                onChange={(e) => setTotalBeds(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="pf-avail" className="text-sm font-medium text-slate-700">
                Beds available
              </label>
              <input
                id="pf-avail"
                type="number"
                min={0}
                value={bedsAvailable}
                onChange={(e) => setBedsAvailable(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="pf-desc" className="text-sm font-medium text-slate-700">
              Short description
            </label>
            <textarea
              id="pf-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-phone" className="text-sm font-medium text-slate-700">
                Phone
              </label>
              <input
                id="pf-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="pf-email" className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="pf-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Save changes
            </button>
            {savedFlash && (
              <span className="text-sm font-medium text-emerald-700">Saved for this session.</span>
            )}
          </div>

          <p className="text-xs text-slate-500">
            Demo mode: changes are not permanently saved and will reset when you refresh the page.
          </p>
        </form>

        <aside className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
          <div className="mx-auto flex h-36 max-w-[200px] items-center justify-center rounded-xl bg-slate-200/80 text-sm text-slate-500">
            Photo placeholder
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Listing photos are not available in this demo.
          </p>
        </aside>
      </div>
    </div>
  );
}
