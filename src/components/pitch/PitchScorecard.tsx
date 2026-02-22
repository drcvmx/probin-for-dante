import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const PitchScorecard = () => {
  const kpis = [
    { category: "Inversión", metric: "Gasto total en pauta", target: "—", actual: "—" },
    { category: "Inversión", metric: "ROI de campaña", target: "—", actual: "—" },
    { category: "Producción", metric: "UGC producidos", target: "—", actual: "—" },
    { category: "Producción", metric: "Creativos aprobados", target: "—", actual: "—" },
    { category: "Producción", metric: "Landings activas", target: "—", actual: "—" },
    { category: "Resultados", metric: "Leads generados", target: "—", actual: "—" },
    { category: "Resultados", metric: "Leads calificados", target: "—", actual: "—" },
    { category: "Resultados", metric: "Citas agendadas", target: "—", actual: "—" },
    { category: "Resultados", metric: "Cierres del mes", target: "—", actual: "—" },
  ];

  return (
    <section 
      id="pitch-slide-8"
      className="py-20 bg-white"
    >
      <div className="container-custom px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl font-light mb-4"
              style={{ color: `hsl(${project.theme.primary})` }}
            >
              Scorecard <span className="italic">Mensual</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Tablero de indicadores para seguimiento de objetivos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="rounded-2xl overflow-hidden"
            style={{ backgroundColor: `hsl(${project.theme.primary})` }}
          >
            <Table>
              <TableHeader>
                <TableRow 
                  className="hover:bg-transparent border-0"
                  style={{ backgroundColor: `hsl(${project.theme.accent} / 0.2)` }}
                >
                  <TableHead 
                    className="font-light text-sm"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    Categoría
                  </TableHead>
                  <TableHead 
                    className="font-light text-sm"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    Métrica
                  </TableHead>
                  <TableHead 
                    className="font-light text-sm text-center"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    Meta
                  </TableHead>
                  <TableHead 
                    className="font-light text-sm text-center"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    Real
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {kpis.map((kpi, index) => (
                  <TableRow 
                    key={index} 
                    className="border-0 hover:bg-transparent"
                    style={{ 
                      backgroundColor: index % 2 === 0 
                        ? `hsl(${project.theme.accent} / 0.1)` 
                        : 'transparent' 
                    }}
                  >
                    <TableCell 
                      className="text-sm font-light"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {kpi.category}
                    </TableCell>
                    <TableCell 
                      className="text-sm opacity-90"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {kpi.metric}
                    </TableCell>
                    <TableCell 
                      className="text-center font-mono text-sm opacity-70"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {kpi.target}
                    </TableCell>
                    <TableCell 
                      className="text-center font-mono text-sm opacity-70"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {kpi.actual}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-8 text-center text-sm text-gray-500"
          >
            Valores a definir en conjunto con el equipo durante la implementación.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default PitchScorecard;
