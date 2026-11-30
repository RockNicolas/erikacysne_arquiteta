/** Estrelas decorativas dos depoimentos. */
export function Stars() {
  return (
    <span aria-hidden="true" style={{ display: "flex", gap: 6, color: "var(--gold)" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}
