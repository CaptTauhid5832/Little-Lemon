// Simulates the restaurant's booking API.
// The same date always returns the same available times,
// so the list changes when the user picks a different date.

function seededRandom(seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
}

export function fetchAPI(date) {
  const result = [];
  const random = seededRandom(date.getDate() + date.getMonth() * 31 + 1);

  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) result.push(`${hour}:00`);
    if (random() < 0.5) result.push(`${hour}:30`);
  }
  return result;
}

export function submitAPI(formData) {
  return Boolean(formData);
}
