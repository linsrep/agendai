"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, Palette, Key, CheckCircle, ArrowRight, ChevronLeft, Crown, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { generateSlug, formatCurrency } from "@/lib/utils"
import { toast } from "sonner"

const PLANS = [
  {
    id: "subscriber",
    name: "Assinante",
    price: 97,
    period: "/mês",
    icon: Zap,
    color: "from-blue-500 to-indigo-500",
    features: ["Até 3 empresas", "500 agendamentos/mês", "Subdomínio personalizado", "Google Calendar", "Suporte por email"],
  },
  {
    id: "custom",
    name: "White Label",
    price: 297,
    period: "/mês",
    icon: Crown,
    color: "from-violet-600 to-indigo-600",
    features: ["Empresas ilimitadas", "Agendamentos ilimitados", "Domínio próprio", "Sem marca AgendaI", "Suporte prioritário"],
  },
]

const STEPS = ["Plano", "Empresa", "Acesso"]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [plan, setPlan] = useState("")
  const [form, setForm] = useState({ name: "", email: "", company_name: "", phone: "", description: "" })
  const [done, setDone] = useState(false)

  const slug = generateSlug(form.company_name)

  const handleFinish = () => {
    toast.success("Conta criada! Aguarde a aprovação do administrador.")
    setDone(true)
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/20 dark:to-indigo-950/20 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Cadastro realizado! 🎉</h2>
          <p className="text-muted-foreground mb-6">
            Seu cadastro foi enviado para aprovação. Nossa equipe validará o pagamento e liberará seu acesso em até 24 horas.
          </p>
          <div className="bg-muted/50 rounded-xl p-4 text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Empresa</span>
              <span className="font-medium">{form.company_name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plano</span>
              <span className="font-medium">{plan === "custom" ? "White Label" : "Assinante"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{form.email}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Dúvidas? Entre em contato: <a href="mailto:suporte@agendai.app" className="text-primary hover:underline">suporte@agendai.app</a>
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/20 dark:to-indigo-950/20 flex flex-col">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center">
          <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">AgendaI</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Steps */}
          <div className="flex items-center justify-center mb-8">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-medium transition-all ${
                  i <= step ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <CheckCircle className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`hidden sm:block mx-2 text-sm font-medium ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`h-px w-12 mx-1 ${i < step ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 0: Plano */}
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <h2 className="text-2xl font-bold text-center mb-2">Escolha seu plano</h2>
                <p className="text-muted-foreground text-center text-sm mb-8">Você pode mudar de plano a qualquer momento</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PLANS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => { setPlan(p.id); setStep(1); }}
                      className={`p-6 rounded-2xl border text-left transition-all hover:shadow-lg ${
                        plan === p.id ? "border-primary shadow-md" : "bg-card"
                      }`}
                    >
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4`}>
                        <p.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold">{p.name}</h3>
                      <p className="text-3xl font-bold mt-2">{formatCurrency(p.price)}<span className="text-base font-normal text-muted-foreground">{p.period}</span></p>
                      <ul className="mt-4 space-y-1.5">
                        {p.features.map(f => (
                          <li key={f} className="text-sm text-muted-foreground flex items-center gap-2">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" /> {f}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 1: Dados */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <h2 className="text-2xl font-bold text-center mb-2">Dados da empresa</h2>
                <p className="text-muted-foreground text-center text-sm mb-8">Vamos configurar sua conta</p>
                <div className="bg-card border rounded-2xl p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Seu nome *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nome completo" />
                    <Input label="Email *" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@empresa.com" />
                  </div>
                  <Input label="Nome da empresa *" value={form.company_name} onChange={e => setForm(f => ({ ...f, company_name: e.target.value }))} placeholder="Minha Empresa" />
                  {form.company_name && (
                    <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2">
                      Seu link será: <span className="font-mono text-primary">{slug}.agendai.app</span>
                    </p>
                  )}
                  <Input label="Telefone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="(11) 99999-0000" />
                  <Textarea label="Descrição (opcional)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Fale um pouco sobre sua empresa..." />
                </div>
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setStep(0)} className="gap-2"><ChevronLeft className="h-4 w-4" /> Voltar</Button>
                  <Button
                    variant="gradient"
                    disabled={!form.name || !form.email || !form.company_name}
                    onClick={() => setStep(2)}
                    className="flex-1 gap-2"
                  >
                    Continuar <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Confirmar e Pagar */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <h2 className="text-2xl font-bold text-center mb-2">Revise e finalize</h2>
                <p className="text-muted-foreground text-center text-sm mb-8">Após o pagamento, sua conta será ativada em até 24h</p>
                <div className="bg-card border rounded-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
                    <p className="text-sm opacity-80">Plano selecionado</p>
                    <p className="text-2xl font-bold">{plan === "custom" ? "White Label" : "Assinante"}</p>
                  </div>
                  <div className="p-6 space-y-3">
                    {[
                      ["Empresa", form.company_name],
                      ["Responsável", form.name],
                      ["Email", form.email],
                      ["Telefone", form.phone || "—"],
                    ].map(([l, v]) => (
                      <div key={l} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{l}</span>
                        <span className="font-medium">{v}</span>
                      </div>
                    ))}
                    <div className="pt-4 border-t flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-emerald-600">{plan === "custom" ? formatCurrency(297) : formatCurrency(97)}/mês</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-xl border bg-amber-50 dark:bg-amber-950/20 border-amber-200 text-sm text-amber-800 dark:text-amber-400">
                  <strong>Pagamento via PIX:</strong> Após clicar em "Finalizar", nossa equipe enviará os dados de pagamento para seu email. Sua conta será ativada após a confirmação.
                </div>
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setStep(1)} className="gap-2"><ChevronLeft className="h-4 w-4" /> Voltar</Button>
                  <Button variant="gradient" onClick={handleFinish} className="flex-1 gap-2 text-base h-12">
                    <CheckCircle className="h-5 w-5" /> Finalizar Cadastro
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
