/** `null` = Analytics não configurado: sem aviso, sem link no rodapé e sem coleta. */
export function analyticsConfig() {
  // Nomes literais: o Next só embute no bundle o que é lido assim.
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim();
  const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim();
  if (!apiKey || !projectId || !appId || !measurementId) return null;
  return { apiKey, projectId, appId, measurementId };
}
