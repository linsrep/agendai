"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Edit2, Trash2, Search, User, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Modal } from "@/components/ui/modal"
import { Select } from "@/components/ui/select"
import { Header } from "@/components/layout/header"
import { Badge } from "@/components/ui/badge"
import { getInitials } from "@/lib/utils"
import { toast } from "sonner"

const COLORS = ["#7c3aed","#2563eb","#059669","#db2777","#d97706","#0891b2"]

const mockStaff = [
  { id: "1", name: "Carlos Barbeiro", email: "carlos@salao.com", phone: "(11) 9999-0001", role: "professional", is_active: true, services: ["Corte", "Barba"] },
  { id: "2", name: "Juliana Cabeleireira", email: "juliana@salao.com", phone: "(11) 9999-0002", role: "professional", is_active: true, services: ["Escova", "Coloração"] },
  { id: "3", name: "Mariana Gerente", email: "mariana@salao.com", phone: "(11) 9999-0003", role: "manager", is_active: true, services: [] },
]

const ROLE_LABELS: Record<string,string> = { owner: "Dono", manager: "Gerente", professional: "Profissional" }

export default function StaffPage() {
  const [staff, setStaff] = useState(mockStaff)
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "professional" })

  const filtered = staff.filter(s => s.name.toLowerCase().includes(search.toLowerCase()))

  const handleNew = () => { setEditing(null); setForm({ name: "", email: "", phone: "", role: "professional" }); setShowModal(true) }
  const handleEdit = (s: any) => { setEditing(s); setForm({ ...s }); setShowModal(true) }
  const handleSave = () => {
    if (editing) {
      setStaff(prev => prev.map(s => s.id === editing.id ? { ...s, ...form } : s))
      toast.success("Colaborador atualizado!")
    } else {
      setStaff(prev => [...prev, { ...form, id: Date.now().toString(), is_active: true, services: [] }])
      toast.success("Colaborador adicionado!")
    }
    setShowModal(false)
  }

  return (
    <>
      <Header title="Equipe" subtitle="Gerencie os colaboradores da sua empresa" />
      <div className="p-6 space-y-6">
        <div className="flex gap-3 items-center justify-between">
          <Input placeholder="Buscar colaborador..." value={search} onChange={e => setSearch(e.target.value)} icon={<Search className="h-4 w-4" />} className="max-w-xs" />
          <Button variant="gradient" onClick={handleNew} className="gap-2 shrink-0"><Plus className="h-4 w-4" /> Adicionar</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-xl border bg-card p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${COLORS[i % COLORS.length]}, ${COLORS[(i+1) % COLORS.length]})` }}>
                  {getInitials(s.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold truncate">{s.name}</h3>
                  </div>
                  <Badge variant="secondary" className="text-xs mt-1">{ROLE_LABELS[s.role]}</Badge>
                  <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <p className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> {s.email}</p>
                    <p className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {s.phone}</p>
                  </div>
                  {s.services.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {s.services.map(sv => <span key={sv} className="text-xs bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded-full">{sv}</span>)}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t">
                <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => handleEdit(s)}><Edit2 className="h-3.5 w-3.5" /> Editar</Button>
                <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50" onClick={() => { setStaff(p => p.filter(x => x.id !== s.id)); toast.success("Removido.") }}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <Modal open={showModal} onClose={() => setShowModal(false)} title={editing ? "Editar Colaborador" : "Novo Colaborador"} size="md">
          <div className="space-y-4">
            <Input label="Nome completo *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nome do colaborador" />
            <Input label="Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@empresa.com" />
            <Input label="Telefone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="(11) 99999-0000" />
            <Select label="Função" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} options={[
              { value: "owner", label: "Dono" },
              { value: "manager", label: "Gerente" },
              { value: "professional", label: "Profissional" },
            ]} />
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
