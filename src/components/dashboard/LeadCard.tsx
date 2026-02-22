import { motion } from "framer-motion";
import { User, Mail, Phone, MessageSquare, Calendar, Building2, MapPin, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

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

interface LeadCardProps {
  submission: FormSubmission;
  index: number;
  onStatusChange: (id: string, newStatus: string) => void;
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

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

// Status Badge Component
const StatusBadge = ({ status, onToggle }: { status: string; onToggle: () => void }) => {
  const isNew = status === "nuevo";
  
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={onToggle}
      className={`
        rounded-full text-xs font-medium transition-all
        ${isNew 
          ? "bg-green-500/10 border-green-500 text-green-600 hover:bg-green-500 hover:text-white" 
          : "bg-gray-500/10 border-gray-400 text-gray-600 hover:bg-gray-500 hover:text-white"
        }
      `}
    >
      {isNew ? (
        <>
          <Clock className="w-3 h-3 mr-1" />
          Nuevo
        </>
      ) : (
        <>
          <Check className="w-3 h-3 mr-1" />
          Contactado
        </>
      )}
    </Button>
  );
};

// Home/CTA Style Card - Primary brand colors
const HomeCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-2xl shadow-lg"
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header */}
    <div className="bg-primary p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-primary-foreground/80" />
          <span className="text-primary-foreground font-semibold text-sm">
            {projectNames[submission.form_source]}
          </span>
        </div>
        <div className="flex items-center gap-1 text-primary-foreground/60 text-xs">
          <Calendar size={12} />
          <span>{formatDate(submission.created_at)}</span>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="bg-background p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-bold text-foreground text-lg">
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-2">
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div className="bg-muted rounded-lg p-3">
          <div className="flex items-start gap-2">
            <MessageSquare className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground/80 line-clamp-3">{submission.message}</p>
          </div>
        </div>
      )}

      {submission.apartment_interest && (
        <div className="flex items-center gap-2 text-sm">
          <Building2 className="w-4 h-4 text-primary" />
          <span className="text-foreground font-medium">{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// Bélgica Style Card - Art Deco with Orange accent
const BelgicaCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-xl shadow-lg bg-gray-50"
    style={{ fontFamily: "'Josefin Sans', sans-serif" }}
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header with Art Deco line */}
    <div 
      className="p-5 relative"
      style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="flex items-center justify-between">
        <span className="text-white font-light tracking-[0.2em] text-sm uppercase">
          {projectNames[submission.form_source]}
        </span>
        <span className="text-white/70 text-xs tracking-wider">
          {formatDate(submission.created_at)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
          >
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium text-gray-800 text-lg tracking-wide">
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-3 border-l-2 pl-4" style={{ borderColor: "hsl(25, 85%, 52%)" }}>
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[hsl(25,85%,52%)] transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[hsl(25,85%,52%)] transition-colors"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 italic line-clamp-3">"{submission.message}"</p>
        </div>
      )}

      {submission.apartment_interest && (
        <div 
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm text-white"
          style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span className="font-light tracking-wide">{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// Chapultepec Style Card - Nordic minimal with blue
const ChapultepecCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-2xl shadow-lg bg-white"
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header */}
    <div 
      className="p-5"
      style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-white font-light text-sm">
          {projectNames[submission.form_source]}
        </span>
        <span className="text-white/60 text-xs">
          {formatDate(submission.created_at)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
          >
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium text-lg" style={{ color: "hsl(220, 35%, 30%)" }}>
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-3">
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[hsl(220,35%,30%)] transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[hsl(220,35%,30%)] transition-colors"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-sm text-gray-600 line-clamp-3">{submission.message}</p>
        </div>
      )}

      {submission.apartment_interest && (
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white"
          style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// Emperadores/Pirineos Style Card - Dark with lime accents
const DarkLimeCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-lime-500/20"
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header */}
    <div className="p-5 border-b border-lime-500/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
          <span className="text-lime-400 font-bold text-sm">
            {projectNames[submission.form_source]}
          </span>
        </div>
        <span className="text-white/40 text-xs">
          {formatDate(submission.created_at)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-lime-500/10 flex items-center justify-center">
            <User className="w-5 h-5 text-lime-400" />
          </div>
          <div>
            <p className="font-bold text-white text-lg">
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-3">
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-white/60 hover:text-lime-400 transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-lime-400 hover:text-lime-300 transition-colors font-medium"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div className="bg-black rounded-xl p-4 border border-lime-500/20">
          <p className="text-sm text-white/70 line-clamp-3">{submission.message}</p>
        </div>
      )}

      {submission.apartment_interest && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-lime-500 text-black text-sm font-bold">
          <Building2 className="w-3.5 h-3.5" />
          <span>{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// NIUA Style Card - Warm teal with modern feel
const NiuaCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-2xl shadow-lg"
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header */}
    <div 
      className="p-5"
      style={{ backgroundColor: "hsl(174, 42%, 35%)" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-white font-bold text-sm tracking-wide">
          {projectNames[submission.form_source]}
        </span>
        <span className="text-white/60 text-xs">
          {formatDate(submission.created_at)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="bg-white p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "hsl(174, 42%, 35%)" }}
          >
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg">
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-2">
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[hsl(174,42%,35%)] transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[hsl(174,42%,35%)] transition-colors"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div 
          className="rounded-lg p-4"
          style={{ backgroundColor: "hsl(174, 42%, 35%, 0.08)" }}
        >
          <p className="text-sm text-gray-700 line-clamp-3">{submission.message}</p>
        </div>
      )}

      {submission.apartment_interest && (
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white"
          style={{ backgroundColor: "hsl(174, 42%, 35%)" }}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// Único Privée Style Card - Elegant and luxurious
const UnicoPriveeCard = ({ submission, index, onStatusChange }: LeadCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.5 }}
    className="group relative overflow-hidden rounded-xl shadow-lg bg-white border border-gray-100"
  >
    {/* Status indicator */}
    {submission.status === "nuevo" && (
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 animate-pulse z-10" />
    )}
    
    {/* Header */}
    <div 
      className="p-5"
      style={{ backgroundColor: "hsl(210, 20%, 25%)" }}
    >
      <div className="flex items-center justify-between">
        <span 
          className="font-light italic tracking-wide text-sm"
          style={{ color: "hsl(38, 60%, 70%)" }}
        >
          {projectNames[submission.form_source]}
        </span>
        <span className="text-white/50 text-xs">
          {formatDate(submission.created_at)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "hsl(210, 20%, 25%)" }}
          >
            <User className="w-5 h-5" style={{ color: "hsl(38, 60%, 70%)" }} />
          </div>
          <div>
            <p 
              className="font-light text-lg"
              style={{ color: "hsl(210, 20%, 25%)" }}
            >
              {submission.name} {submission.last_name || ""}
            </p>
          </div>
        </div>
        <StatusBadge 
          status={submission.status} 
          onToggle={() => onStatusChange(submission.id, submission.status === "nuevo" ? "contactado" : "nuevo")} 
        />
      </div>

      <div className="space-y-2">
        <a 
          href={`mailto:${submission.email}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[hsl(210,20%,25%)] transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{submission.email}</span>
        </a>
        <a 
          href={`tel:${submission.phone}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[hsl(210,20%,25%)] transition-colors"
        >
          <Phone className="w-4 h-4" />
          {submission.phone}
        </a>
      </div>

      {submission.message && (
        <div className="bg-gray-50 rounded-lg p-4 border-l-2" style={{ borderColor: "hsl(38, 60%, 70%)" }}>
          <p className="text-sm text-gray-600 line-clamp-3">{submission.message}</p>
        </div>
      )}

      {submission.apartment_interest && (
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
          style={{ 
            backgroundColor: "hsl(210, 20%, 25%)",
            color: "hsl(38, 60%, 70%)"
          }}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{submission.apartment_interest}</span>
        </div>
      )}
    </div>
  </motion.div>
);

// Main LeadCard component that selects the appropriate style
const LeadCard = ({ submission, index, onStatusChange }: LeadCardProps) => {
  switch (submission.form_source) {
    case "home":
      return <HomeCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    case "belgica":
      return <BelgicaCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    case "chapultepec":
      return <ChapultepecCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    case "emperadores":
    case "pirineos":
      return <DarkLimeCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    case "niua":
      return <NiuaCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    case "unico-privee":
      return <UnicoPriveeCard submission={submission} index={index} onStatusChange={onStatusChange} />;
    default:
      return <HomeCard submission={submission} index={index} onStatusChange={onStatusChange} />;
  }
};

export default LeadCard;
