export async function pobierzDane(adres) {
  const odpowiedz = await fetch(adres);

  if (!odpowiedz.ok) {
    throw new Error(`Błąd pobierania: ${odpowiedz.status}`);
  }

  return await odpowiedz.json();
}
