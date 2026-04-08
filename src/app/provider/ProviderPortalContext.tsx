"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_AVAILABILITY_WINDOWS,
  INITIAL_PROVIDER_FACILITY,
  INITIAL_PROVIDER_REQUESTS,
} from "@/data/provider-mock";
import type {
  AvailabilityWindow,
  ProviderFacility,
  ProviderRequest,
} from "@/types/provider";

type ProviderPortalValue = {
  facility: ProviderFacility;
  updateFacility: (patch: Partial<ProviderFacility>) => void;
  replaceFacility: (next: ProviderFacility) => void;
  windows: AvailabilityWindow[];
  addWindow: (w: Omit<AvailabilityWindow, "id">) => void;
  removeWindow: (id: string) => void;
  requests: ProviderRequest[];
  acceptRequest: (id: string) => void;
  declineRequest: (id: string) => void;
};

const ProviderPortalContext = createContext<ProviderPortalValue | null>(null);

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ProviderPortalProvider({ children }: { children: ReactNode }) {
  const [facility, setFacility] = useState<ProviderFacility>(INITIAL_PROVIDER_FACILITY);
  const [windows, setWindows] = useState<AvailabilityWindow[]>(INITIAL_AVAILABILITY_WINDOWS);
  const [requests, setRequests] = useState<ProviderRequest[]>(INITIAL_PROVIDER_REQUESTS);

  const updateFacility = useCallback((patch: Partial<ProviderFacility>) => {
    setFacility((f) => ({ ...f, ...patch }));
  }, []);

  const replaceFacility = useCallback((next: ProviderFacility) => {
    setFacility(next);
  }, []);

  const addWindow = useCallback((w: Omit<AvailabilityWindow, "id">) => {
    setWindows((list) => [...list, { ...w, id: newId("av") }]);
  }, []);

  const removeWindow = useCallback((id: string) => {
    setWindows((list) => list.filter((x) => x.id !== id));
  }, []);

  const acceptRequest = useCallback((id: string) => {
    setRequests((list) =>
      list.map((r) => (r.id === id ? { ...r, status: "accepted" as const } : r))
    );
  }, []);

  const declineRequest = useCallback((id: string) => {
    setRequests((list) =>
      list.map((r) => (r.id === id ? { ...r, status: "declined" as const } : r))
    );
  }, []);

  const value = useMemo(
    () => ({
      facility,
      updateFacility,
      replaceFacility,
      windows,
      addWindow,
      removeWindow,
      requests,
      acceptRequest,
      declineRequest,
    }),
    [
      facility,
      updateFacility,
      replaceFacility,
      windows,
      addWindow,
      removeWindow,
      requests,
      acceptRequest,
      declineRequest,
    ]
  );

  return (
    <ProviderPortalContext.Provider value={value}>{children}</ProviderPortalContext.Provider>
  );
}

export function useProviderPortal() {
  const ctx = useContext(ProviderPortalContext);
  if (!ctx) {
    throw new Error("useProviderPortal must be used within ProviderPortalProvider");
  }
  return ctx;
}
