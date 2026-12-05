
let supabaseConfig = null;

// Load public configuration
async function loadConfig() {
    if (supabaseConfig) {
        return supabaseConfig;
    }

    const response = await fetch("./config.json");

    if (!response.ok) {
        throw new Error("Cannot load config.json");
    }

    supabaseConfig = await response.json();

    return supabaseConfig;
}

// Communicate with Supabase REST API
async function apiRequest(endpoint, options = {}) {
    const config = await loadConfig();

    const response = await fetch(
        `${config.supabaseUrl}/rest/v1/${endpoint}`,
        {
            ...options,
            headers: {
                "apikey": config.supabaseKey,
                "Authorization": `Bearer ${config.supabaseKey}`,
                "Content-Type": "application/json",
                "Prefer": "return=representation",
                ...options.headers
            }
        }
    );

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}
