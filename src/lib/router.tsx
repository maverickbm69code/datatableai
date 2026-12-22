import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/** Mini routeur : l'historique du navigateur suffit pour cinq pages, et on évite ~70 Ko de JavaScript. */
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("popstate", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("popstate", callback);
  };
}

const snapshot = () => window.location.pathname + window.location.hash;

/** Prérendu au build : chemin de la page rendue. Dans le navigateur, le serveur et le client voient le même chemin. */
let serverPath = "/";
export const setServerPath = (path: string) => {
  serverPath = path;
};
const serverSnapshot = () => (typeof window === "undefined" ? serverPath : snapshot());

export function navigate(to: string) {
  window.history.pushState({}, "", to);
  listeners.forEach((listener) => listener());
}

export function useLocation() {
  const value = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const i = value.indexOf("#");
  return { pathname: i < 0 ? value : value.slice(0, i), hash: i < 0 ? "" : value.slice(i) };
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, onClick, target, ...props }: LinkProps) {
  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || target === "_blank") return;
    event.preventDefault();
    navigate(to);
  };
  return <a href={to} target={target} onClick={handle} {...props} />;
}
