function a(d, f, g) {
  let h = document.createElement("div");
  return (
    (h.className = "nd-row" + (f === "sec" ? " nd-sec" : "")),
    h.append(...g),
    d.append(h),
    h
  );
}
export { a };
