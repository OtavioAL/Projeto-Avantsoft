export function getMissingLetterFromName(fullName: string) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const normalized = fullName?.toLowerCase().replace(/[^a-z]/g, '');

  for (const letter of alphabet) {
    if (!normalized?.includes(letter)) {
      return letter;
    }
  }
  return '-';
}

export function firstMissingLetter(fullName: string): string {
  if (!fullName) return 'a';
  const normalized = fullName
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  for (let i = 0; i < 26; i++) {
    const ch = String?.fromCharCode(97 + i);
    if (!normalized?.includes(ch)) return ch;
  }
  return '-';
}
