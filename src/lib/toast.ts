export function toast(message: string) {
  let host = document.querySelector<HTMLDivElement>(".toast-host");
  if (!host) {
    host = document.createElement("div");
    host.className = "toast-host";
    host.setAttribute("role", "status");
    document.body.appendChild(host);
  }
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = message;
  host.appendChild(el);
  window.setTimeout(() => el.remove(), 2600);
}
