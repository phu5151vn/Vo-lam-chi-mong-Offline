function n(c) {
  return (
    c.addEventListener("click", () => {
      for (let d of c.parentNode ? c.parentNode.children : [])
        d.classList.toggle("is-selected", d === c);
    }),
    c
  );
}
function s(c) {
  return (c.classList.add("vl-list-row"), n(c));
}
export { n as a, s as b };
