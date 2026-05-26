"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Building2, MapPin, Phone, Globe, Edit2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Modal } from "@/components/ui/modal"
import { Header } from "@/components/layout/header"
import { Select } from "@/components/ui/select"
import { generateSlug, WEEKDAYS } from "@/lib/utils"
import { toast } from "sonner"

const mockCompanies = [
  { id: "1", name: "Salão Principal", slug: "salao-principal", city: "São Paulo", phone: "(11) 9999-0001", email: "contato@salao.com", is_active: true, working_days: ["monday", "tuesday", "wednesday", "thursday", "friday"], working_hours_start: "09:00", working_hours_end: "18:00" },
  { id: "2", name: "Filial Centro", slug: "filial-centro", city: "São Paulo", phone: "(11) 9999-0002", email: "centro@salao.com", is_active: true, working_days: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"], working_hours_start: "08:00", working_hours_end: "20:00" },
]

export default function CompaniesPage() {
  const [companies, setCompanies] = useState(mockCompanies)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", description: "", working_hours_start: "09:00", working_hours_end: "18:00" })

  const handleNew = () => {
    setEditing(null)
    setForm({ name: "", email: "", phone: "", address: "", city: "", description: "", working_hours_start: "09:00", working_hours_end: "18:00" })
    setShowModal(true)
  }

  const handleEdit = (c: any) => {
    setEditing(c)
    setForm({ ...c })
    setShowModal(true)
  }

  const handleSave = () => {
    if (editing) {
      setCompanies(prev => prev.map(c => c.id === editing.id ? { ...c, ...form } : c))
      toast.success("Empresa atualizada!")
    } else {
      setCompanies(prev => [...prev, { ...form, id: Date.now().toString(), slug: generateSlug(form.name), is_active: true, working_days: ["monday","tuesday","wednesday","thursday","friday"] }])
      toast.success("Empresa criada!")
    }
    setShowModal(false)
  }

  return (
    <>
      <Header title="Empresas" subtitle="Gerencie suas empresas de agendamento" />
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">{companies.length} empresa(s) cadastrada(s)</p>
          <Button variant="gradient" onClick={handleNew} className="gap-2">
            <Plus className="h-4 w-4" /> Nova Empresa
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {companies.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border bg-card p-6 card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-7 w-7 text-violet-600 dark:text-violet-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{c.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${c.is_active ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>
                      {c.is_active ? "Ativa" : "Inativa"}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {c.city}</p>
                    <p className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {c.phone}</p>
                    <p className="flex items-center gap-1.5 text-xs font-mono"><Globe className="h-3.5 w-3.5" /> {c.slug}.agendai.app</p>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    {c.working_hours_start} – {c.working_hours_end} · {c.working_days.length} dias/semana
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Button variant="outline" size="sm" className="gap-1" onClick={() => handleEdit(c)}>
                  <Edit2 className="h-3.5 w-3.5" /> Editar
                </Button>
                <Button variant="ghost" size="sm" className="gap-1">
                  <ExternalLink className="h-3.5 w-3.5" /> Ver Agendamentos
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <Modal open={showModal} onClose={() => setShowModal(false)} title={editing ? "Editar Empresa" : "Nova Empresa"} size="lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input label="Nome da empresa *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nome da empresa" />
            </div>
            <Input label="Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="contato@empresa.com" />
            <Input label="Telefone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="(11) 99999-0000" />
            <Input label="Cidade" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="São Paulo" />
            <Input label="Endereço" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Rua, número, bairro" />
            <Input label="Abertura" type="time" value={form.working_hours_start} onChange={e => setForm(f => ({ ...f, working_hours_start: e.target.value }))} />
            <Input label="Fechamento" type="time" value={form.working_hours_end} onChange={e => setForm(f => ({ ...f, working_hours_end: e.target.value }))} />
            <div className="sm:col-span-2">
              <Textarea label="Descrição" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Descreva a empresa..." />
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button variant="gradient" onClick={handleSave} disabled={!form.name}>Salvar</Button>
          </div>
        </Modal>
      </div>
    </>
  )
}
