"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Plus, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Modal } from "@/components/ui/modal"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Header } from "@/components/layout/header"
import { formatDate, formatCurrency, STATUS_LABELS } from "@/lib/utils"
import { toast } from "sonner"

const mockData = [
  { id: "1", client_name: "Ana Silva", client_email: "ana@email.com", client_phone: "(11) 9999-0001", service_name: "Corte de Cabelo", booking_date: "2025-05-26", booking_time: "09:00", status: "confirmed", price: 80, duration_minutes: 60 },
  { id: "2", client_name: "João Santos", client_email: "joao@email.com", client_phone: "(11) 9999-0002", service_name: "Barba", booking_date: "2025-05-26", booking_time: "10:00", status: "pending", price: 45, duration_minutes: 30 },
  { id: "3", client_name: "Maria Costa", client_email: "maria@email.com", client_phone: "(11) 9999-0003", service_name: "Manicure", booking_date: "2025-05-26", booking_time: "11:00", status: "cancelled", price: 40, duration_minutes: 60 },
  { id: "4", client_name: "Pedro Lima", client_email: "pedro@email.com", client_phone: "(11) 9999-0004", service_name: "Coloração", booking_date: "2025-05-26", booking_time: "14:00", status: "confirmed", price: 150, duration_minutes: 120 },
  { id: "5", client_name: "Carla Souza", client_email: "carla@email.com", client_phone: "(11) 9999-0005", service_name: "Escova", booking_date: "2025-05-27", booking_time: "09:30", status: "pending", price: 60, duration_minutes: 45 },
  { id: "6", client_name: "Rafael Nunes", client_email: "rafael@email.com", client_phone: "(11) 9999-0006", service_name: "Corte de Cabelo", booking_date: "2025-05-27", booking_time: "11:00", status: "completed", price: 80, duration_minutes: 60 },
]

export default function BookingsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [selected, setSelected] = useState<any>(null)
  const [form, setForm] = useState({ client_name: "", client_email: "", client_phone: "", service_name: "", booking_date: "", booking_time: "", notes: "" })

  const filtered = mockData.filter(b =>
    (b.client_name.toLowerCase().includes(search.toLowerCase()) || b.service_name.toLowerCase().includes(search.toLowerCase())) &&
    (statusFilter ? b.status === statusFilter : true)
  )

  const handleNew = () => {
    setSelected(null)
    setForm({ client_name: "", client_email: "", client_phone: "", service_name: "", booking_date: "", booking_time: "", notes: "" })
    setShowModal(true)
  }

  const handleEdit = (b: any) => {
    setSelected(b)
    setForm({ ...b })
    setShowModal(true)
  }

  const handleSave = () => {
    toast.success(selected ? "Agendamento atualizado!" : "Agendamento criado!")
    setShowModal(false)
  }

  return (
    <>
      <Header title="Agendamentos" subtitle="Gerencie todos os horários" />
      <div className="p-6 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-1 max-w-xl">
            <Input
              placeholder="Buscar cliente ou serviço..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
            <Select
              options={[
                { value: "confirmed", label: "Confirmados" },
                { value: "pending", label: "Pendentes" },
                { value: "cancelled", label: "Cancelados" },
                { value: "completed", label: "Concluídos" },
              ]}
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              placeholder="Todos os status"
              className="max-w-[180px]"
            />
          </div>
          <Button variant="gradient" onClick={handleNew} className="gap-2 shrink-0">
            <Plus className="h-4 w-4" /> Novo Agendamento
          </Button>
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Cliente</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Serviço</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Data</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Horário</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Valor</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b, i) => (
                    <motion.tr
                      key={b.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-sm">{b.client_name}</p>
                          <p className="text-xs text-muted-foreground">{b.client_email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">{b.service_name}</td>
                      <td className="px-4 py-3 text-sm">{formatDate(b.booking_date)}</td>
                      <td className="px-4 py-3 text-sm font-medium">{b.booking_time}</td>
                      <td className="px-4 py-3">
                        <Badge status={b.status}>{STATUS_LABELS[b.status]}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-emerald-600">{formatCurrency(b.price)}</td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(b)}>Editar</Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Modal
          open={showModal}
          onClose={() => setShowModal(false)}
          title={selected ? "Editar Agendamento" : "Novo Agendamento"}
          size="lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nome do Cliente" value={form.client_name} onChange={e => setForm(f => ({ ...f, client_name: e.target.value }))} placeholder="Nome completo" />
            <Input label="Email" type="email" value={form.client_email} onChange={e => setForm(f => ({ ...f, client_email: e.target.value }))} placeholder="email@exemplo.com" />
            <Input label="Telefone" value={form.client_phone} onChange={e => setForm(f => ({ ...f, client_phone: e.target.value }))} placeholder="(11) 99999-0000" />
            <Input label="Serviço" value={form.service_name} onChange={e => setForm(f => ({ ...f, service_name: e.target.value }))} placeholder="Nome do serviço" />
            <Input label="Data" type="date" value={form.booking_date} onChange={e => setForm(f => ({ ...f, booking_date: e.target.value }))} />
            <Input label="Horário" type="time" value={form.booking_time} onChange={e => setForm(f => ({ ...f, booking_time: e.target.value }))} />
            <div className="md:col-span-2">
              <Textarea label="Observações" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Notas adicionais..." />
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button variant="gradient" onClick={handleSave}>Salvar Agendamento</Button>
          </div>
        </Modal>
      </div>
    </>
  )
}
