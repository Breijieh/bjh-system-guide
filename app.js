// Click a screenshot to see it full size; Esc or click closes.
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".shot");
  if (!btn) return;
  const img = btn.querySelector("img");
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-label", img.alt);
  lb.innerHTML = '<button aria-label="إغلاق">×</button>';
  const big = new Image();
  big.src = img.src;
  big.alt = img.alt;
  lb.appendChild(big);
  const close = () => { lb.remove(); document.removeEventListener("keydown", onKey); btn.focus(); };
  const onKey = (k) => { if (k.key === "Escape") close(); };
  lb.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.appendChild(lb);
  lb.querySelector("button").focus();
});
