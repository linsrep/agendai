"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Edit2, Trash2, Clock, DollarSign, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Modal } from "@/components/ui/modal"
import { Header } from "@/components/layout/header"
import { formatCurrency } from "@/lib/utils"
import { toast } from "sonner"

const mockServices = [
  { id: "1", name: "Corte de Cabelo", description: "Corte masculino ou feminino", duration_minutes: 60, price: 80, category: "Cabelo", color: "#7c3aed", is_active: true },
  { id: "2", name: "Barba", description: "Aparar e modelar a barba", duration_minutes: 30, price: 45, category: "Barba", color: "#2563eb", is_active: true },
  { id: "3", name: "Manicure", description: "Unhas das mãos", duration_minutes: 60, price: 40, category: "Unhas", color: "#db2777", is_active: true },
  { id: "4", name: "Coloração", description: "Tintura e coloração completa", duration_minutes: 120, price: 150, category: "Cabelo", color: "#d97706", is_active: false },
]

export default function ServicesPage() {
  const [services, setServices] = useState(mockServices)
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState({ name: "", description: "", duration_minutes: 60, price: 0, category: "", color: "#7c3aed" })

  const filtered = services.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase()))

  const handleNew = () => {
    setEditing(null)
    setForm({ name: "", description: "", duration_minutes: 60, price: 0, category: "", color: "#7c3aed" })
    setShowModal(true)
  }

  const handleEdit = (s: any) => {
    setEditing(s)
    setForm({ ...s })
    setShowModal(true)
  }

  const handleSave = () => {
    if (editing) {
      setServices(prev => prev.map(s => s.id === editing.id ? { ...s, ...form } : s))
      toast.success("Serviço atualizado!")
    } else {
      setServices(prev => [...prev, { ...form, id: Date.now().toString(), is_active: true }])
      toast.success("Serviço criado!")
    }
    setShowModal(false)
  }

  const handleDelete = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id))
    toast.success("Serviço removido.")
  }

  return (
    <>
      <Header title="Serviços" subtitle="Configure os serviços que sua empresa oferece" />
      <div className="p-6 space-y-6">
        <div className="flex gap-3 items-center justify-between">
          <Input
            placeholder="Buscar serviço..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="max-w-xs"
          />
          <Button variant="gradient" onClick={handleNew} className="gap-2 shrink-0">
            <Plus className="h-4 w-4" /> Novo Serviço
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl border bg-card overflow-hidden card-hover ${!s.is_active ? "opacity-60" : ""}`}
            >
              <div className="h-2" style={{ background: s.color }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.category}</p>
                  </div>
                  {!s.is_active && (
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">Inativo</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-4">{s.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" /> {s.duration_minutes} min
                  </span>
                  <span className="font-bold text-emerald-600">{formatCurrency(s.price)}</span>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => handleEdit(s)}>
                    <Edit2 className="h-3.5 w-3.5" /> Editar
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Modal
          open={showModal}
          onClose={() => setShowModal(false)}
          title={editing ? "Editar Serviço" : "Novo Serviço"}
          size="md"
        >
          <div className="space-y-4">
            <Input label="Nome do serviço *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Ex: Corte de Cabelo" />
            <Textarea label="Descrição" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Descreva o serviço..." />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Duração (minutos) *" type="number" value={form.duration_minutes} onChange={e => setForm(f => ({ ...f, duration_minutes: Number(e.target.value) }))} />
              <Input label="Preço (R$) *" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))} />
            </div>
            <Input label="Categoria" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="Ex: Cabelo, Unhas, Estética" />
            <div>
              <label className="block text-sm font-medium mb-1.5">Cor no calendário</label>
              <div className="flex items-center gap-3">
                <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="h-10 w-16 rounded-lg border cursor-pointer" />
                <Input value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="font-mono flex-1" />
              </div>
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button variant="gradient" onClick={handleSave} disabled={!form.name || !form.duration_minutes}>Salvar Serviço</Button>
          </div>
        </Modal>
      </div>
    </>
  )
}
