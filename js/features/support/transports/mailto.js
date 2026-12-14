export function send({ to, subject, body }) {
  location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "Your email app should have opened. If nothing happened, copy the message and send it yourself.";
}
