import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarClock,
  Gavel,
  Handshake,
  LayoutDashboard,
  LogOut,
  Megaphone,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";
import LeadCard from "@/components/dashboard/LeadCard";
import DevelopmentsPanel from "@/components/dashboard/developments/DevelopmentsPanel";
import CampaignsPanel from "@/components/dashboard/campaigns/CampaignsPanel";
import AppointmentsPanel from "@/components/dashboard/appointments/AppointmentsPanel";
import VisitsPanel from "@/components/dashboard/visits/VisitsPanel";
import ClosingsPanel from "@/components/dashboard/closings/ClosingsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ModuleCard from "@/components/dashboard/ModuleCard";

interface FormSubmission {
  id: string;
  created_at: string;
  form_source: string;
  name: string;
  last_name: string | null;
  email: string;
  phone: string;
  message: string | null;
  apartment_interest: string | null;
  status: string;
  contacted_at: string | null;
  contacted_by: string | null;
}

const projectNames: Record<string, string> = {
  "home": "Página Principal",
  "belgica": "Bélgica 1122",
  "chapultepec": "Punto Chapultepec",
  "emperadores": "Emperadores 45A",
  "niua": "NIUA",
  "pirineos": "Pirineos 19",
  "unico-privee": "Único Privée"
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [roles, setRoles] = useState({
    admin: false,
    moderator: false,
    proyectos: false,
    creativo: false,
    perfilamiento: false,
    visitas: false,
    legal: false,
    dueno: false,
  });
  const [activeTab, setActiveTab] = useState<
    "leads" | "desarrollos" | "campanas" | "citas" | "visitas" | "cierres"
  >(
    "leads",
  );

  useEffect(() => {
    checkAuth();
    fetchSubmissions();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await mockDb.getSession();
    if (!session) {
      navigate("/login");
      return;
    }

    const nextRoles = await mockDb.getRoles();

    setRoles(nextRoles as any);

    const isAuthorized = Object.values(nextRoles).some(Boolean);
    if (!isAuthorized) {
      toast({
        variant: "destructive",
        title: "Acceso restringido",
        description: "Este panel es solo para usuarios autorizados.",
      });
      await mockDb.signOut();
      navigate("/login");
    }
  };

  const visibleModules = useMemo(() => {
    const isAll = roles.admin || roles.moderator;
    return {
      leads: isAll || roles.perfilamiento || roles.visitas || roles.legal || roles.creativo || roles.proyectos || roles.dueno,
      desarrollos: isAll || roles.proyectos,
      campanas: isAll || roles.creativo,
      citas: isAll || roles.perfilamiento,
      visitas: isAll || roles.visitas,
      cierres: isAll || roles.legal,
      dueno: roles.dueno,
    };
  }, [roles]);

  useEffect(() => {
    // Ensure the active tab is always accessible
    if (activeTab === "desarrollos" && !visibleModules.desarrollos) setActiveTab("leads");
    if (activeTab === "campanas" && !visibleModules.campanas) setActiveTab("leads");
    if (activeTab === "citas" && !visibleModules.citas) setActiveTab("leads");
    if (activeTab === "visitas" && !visibleModules.visitas) setActiveTab("leads");
    if (activeTab === "cierres" && !visibleModules.cierres) setActiveTab("leads");
  }, [activeTab, visibleModules]);

  const fetchSubmissions = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await mockDb.getLeads();

      if (error) throw error;
      setSubmissions((data as any[]) || []);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron cargar los leads.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const { data: { session } } = await mockDb.getSession();
      const updateData: { status: string; contacted_at?: string; contacted_by?: string } = {
        status: newStatus,
      };

      if (newStatus === "contactado") {
        updateData.contacted_at = new Date().toISOString();
        updateData.contacted_by = session?.user?.id;
      }

      const { error } = await mockDb.updateLeadStatus(id, updateData as any);

      if (error) throw error;

      setSubmissions(prev =>
        prev.map(s => s.id === id ? { ...s, ...updateData } : s)
      );

      toast({
        title: "Estado actualizado",
        description: newStatus === "contactado" ? "Lead marcado como contactado" : "Lead marcado como nuevo",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar el estado.",
      });
    }
  };

  const handleLogout = async () => {
    await mockDb.signOut();
    navigate("/login");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-MX", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const filteredSubmissions = submissions.filter(s => {
    const matchesSource = selectedSource === "all" || s.form_source === selectedSource;
    const matchesStatus = selectedStatus === "all" || s.status === selectedStatus;
    return matchesSource && matchesStatus;
  });

  const getSubmissionsBySource = (source: string) =>
    submissions.filter(s => s.form_source === source);

  const getSubmissionsByStatus = (status: string) =>
    submissions.filter(s => s.status === status);

  const newCount = getSubmissionsByStatus("nuevo").length;
  const contactedCount = getSubmissionsByStatus("contactado").length;

  return (
    <div className="min-h-screen bg-secondary">
      {/* Hero Header - Inspired by HeroSection */}
      <header className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />

        <div className="relative z-10 container-custom section-padding !py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2"
            >
              <img src={logo} alt="Probin" className="h-10 mb-4" />
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                {activeTab === "leads"
                  ? "Panel de Leads"
                  : activeTab === "desarrollos"
                    ? "Panel de Desarrollos"
                    : activeTab === "campanas"
                      ? "Panel de Campañas"
                      : activeTab === "citas"
                        ? "Panel de Citas"
                        : activeTab === "visitas"
                          ? "Panel de Visitas"
                          : "Panel de Cierres"}
              </h1>
              <p className="text-white/70 text-lg">
                {activeTab === "leads"
                  ? "Gestiona todos los contactos de tus desarrollos"
                  : activeTab === "desarrollos"
                    ? "Registra desarrollos, materiales y estados"
                    : activeTab === "campanas"
                      ? "Crea campañas ligadas a un desarrollo y da seguimiento por fases"
                      : activeTab === "citas"
                        ? "Agenda y da seguimiento a citas (perfilamiento)"
                        : activeTab === "visitas"
                          ? "Pipeline de visitas por lead con próxima acción"
                          : "Anticipo, checklist legal, documentos y estatus de escritura"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              {activeTab === "leads" ? (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={fetchSubmissions}
                  disabled={isLoading}
                  className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/15 backdrop-blur-sm"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                  Actualizar
                </Button>
              ) : null}
              <Button
                variant="ghost"
                size="lg"
                onClick={handleLogout}
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Salir
              </Button>
            </motion.div>
          </div>

          {/* Stats Cards - Leads */}
          {activeTab === "leads" && visibleModules.leads ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mt-10">
              {Object.entries(projectNames).map(([key, name], index) => {
                const count = getSubmissionsBySource(key).length;
                const isSelected = selectedSource === key;
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                    onClick={() => setSelectedSource(key)}
                    className={`
                      group relative overflow-hidden rounded-xl cursor-pointer 
                      transition-all duration-300 hover:scale-105 hover:-translate-y-1
                      ${isSelected
                        ? "bg-primary-foreground/15 shadow-lg ring-2 ring-primary-foreground/20"
                        : "bg-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/15"
                      }
                    `}
                  >
                    <div className="p-4">
                      <p className={`text-xs truncate mb-1 ${isSelected ? "text-primary-foreground/80" : "text-primary-foreground/60"}`}>
                        {name}
                      </p>
                      <p className={`text-3xl font-bold ${isSelected ? "text-primary-foreground" : "text-primary-foreground"}`}>
                        {count}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : null}
        </div>
      </header>

      <main className="container-custom section-padding !py-10">
        {/* Module cards */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <LayoutDashboard className="h-4 w-4" />
            <span>Módulos</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <ModuleCard
              title="Leads"
              description="Contactos y estatus"
              icon={UsersRound}
              onClick={visibleModules.leads ? () => setActiveTab("leads") : undefined}
              disabled={!visibleModules.leads}
              active={activeTab === "leads"}
            />
            <ModuleCard
              title="Proyectos"
              description="Desarrollos y materiales"
              icon={Handshake}
              onClick={visibleModules.desarrollos ? () => setActiveTab("desarrollos") : undefined}
              disabled={!visibleModules.desarrollos}
              active={activeTab === "desarrollos"}
            />
            <ModuleCard
              title="Creativo"
              description="Campañas y timeline"
              icon={Megaphone}
              onClick={visibleModules.campanas ? () => setActiveTab("campanas") : undefined}
              disabled={!visibleModules.campanas}
              active={activeTab === "campanas"}
            />
            <ModuleCard
              title="Perfilamiento"
              description="Citas y seguimiento"
              icon={CalendarClock}
              onClick={visibleModules.citas ? () => setActiveTab("citas") : undefined}
              disabled={!visibleModules.citas}
              active={activeTab === "citas"}
            />
            <ModuleCard
              title="Visitas"
              description="Pipeline y próxima acción"
              icon={UsersRound}
              onClick={visibleModules.visitas ? () => setActiveTab("visitas") : undefined}
              disabled={!visibleModules.visitas}
              active={activeTab === "visitas"}
            />
            <ModuleCard
              title="Legal"
              description="Cierres y documentación"
              icon={Gavel}
              onClick={visibleModules.cierres ? () => setActiveTab("cierres") : undefined}
              disabled={!visibleModules.cierres}
              active={activeTab === "cierres"}
            />
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <div className="flex items-center justify-between gap-3 mb-8">
            <TabsList>
              {visibleModules.leads ? <TabsTrigger value="leads">Leads</TabsTrigger> : null}
              {visibleModules.desarrollos ? (
                <TabsTrigger value="desarrollos">Desarrollos</TabsTrigger>
              ) : null}
              {visibleModules.campanas ? <TabsTrigger value="campanas">Campañas</TabsTrigger> : null}
              {visibleModules.citas ? <TabsTrigger value="citas">Citas</TabsTrigger> : null}
              {visibleModules.visitas ? <TabsTrigger value="visitas">Visitas</TabsTrigger> : null}
              {visibleModules.cierres ? <TabsTrigger value="cierres">Cierres</TabsTrigger> : null}
            </TabsList>
          </div>

          <TabsContent value="leads" className="mt-0">
            {/* Status Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-wrap gap-2 sm:gap-3 mb-6"
            >
              <Button
                variant={selectedStatus === "all" ? "default" : "outline"}
                size="default"
                onClick={() => setSelectedStatus("all")}
                className="rounded-full text-sm sm:text-base px-3 sm:px-4"
              >
                Todos ({submissions.length})
              </Button>
              <Button
                variant={selectedStatus === "nuevo" ? "default" : "outline"}
                size="default"
                onClick={() => setSelectedStatus("nuevo")}
                className="rounded-full text-sm sm:text-base px-3 sm:px-4"
              >
                <span className="w-2 h-2 rounded-full bg-primary mr-1.5 sm:mr-2 animate-pulse" />
                Nuevos ({newCount})
              </Button>
              <Button
                variant={selectedStatus === "contactado" ? "default" : "outline"}
                size="default"
                onClick={() => setSelectedStatus("contactado")}
                className="rounded-full text-sm sm:text-base px-3 sm:px-4"
              >
                Contactados ({contactedCount})
              </Button>
            </motion.div>

            {/* Source Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="flex gap-2 mb-8 overflow-x-auto pb-2"
            >
              <Button
                variant={selectedSource === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSource("all")}
                className="rounded-full"
              >
                Todos los proyectos
              </Button>
              {Object.entries(projectNames).map(([key, name]) => (
                <Button
                  key={key}
                  variant={selectedSource === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSource(key)}
                  className="rounded-full whitespace-nowrap"
                >
                  {name} ({getSubmissionsBySource(key).length})
                </Button>
              ))}
            </motion.div>

            {/* Section Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mb-8"
            >
              <h2 className="title-section text-foreground">
                {selectedSource === "all" ? "TODOS LOS LEADS" : projectNames[selectedSource]?.toUpperCase()}
              </h2>
              <p className="text-muted-foreground text-lg mt-2">
                {filteredSubmissions.length} {filteredSubmissions.length === 1 ? 'contacto registrado' : 'contactos registrados'}
              </p>
            </motion.div>

            {/* Submissions Grid */}
            {isLoading ? (
              <div className="text-center py-20">
                <RefreshCw className="w-10 h-10 animate-spin mx-auto text-primary" />
                <p className="mt-6 text-muted-foreground text-lg">Cargando leads...</p>
              </div>
            ) : filteredSubmissions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-card rounded-2xl shadow-card"
              >
                <UsersRound className="w-16 h-16 mx-auto text-muted-foreground/50 mb-6" />
                <p className="text-muted-foreground text-xl">No hay leads para mostrar</p>
                <p className="text-muted-foreground/70 mt-2">Los nuevos contactos aparecerán aquí</p>
              </motion.div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSubmissions.map((submission, index) => (
                  <LeadCard
                    key={submission.id}
                    submission={submission}
                    index={index}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {visibleModules.desarrollos ? (
            <TabsContent value="desarrollos" className="mt-0">
              <DevelopmentsPanel />
            </TabsContent>
          ) : null}

          {visibleModules.campanas ? (
            <TabsContent value="campanas" className="mt-0">
              <CampaignsPanel />
            </TabsContent>
          ) : null}

          {visibleModules.citas ? (
            <TabsContent value="citas" className="mt-0">
              <AppointmentsPanel />
            </TabsContent>
          ) : null}

          {visibleModules.visitas ? (
            <TabsContent value="visitas" className="mt-0">
              <VisitsPanel />
            </TabsContent>
          ) : null}

          {visibleModules.cierres ? (
            <TabsContent value="cierres" className="mt-0">
              <ClosingsPanel />
            </TabsContent>
          ) : null}
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
