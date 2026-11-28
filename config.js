// Zugangsdaten für den gemeinsamen Kartenspeicher (Supabase).
// Beide Werte findest du in Supabase unter Project Settings → API Keys bzw. Data API.
// Der Publishable Key ist für den Einsatz im Browser gedacht und darf öffentlich sein.
// NIEMALS den Secret Key (sb_secret_…) oder den service_role-Schlüssel hier eintragen!
// Bleiben die Felder leer, läuft das Spiel ohne „Eigene Karte hinzufügen“.
window.BUERO_TABU_CONFIG = {
  supabaseUrl: "https://usjbdbguvcjkazjdxutt.supabase.co",   // z. B. "https://abcdefghijklmnop.supabase.co"
  supabaseKey: "sb_publishable_L7RZFEFYj52QbCrGndua0A_Ekphbkw0"    // z. B. "sb_publishable_…"
};
