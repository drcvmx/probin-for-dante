import {
    mockDevelopments,
    mockProjectVisibility,
    mockLeads,
    mockCampaigns,
    mockAppointments,
    mockVisits,
    mockClosings
} from "./mockData";

const DB_KEY = "probin_realestate_demo_db";

interface DBState {
    developments: typeof mockDevelopments;
    projectVisibility: typeof mockProjectVisibility;
    leads: typeof mockLeads;
    campaigns: typeof mockCampaigns;
    appointments: typeof mockAppointments;
    visits: typeof mockVisits;
    closings: typeof mockClosings;
}

const initializeDb = (): DBState => {
    const stored = localStorage.getItem(DB_KEY);
    if (stored) {
        try {
            return JSON.parse(stored) as DBState;
        } catch (e) {
            console.warn("Could not parse DB from localStorage, resetting...", e);
        }
    }

    const initialState: DBState = {
        developments: [...mockDevelopments],
        projectVisibility: [...mockProjectVisibility],
        leads: [...mockLeads],
        campaigns: [...mockCampaigns],
        appointments: [...mockAppointments],
        visits: [...mockVisits],
        closings: [...mockClosings],
    };

    localStorage.setItem(DB_KEY, JSON.stringify(initialState));
    console.log("Mock DB initialized with dummy data.");
    return initialState;
};

let currentState = initializeDb();

const saveState = () => {
    localStorage.setItem(DB_KEY, JSON.stringify(currentState));
};

