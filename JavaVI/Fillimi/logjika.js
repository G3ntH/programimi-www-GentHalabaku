
export function llogarit(cmimi, persona, buxheti) {
  // Kontrollimi i vlerave numerike
  if (
    !Number.isFinite(cmimi) ||
    !Number.isFinite(persona) ||
    !Number.isFinite(buxheti)
  ) {
    return {
      ok: false,
      error: "Të gjitha vlerat duhet të jenë numra të vlefshëm."
    };
  }

  // Kontrollimi i çmimit
  if (cmimi < 0) {
    return {
      ok: false,
      error: "Çmimi nuk mund të jetë negativ."
    };
  }

  // Kontrollimi i buxhetit
  if (buxheti < 0) {
    return {
      ok: false,
      error: "Buxheti nuk mund të jetë negativ."
    };
  }

  // Kontrollimi i numrit të personave
  if (!Number.isInteger(persona) || persona < 1 || persona > 5) {
    return {
      ok: false,
      error: "Numri i personave duhet të jetë numër i plotë nga 1 deri në 5."
    };
  }

  // Shndërrimi i eurove në centë
  const cmimiNeCente = Math.round(cmimi * 100);
  const buxhetiNeCente = Math.round(buxheti * 100);

  // Llogaritja e totalit
  const totalNeCente = cmimiNeCente * persona;

  // Llogaritja e mbetjes
  const mbetjaNeCente = buxhetiNeCente - totalNeCente;

  return {
    ok: true,
    total: totalNeCente / 100,
    mbetja: mbetjaNeCente / 100,
    brenda: totalNeCente <= buxhetiNeCente
  };
}
