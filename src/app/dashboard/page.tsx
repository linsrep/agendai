"use client"
import { motion } from "framer-motion"
import { StatsCard } from "@/components/ui/stats-card"
import { Calendar, Users, DollarSign, TrendingUp, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate, formatCurrency, STATUS_LABELS } from "@/lib/utils"

const mockBookings = [
  { id: "1", client_name: "Ana Silva", service_name: "Corte de Cabelo", booking_date: "2025-05-26", booking_time: "09:00", status: "confirmed", price: 80 },
  { id: "2", client_name: "João Santos", service_name: "Barba", booking_date: "2025-05-26", booking_time: "10:00", status: "pending", price: 45 },
  { id: "3", client_name: "Maria Costa", service_name: "Manicure", booking_date: "2025-05-26", booking_time: "11:00", status: "cancelled", price: 40 },
  { id: "4", client_name: "Pedro Lima", service_name: "Coloração", booking_date: "2025-05-26", booking_time: "14:00", status: "confirmed", price: 150 },
  { id: "5", client_name: "Carla Souza", service_name: "Escova", booking_date: "2025-05-27", booking_time: "09:30", status: "pending", price: 60 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Bom dia! 👋</h1>
        <p className="text-muted-foreground">Aqui está o resumo de hoje.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Agendamentos Hoje" value={12} subtitle="4 pendentes" icon={Calendar} color="violet" trend={{ value: 8, label: "vs ontem" }} index={0} />
        <StatsCard title="Clientes Ativos" value={248} subtitle="este mês" icon={Users} color="blue" trend={{ value: 12, label: "vs mês anterior" }} index={1} />
        <StatsCard title="Receita do Dia" value={formatCurrency(1840)} icon={DollarSign} color="emerald" trend={{ value: 5, label: "vs ontem" }} index={2} />
        <StatsCard title="Taxa de Conclusão" value="94%" icon={TrendingUp} color="amber" trend={{ value: 2, label: "este mês" }} index={3} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Próximos agendamentos */}
        <div className="xl:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base">Agendamentos de Hoje</CardTitle>
              <span className="text-xs text-muted-foreground">{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockBookings.slice(0, 5).map((b, i) => (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 text-center">
                      <p className="text-sm font-semibold">{b.booking_time}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{b.client_name}</p>
                      <p className="text-xs text-muted-foreground">{b.service_name}</p>
                    </div>
                    <Badge status={b.status}>{STATUS_LABELS[b.status]}</Badge>
                    <span className="text-sm font-medium text-emerald-600">{formatCurrency(b.price)}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status do dia */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Status Hoje</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Confirmados", value: 7, icon: CheckCircle2, color: "text-emerald-500" },
                { label: "Pendentes", value: 4, icon: AlertCircle, color: "text-amber-500" },
                { label: "Cancelados", value: 1, icon: XCircle, color: "text-red-500" },
                { label: "Em andamento", value: 2, icon: Clock, color: "text-blue-500" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <s.icon className={`h-4 w-4 ${s.color}`} />
                    <span className="text-sm">{s.label}</span>
                  </div>
                  <span className="font-semibold">{s.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Próximo Horário Livre</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-2">
                <p className="text-3xl font-bold text-violet-600">15:30</p>
                <p className="text-sm text-muted-foreground mt-1">1h disponível</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
