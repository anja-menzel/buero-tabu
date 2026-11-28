// Zugangsdaten für den gemeinsamen Kartenspeicher (Supabase).
// Beide Werte findest du in Supabase unter Project Settings → API Keys bzw. Data API.
// Der Publishable Key ist für den Einsatz im Browser gedacht und darf öffentlich sein.
// NIEMALS den Secret Key (sb_secret_…) oder den service_role-Schlüssel hier eintragen!
// Bleiben die Felder leer, läuft das Spiel ohne „Eigene Karte hinzufügen“.
window.BUERO_TABU_CONFIG = {
  supabaseUrl: "",   // z. B. "https://abcdefghijklmnop.supabase.co"
  supabaseKey: ""    // z. B. "sb_publishable_…"
};
