export function parseNumberLoose(text) {
    if (!text) return null;
    text = text.replace(/(?![0-9\.,\-])./g, '');
    const commaCount = (text.match(/,/g) || []).length;
    const dotCount = (text.match(/\./g) || []).length;
    let normalized = text;
    if (commaCount > 0 && dotCount === 0) {
      normalized = text.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = text.replace(/,/g, '');
    }
    const n = parseFloat(normalized);
    return isNaN(n) ? null : n;
  }
  