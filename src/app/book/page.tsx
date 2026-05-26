"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, ChevronLeft, ChevronRight, Check, User, Scissors, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { toast } from "sonner"

const services = [
  { id: "1", name: "Corte de Cabelo", duration_minutes: 60, price: 80, description: "Corte masculino ou feminino", color: "#7c3aed" },
  { id: "2", name: "Barba", duration_minutes: 30, price: 45, description: "Aparar e modelar a barba", color: "#2563eb" },
  { id: "3", name: "Escova", duration_minutes: 45, price: 60, description: "Escova modeladora", color: "#059669" },
  { id: "4", name: "Manicure", duration_minutes: 60, price: 40, description: "Unhas das mãos", color: "#db2777" },
  { id: "5", name: "Coloração", duration_minutes: 120, price: 150, description: "Tintura e coloração completa", color: "#d97706" },
]

const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"]
const bookedSlots = ["09:30", "11:00", "14:30"]

const STEPS = ["Serviço", "Data & Hora", "Seus dados", "Confirmação"]

export default function BookingPage() {
  const [step, setStep] = useState(0)
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" })
  const [confirmed, setConfirmed] = useState(false)

  const today = new Date()
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i + 1)
    return d
  })

  const handleConfirm = () => {
    setConfirmed(true)
    toast.success("Agendamento confirmado! Você receberá um email de confirmação.")
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-indigo-50 to-blue-50 dark:from-violet-950/20 dark:via-indigo-950/20 dark:to-blue-950/20 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-2xl border shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Agendado! 🎉</h2>
          <p className="text-muted-foreground mb-6">
            Seu agendamento foi confirmado. Enviamos um email de confirmação para <strong>{form.email}</strong>
          </p>
          <div className="bg-muted/50 rounded-xl p-4 text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Serviço</span>
              <span className="font-medium">{selectedService?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Data</span>
              <span className="font-medium">{selectedDate && new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Horário</span>
              <span className="font-medium">{selectedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Valor</span>
              <span className="font-medium text-emerald-600">{formatCurrency(selectedService?.price || 0)}</span>
            </div>
          </div>
          <Button variant="gradient" className="w-full" onClick={() => { setConfirmed(false); setStep(0); setSelectedService(null); setSelectedDate(""); setSelectedTime(""); }}>
            Fazer outro agendamento
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-indigo-50 to-blue-50 dark:from-violet-950/20 dark:via-indigo-950/20 dark:to-blue-950/20">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm">Minha Empresa</p>
            <p className="text-xs text-muted-foreground">Agende seu horário online</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Steps indicator */}
        <div className="flex items-center justify-center mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-medium transition-all ${
                i < step ? "bg-primary text-primary-foreground" :
                i === step ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" :
                "bg-muted text-muted-foreground"
              }`}>
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`hidden sm:block mx-2 text-sm ${i === step ? "font-medium" : "text-muted-foreground"}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`h-px w-8 sm:w-16 mx-1 ${i < step ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 0: Escolha o Serviço */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold mb-1">Escolha o serviço</h2>
              <p className="text-muted-foreground text-sm mb-6">Selecione o que você deseja agendar</p>
              <div className="grid gap-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setSelectedService(s); setStep(1); }}
                    className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:shadow-md ${
                      selectedService?.id === s.id ? "border-primary bg-primary/5 shadow-sm" : "bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className="h-12 w-12 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: s.color }}>
                      <Scissors className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-sm text-muted-foreground">{s.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">{formatCurrency(s.price)}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end mt-0.5">
                        <Clock className="h-3 w-3" /> {s.duration_minutes} min
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 1: Data e Hora */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold mb-1">Escolha a data e horário</h2>
              <p className="text-muted-foreground text-sm mb-6">{selectedService?.name} · {selectedService?.duration_minutes} min · {formatCurrency(selectedService?.price || 0)}</p>

              {/* Dates */}
              <div className="overflow-x-auto pb-2 mb-6">
                <div className="flex gap-2 min-w-max">
                  {dates.map((d) => {
                    const iso = d.toISOString().split("T")[0]
                    const isSelected = selectedDate === iso
                    return (
                      <button
                        key={iso}
                        onClick={() => setSelectedDate(iso)}
                        className={`flex flex-col items-center p-3 rounded-xl border min-w-[64px] transition-all ${
                          isSelected ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-card hover:border-primary/50"
                        }`}
                      >
                        <span className="text-xs uppercase">{d.toLocaleDateString("pt-BR", { weekday: "short" })}</span>
                        <span className="text-xl font-bold my-0.5">{d.getDate()}</span>
                        <span className="text-xs">{d.toLocaleDateString("pt-BR", { month: "short" })}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Time slots */}
              {selectedDate && (
                <div>
                  <p className="text-sm font-medium mb-3">Horários disponíveis</p>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {timeSlots.map((t) => {
                      const isBooked = bookedSlots.includes(t)
                      const isSelected = selectedTime === t
                      return (
                        <button
                          key={t}
                          disabled={isBooked}
                          onClick={() => setSelectedTime(t)}
                          className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                            isBooked ? "bg-muted text-muted-foreground cursor-not-allowed line-through opacity-50" :
                            isSelected ? "bg-primary text-primary-foreground shadow-md" :
                            "bg-card border hover:border-primary/50"
                          }`}
                        >
                          {t}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep(0)} className="gap-2"><ChevronLeft className="h-4 w-4" /> Voltar</Button>
                <Button variant="gradient" disabled={!selectedDate || !selectedTime} onClick={() => setStep(2)} className="flex-1 gap-2">
                  Continuar <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Dados do Cliente */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold mb-1">Seus dados</h2>
              <p className="text-muted-foreground text-sm mb-6">Para confirmar o agendamento</p>
              <div className="bg-card border rounded-xl p-6 space-y-4">
                <Input label="Nome completo *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Seu nome" icon={<User className="h-4 w-4" />} />
                <Input label="Email *" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="seu@email.com" />
                <Input label="Telefone *" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="(11) 99999-0000" />
                <Input label="Observações (opcional)" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Alguma observação especial?" />
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep(1)} className="gap-2"><ChevronLeft className="h-4 w-4" /> Voltar</Button>
                <Button variant="gradient" disabled={!form.name || !form.email || !form.phone} onClick={() => setStep(3)} className="flex-1 gap-2">
                  Revisar <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmação */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold mb-1">Confirme seu agendamento</h2>
              <p className="text-muted-foreground text-sm mb-6">Revise os detalhes antes de confirmar</p>

              <div className="bg-card border rounded-xl overflow-hidden">
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
                  <p className="text-sm opacity-80">Serviço selecionado</p>
                  <p className="text-2xl font-bold mt-1">{selectedService?.name}</p>
                  <p className="text-sm opacity-80 mt-1">{selectedService?.duration_minutes} minutos</p>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    ["📅 Data", selectedDate && new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
                    ["⏰ Horário", selectedTime],
                    ["👤 Nome", form.name],
                    ["📧 Email", form.email],
                    ["📱 Telefone", form.phone],
                    ...(form.notes ? [["📝 Observações", form.notes]] : []),
                  ].map(([label, value]) => (
                    <div key={label as string} className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-medium text-right max-w-xs">{value as string}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-emerald-600 text-lg">{formatCurrency(selectedService?.price || 0)}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep(2)} className="gap-2"><ChevronLeft className="h-4 w-4" /> Voltar</Button>
                <Button variant="gradient" onClick={handleConfirm} className="flex-1 gap-2 text-base h-12">
                  <Check className="h-5 w-5" /> Confirmar Agendamento
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
