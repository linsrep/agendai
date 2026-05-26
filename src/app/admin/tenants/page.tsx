"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Search, CheckCircle, XCircle, Eye, MoreHorizontal, Filter, Crown, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Modal } from "@/components/ui/modal"
import { Select } from "@/components/ui/select"
import { Header } from "@/components/layout/header"
import { Textarea } from "@/components/ui/textarea"
import { formatDate, formatCurrency, PLAN_LABELS, STATUS_LABELS } from "@/lib/utils"
import { toast } from "sonner"

const mockTenants = [
  { id: "1", name: "Salão Beleza Total", slug: "beleza-total", owner_name: "Fernanda Lima", owner_email: "fernanda@belezatotal.com", plan_type: "subscriber", plan_status: "active", created_date: "2025-04-10", next_billing_date: "2025-06-10", payment_reference: "PIX-001", approved_by_admin: true, companies_count: 2 },
  { id: "2", name: "Studio Fitness Pro", slug: "studio-fitness", owner_name: "Roberto Alves", owner_email: "roberto@studiofitness.com", plan_type: "custom", plan_status: "pending", created_date: "2025-05-24", next_billing_date: "", payment_reference: "PIX-002", approved_by_admin: false, companies_count: 0 },
  { id: "3", name: "Clínica Dra. Ana", slug: "clinica-ana", owner_name: "Ana Rodrigues", owner_email: "ana@clinicaana.com", plan_type: "subscriber", plan_status: "pending", created_date: "2025-05-23", next_billing_date: "", payment_reference: "PIX-003", approved_by_admin: false, companies_count: 0 },
  { id: "4", name: "Barbearia Kings", slug: "barbearia-kings", owner_name: "Lucas Mendes", owner_email: "lucas@kings.com", plan_type: "custom", plan_status: "active", created_date: "2025-03-15", next_billing_date: "2025-06-15", payment_reference: "PIX-004", approved_by_admin: true, custom_domain: "agenda.barbeariakings.com.br", companies_count: 5 },
  { id: "5", name: "Pet Shop Amigo Fiel", slug: "amigo-fiel", owner_name: "Patricia Gomes", owner_email: "patricia@amigofiel.com", plan_type: "subscriber", plan_status: "suspended", created_date: "2025-01-20", next_billing_date: "2025-04-20", payment_reference: "PIX-005", approved_by_admin: true, companies_count: 1 },
]

export default function TenantsPage() {
  const [search, setSearch] = useState("")
  const [planFilter, setPlanFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [selected, setSelected] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)
  const [adminNotes, setAdminNotes] = useState("")

  const filtered = mockTenants.filter(t =>
    (t.name.toLowerCase().includes(search.toLowerCase()) || t.owner_email.toLowerCase().includes(search.toLowerCase())) &&
    (planFilter ? t.plan_type === planFilter : true) &&
    (statusFilter ? t.plan_status === statusFilter : true)
  )

  const handleView = (t: any) => {
    setSelected(t)
    setAdminNotes(t.notes || "")
    setShowModal(true)
  }

  const handleApprove = (id: string, planType: string) => {
    toast.success(`Cliente aprovado como ${PLAN_LABELS[planType]}!`)
  }

  const handleSuspend = (id: string) => {
    toast.warning("Cliente suspenso.")
  }

  return (
    <>
      <Header title="Gerenciar Clientes" subtitle="Aprove, suspenda e gerencie os tenants da plataforma" />
      <div className="p-6 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 items-center">
          <Input
            placeholder="Buscar por nome ou email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="max-w-xs"
          />
          <Select
            options={[
              { value: "subscriber", label: "Assinante" },
              { value: "custom", label: "White Label" },
            ]}
            value={planFilter}
            onChange={e => setPlanFilter(e.target.value)}
            placeholder="Todos os planos"
            className="w-[160px]"
          />
          <Select
            options={[
              { value: "active", label: "Ativos" },
              { value: "pending", label: "Pendentes" },
              { value: "suspended", label: "Suspensos" },
            ]}
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            placeholder="Todos os status"
            className="w-[160px]"
          />
          <span className="text-sm text-muted-foreground ml-auto">{filtered.length} clientes</span>
        </div>

        {/* Cards */}
        <div className="grid gap-4">
          {filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border bg-card p-5 hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0 ${
                  t.plan_type === "custom"
                    ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
                    : "bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600"
                }`}>
                  {t.plan_type === "custom" ? <Crown className="h-6 w-6" /> : t.name[0]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{t.name}</h3>
                    <Badge variant={t.plan_type === "custom" ? "default" : "secondary"}>
                      {PLAN_LABELS[t.plan_type]}
                    </Badge>
                    <Badge status={t.plan_status}>{STATUS_LABELS[t.plan_status] || t.plan_status}</Badge>
                    {!t.approved_by_admin && (
                      <Badge className="bg-amber-100 text-amber-700 border-amber-200">Aguardando Aprovação</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{t.owner_name} · {t.owner_email}</p>
                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                    <span>Cadastro: {formatDate(t.created_date)}</span>
                    {t.next_billing_date && <span>Vencimento: {formatDate(t.next_billing_date)}</span>}
                    {(t as any).custom_domain && <span>Domínio: {(t as any).custom_domain}</span>}
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {t.companies_count} empresas</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {!t.approved_by_admin && (
                    <Button size="sm" variant="gradient" onClick={() => handleApprove(t.id, t.plan_type)} className="gap-1">
                      <CheckCircle className="h-3.5 w-3.5" /> Aprovar
                    </Button>
                  )}
                  {t.plan_status === "active" && (
                    <Button size="sm" variant="outline" onClick={() => handleSuspend(t.id)} className="gap-1 border-red-200 text-red-600 hover:bg-red-50">
                      <XCircle className="h-3.5 w-3.5" /> Suspender
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => handleView(t)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail Modal */}
        <Modal
          open={showModal}
          onClose={() => setShowModal(false)}
          title={selected?.name}
          description={`${PLAN_LABELS[selected?.plan_type]} · ${selected?.owner_email}`}
          size="lg"
        >
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ["Dono", selected.owner_name],
                  ["Email", selected.owner_email],
                  ["Plano", PLAN_LABELS[selected.plan_type]],
                  ["Status", STATUS_LABELS[selected.plan_status] || selected.plan_status],
                  ["Ref. Pagamento", selected.payment_reference],
                  ["Cadastro", formatDate(selected.created_date)],
                  ["Próx. Vencimento", selected.next_billing_date ? formatDate(selected.next_billing_date) : "—"],
                  ["Empresas", selected.companies_count],
                ].map(([label, value]) => (
                  <div key={label as string} className="p-3 rounded-lg bg-muted/40">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-medium mt-0.5">{value}</p>
                  </div>
                ))}
              </div>

              <Textarea
                label="Notas Administrativas"
                value={adminNotes}
                onChange={e => setAdminNotes(e.target.value)}
                placeholder="Adicione observações internas sobre este cliente..."
                rows={3}
              />

              <div className="flex gap-2 justify-end">
                {!selected.approved_by_admin && (
                  <Button variant="gradient" onClick={() => { handleApprove(selected.id, selected.plan_type); setShowModal(false); }} className="gap-2">
                    <CheckCircle className="h-4 w-4" /> Aprovar Cliente
                  </Button>
                )}
                <Button variant="outline" onClick={() => setShowModal(false)}>Fechar</Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </>
  )
}
