"use client"
import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { TrendingUp, DollarSign, Users, Calendar } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

const monthlyData = [
  { month: "Jan", agendamentos: 65, receita: 5200 },
  { month: "Fev", agendamentos: 72, receita: 5760 },
  { month: "Mar", agendamentos: 88, receita: 7040 },
  { month: "Abr", agendamentos: 95, receita: 7600 },
  { month: "Mai", agendamentos: 110, receita: 8800 },
  { month: "Jun", agendamentos: 102, receita: 8160 },
]

const serviceData = [
  { name: "Corte", value: 42, color: "#7c3aed" },
  { name: "Barba", value: 28, color: "#2563eb" },
  { name: "Escova", value: 18, color: "#059669" },
  { name: "Coloracao", value: 12, color: "#d97706" },
]

export default function ReportsPage() {
  return (
    <>
      <Header title="Relatorios" subtitle="Analise de desempenho do seu negocio" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Total esse mes", value: formatCurrency(8800), icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Agendamentos", value: "110", icon: Calendar, color: "text-violet-600", bg: "bg-violet-50" },
            { label: "Clientes novos", value: "34", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Ticket medio", value: formatCurrency(80), icon: TrendingUp, color: "text-amber-600", bg: "bg-amber-50" },
          ].map((k, i) => (
            <motion.div key={k.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground">{k.label}</p>
                <div className={"p-2 rounded-lg " + k.bg}><k.icon className={"h-4 w-4 " + k.color} /></div>
              </div>
              <p className="text-2xl font-bold">{k.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card className="xl:col-span-2">
            <CardHeader><CardTitle className="text-base">Agendamentos por Mes</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={monthlyData} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="agendamentos" fill="#7c3aed" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Por Servico</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={serviceData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {serviceData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {serviceData.map(s => (
                  <div key={s.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ background: s.color }} />
                      <span>{s.name}</span>
                    </div>
                    <span className="font-medium">{s.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="xl:col-span-3">
            <CardHeader><CardTitle className="text-base">Receita Mensal</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: any) => [formatCurrency(v), "Receita"]} />
                  <Line type="monotone" dataKey="receita" stroke="#7c3aed" strokeWidth={3} dot={{ fill: "#7c3aed", r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
