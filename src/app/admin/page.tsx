"use client"
import { motion } from "framer-motion"
import { StatsCard } from "@/components/ui/stats-card"
import { Users, DollarSign, Building2, TrendingUp, Shield, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency, PLAN_LABELS } from "@/lib/utils"
import Link from "next/link"

const pendingTenants = [
  { id: "1", name: "Salão Beleza Total", owner_name: "Fernanda Lima", plan_type: "subscriber", created_date: "2025-05-25", payment_reference: "PIX-001" },
  { id: "2", name: "Studio Fitness Pro", owner_name: "Roberto Alves", plan_type: "custom", created_date: "2025-05-24", payment_reference: "PIX-002" },
  { id: "3", name: "Clínica Dra. Ana", owner_name: "Ana Rodrigues", plan_type: "subscriber", created_date: "2025-05-23", payment_reference: "PIX-003" },
]

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <h1 className="text-2xl font-bold">Painel Administrativo</h1>
        </div>
        <p className="text-muted-foreground ml-11">Controle total da plataforma AgendaI</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Clientes Ativos" value={47} subtitle="total na plataforma" icon={Users} color="violet" trend={{ value: 12, label: "este mês" }} index={0} />
        <StatsCard title="Receita Mensal" value={formatCurrency(14380)} icon={DollarSign} color="emerald" trend={{ value: 8, label: "vs mês anterior" }} index={1} />
        <StatsCard title="Empresas Cadastradas" value={183} icon={Building2} color="blue" index={2} />
        <StatsCard title="Pendentes Aprovação" value={3} subtitle="aguardando pagamento" icon={Clock} color="amber" index={3} />
      </div>

      {/* Pendentes */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Aguardando Aprovação</CardTitle>
            <p className="text-sm text-muted-foreground mt-0.5">Clientes que realizaram pagamento e aguardam liberação</p>
          </div>
          <Link href="/admin/tenants">
            <Button variant="outline" size="sm">Ver todos</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pendingTenants.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 flex items-center justify-center font-bold text-violet-600">
                  {t.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.owner_name} · Ref: {t.payment_reference}</p>
                </div>
                <Badge variant={t.plan_type === "custom" ? "default" : "secondary"}>
                  {PLAN_LABELS[t.plan_type]}
                </Badge>
                <div className="flex gap-2">
                  <Button size="sm" variant="gradient" onClick={() => {}}>Aprovar</Button>
                  <Button size="sm" variant="outline">Ver</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Por Plano</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Assinante", count: 38, revenue: 3686, color: "bg-violet-500" },
              { label: "White Label", count: 9, revenue: 10710, color: "bg-indigo-500" },
            ].map(p => (
              <div key={p.label}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${p.color}`} />
                    <span className="text-sm">{p.label}</span>
                  </div>
                  <span className="text-sm font-medium">{p.count} clientes · {formatCurrency(p.revenue)}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${p.color}`} style={{ width: `${(p.revenue / 14380) * 100}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/admin/tenants">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Users className="h-4 w-4" /> Gerenciar Clientes
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start gap-2">
              <DollarSign className="h-4 w-4" /> Ver Pagamentos
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <TrendingUp className="h-4 w-4" /> Relatório Mensal
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
