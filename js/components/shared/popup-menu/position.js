const gap = 6;
const edge = 8;

const clamp = (value, size, limit) => Math.max(edge, Math.min(value, limit - size - edge));

export function positionPopup(popup, anchor, placement = "auto") {
  const rect = anchor.getBoundingClientRect();
  const width = popup.offsetWidth;
  const height = popup.offsetHeight;
  let [side, align] = placement.split("-");

  if (side === "auto") side = rect.bottom + height + gap < innerHeight ? "bottom" : "top";
  align ??= rect.right - width >= edge ? "end" : "start";

  let left = align === "start" ? rect.left : rect.right - width;
  let top = side === "top" ? rect.top - height - gap : rect.bottom + gap;
  if (side === "left" || side === "right") {
    left = side === "left" ? rect.left - width - gap : rect.right + gap;
    top = rect.top;
  }

  popup.style.left = `${clamp(left, width, innerWidth)}px`;
  popup.style.top = `${clamp(top, height, innerHeight)}px`;
}
