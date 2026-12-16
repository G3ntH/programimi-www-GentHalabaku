export function matches(item, query) {
  const normalizedQuery = String(query ?? "").trim().toLowerCase();
  const title = String(item.title ?? item.titulli ?? "").trim().toLowerCase(); 
  const hasQueryMatch = normalizedQuery === "" || title.includes(normalizedQuery);
  const hasEnoughSeats = Number(item.vende) >= 2;

  return hasQueryMatch && hasEnoughSeats;
}
export function calculate(item) {
  return Number(item.vende) - 2;
}
