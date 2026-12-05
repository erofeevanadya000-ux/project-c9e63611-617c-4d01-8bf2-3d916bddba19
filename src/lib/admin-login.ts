export function usernameEmail(username: string): string {
  const normalized = username.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,40}$/.test(normalized)) throw new Error('Проверьте логин');
  return `${normalized}@app.local`;
}