// --- Delay helper to simulate network requests ---
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const mockDb = {
    // --- Auth Simulation ---
    getSession: async () => {
        await delay(100);
        const sessionStr = localStorage.getItem("demo_auth_session");
        if (!sessionStr) return { data: { session: null } };
        return { data: { session: { user: { id: "demo-user", email: "demo@probin.mx" } } } };
    },

    signIn: async () => {
        await delay(500);
        localStorage.setItem("demo_auth_session", "active");
        return { error: null };
    },

    signOut: async () => {
        await delay(200);
        localStorage.removeItem("demo_auth_session");
        return { error: null };
    },

    getRoles: async () => {
        await delay(100);
        // In demo, the user is admin who sees everything
        return {
            admin: true,
            moderator: true,
            proyectos: true,
            creativo: true,
            perfilamiento: true,
            visitas: true,
            legal: true,
            dueno: true,
        };
    },

    // --- Leads (Form Submissions) ---
    getLeads: async () => {
        await delay();
        return { data: [...currentState.leads].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    updateLeadStatus: async (id: string, updates: Partial<(typeof mockLeads)[0]>) => {
        await delay();
        const index = currentState.leads.findIndex(l => l.id === id);
        if (index === -1) return { error: { message: "Lead no encontrado" } };

        currentState.leads[index] = { ...currentState.leads[index], ...updates };
        saveState();
        return { error: null };
    },

    createLead: async (lead: Omit<(typeof mockLeads)[0], "id" | "created_at" | "status" | "contacted_at" | "contacted_by">) => {
        await delay();
        const newLead = {
            ...lead,
            id: `lead-${Date.now()}`,
            created_at: new Date().toISOString(),
            status: "nuevo",
            contacted_at: null,
            contacted_by: null,
        };
        currentState.leads.unshift(newLead);
        saveState();
        return { error: null };
    },

    // --- Developments ---
    getDevelopments: async () => {
        await delay();
        return { data: [...currentState.developments].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    createDevelopment: async (dev: Omit<(typeof mockDevelopments)[0], "id" | "created_at" | "updated_at">) => {
        await delay();
        const newDev = {
            ...dev,
            id: `dev-${Date.now()}`,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        currentState.developments.unshift(newDev);
        saveState();
        return { error: null };
    },

    updateDevelopment: async (id: string, updates: Partial<(typeof mockDevelopments)[0]>) => {
        await delay();
        const index = currentState.developments.findIndex(d => d.id === id);
        if (index === -1) return { error: { message: "Desarrollo no encontrado" } };

        currentState.developments[index] = { ...currentState.developments[index], ...updates, updated_at: new Date().toISOString() };
        saveState();
        return { error: null };
    },

    // --- Project Visibility ---
    getProjectVisibility: async () => {
        await delay();
        return { data: [...currentState.projectVisibility], error: null };
    },

    upsertProjectVisibility: async (slug: string, is_visible: boolean) => {
        await delay(150);
        const index = currentState.projectVisibility.findIndex(v => v.slug === slug);
        if (index === -1) {
            currentState.projectVisibility.push({ slug, is_visible });
        } else {
            currentState.projectVisibility[index].is_visible = is_visible;
        }
        saveState();
        return { error: null };
    },

    // --- Campaigns ---
    getCampaigns: async () => {
        await delay();
        return { data: [...currentState.campaigns].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    createCampaign: async (camp: Omit<(typeof mockCampaigns)[0], "id" | "created_at">) => {
        await delay();
        const newCamp = {
            ...camp,
            id: `camp-${Date.now()}`,
            created_at: new Date().toISOString(),
        };
        currentState.campaigns.unshift(newCamp);
        saveState();
        return { error: null };
    },

    updateCampaign: async (id: string, updates: Partial<(typeof mockCampaigns)[0]>) => {
        await delay();
        const index = currentState.campaigns.findIndex(c => c.id === id);
        if (index === -1) return { error: { message: "Campaña no encontrada" } };

        currentState.campaigns[index] = { ...currentState.campaigns[index], ...updates };
        saveState();
        return { error: null };
    },

    // --- Appointments ---
    getAppointments: async () => {
        await delay();
        return { data: [...currentState.appointments].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    createAppointment: async (app: Omit<(typeof mockAppointments)[0], "id" | "created_at">) => {
        await delay();
        const newApp = {
            ...app,
            id: `app-${Date.now()}`,
            created_at: new Date().toISOString(),
        };
        currentState.appointments.unshift(newApp);
        saveState();
        return { error: null };
    },

    updateAppointment: async (id: string, updates: Partial<(typeof mockAppointments)[0]>) => {
        await delay();
        const index = currentState.appointments.findIndex(a => a.id === id);
        if (index === -1) return { error: { message: "Cita no encontrada" } };

        currentState.appointments[index] = { ...currentState.appointments[index], ...updates };
        saveState();
        return { error: null };
    },

    // --- Visits ---
    getVisits: async () => {
        await delay();
        return { data: [...currentState.visits].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    createVisit: async (visit: Omit<(typeof mockVisits)[0], "id" | "created_at">) => {
        await delay();
        const newVisit = {
            ...visit,
            id: `visit-${Date.now()}`,
            created_at: new Date().toISOString(),
        };
        currentState.visits.unshift(newVisit);
        saveState();
        return { error: null };
    },

    updateVisit: async (id: string, updates: Partial<(typeof mockVisits)[0]>) => {
        await delay();
        const index = currentState.visits.findIndex(v => v.id === id);
        if (index === -1) return { error: { message: "Visita no encontrada" } };

        currentState.visits[index] = { ...currentState.visits[index], ...updates };
        saveState();
        return { error: null };
    },

    // --- Closings ---
    getClosings: async () => {
        await delay();
        return { data: [...currentState.closings].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), error: null };
    },

    createClosing: async (closing: Omit<(typeof mockClosings)[0], "id" | "created_at">) => {
        await delay();
        const newClosing = {
            ...closing,
            id: `closing-${Date.now()}`,
            created_at: new Date().toISOString(),
        };
        currentState.closings.unshift(newClosing);
        saveState();
        return { error: null };
    },

    updateClosing: async (id: string, updates: Partial<(typeof mockClosings)[0]>) => {
        await delay();
        const index = currentState.closings.findIndex(c => c.id === id);
        if (index === -1) return { error: { message: "Cierre no encontrado" } };

        currentState.closings[index] = { ...currentState.closings[index], ...updates };
        saveState();
        return { error: null };
    }
};
