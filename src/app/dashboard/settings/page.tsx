"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Settings, Key, Palette, Globe, Save, Eye, EyeOff, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { toast } from "sonner"

const tabs = [
  { id: "google", label: "Google API", icon: Key },
  { id: "appearance", label: "Aparência", icon: Palette },
  { id: "domain", label: "Domínio", icon: Globe },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("google")
  const [showKey, setShowKey] = useState(false)
  const [googleCalendarKey, setGoogleCalendarKey] = useState("")
  const [googleEmailKey, setGoogleEmailKey] = useState("")
  const [primaryColor, setPrimaryColor] = useState("#7c3aed")
  const [companyName, setCompanyName] = useState("")
  const [customDomain, setCustomDomain] = useState("")

  const handleSave = () => {
    toast.success("Configurações salvas com sucesso!")
  }

  return (
    <>
      <Header title="Configurações" subtitle="Configure sua conta e integrações" />
      <div className="p-6 space-y-6">
        {/* Tabs */}
        <div className="flex gap-2 border-b">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Google API Tab */}
        {activeTab === "google" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-2xl">
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
              <CardContent className="pt-4">
                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-amber-800 dark:text-amber-400">Chaves obrigatórias</p>
                    <p className="text-sm text-amber-700 dark:text-amber-500 mt-1">
                      Para sincronizar agendamentos com o Google Calendar e enviar confirmações por email, você precisa configurar as chaves da API do Google.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Google Calendar API</CardTitle>
                <CardDescription>Sincronize agendamentos automaticamente com o Google Calendar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Input
                    label="Chave da API do Google Calendar"
                    type={showKey ? "text" : "password"}
                    value={googleCalendarKey}
                    onChange={e => setGoogleCalendarKey(e.target.value)}
                    placeholder="AIzaSy..."
                  />
                  <button
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
                  >
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Acesse o <a href="https://console.cloud.google.com" target="_blank" className="text-primary hover:underline">Google Cloud Console</a> para criar sua chave API.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Google Email (OAuth)</CardTitle>
                <CardDescription>Envie confirmações e lembretes de agendamento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Credencial OAuth do Gmail"
                  type="password"
                  value={googleEmailKey}
                  onChange={e => setGoogleEmailKey(e.target.value)}
                  placeholder="Client ID ou service account..."
                />
                <p className="text-xs text-muted-foreground">
                  Configure o OAuth 2.0 no Google Cloud para envio de emails automáticos.
                </p>
              </CardContent>
            </Card>

            <Button variant="gradient" onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" /> Salvar Chaves
            </Button>
          </motion.div>
        )}

        {/* Appearance Tab */}
        {activeTab === "appearance" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Identidade Visual</CardTitle>
                <CardDescription>Personalize as cores e logo da sua empresa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input label="Nome da Empresa" value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="Minha Empresa" />
                <div>
                  <label className="block text-sm font-medium mb-1.5">Cor Principal</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="h-10 w-20 rounded-lg border cursor-pointer" />
                    <Input value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} placeholder="#7c3aed" className="font-mono" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Logo</label>
                  <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <p className="text-sm text-muted-foreground">Clique para enviar ou arraste o arquivo</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG ou SVG — máx. 2MB</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Button variant="gradient" onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" /> Salvar Aparência
            </Button>
          </motion.div>
        )}

        {/* Domain Tab */}
        {activeTab === "domain" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Domínio Personalizado</CardTitle>
                <CardDescription>Configure seu domínio próprio (disponível no plano White Label)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm font-medium">Seu subdomínio atual:</p>
                  <p className="text-primary font-mono mt-1">minha-empresa.agendai.app</p>
                </div>
                <Input
                  label="Domínio personalizado"
                  value={customDomain}
                  onChange={e => setCustomDomain(e.target.value)}
                  placeholder="agendamentos.minhaempresa.com.br"
                />
                <div className="p-4 rounded-lg border bg-card">
                  <p className="text-sm font-medium mb-2">Configuração de DNS</p>
                  <p className="text-xs text-muted-foreground mb-3">Adicione este registro CNAME no seu provedor de DNS:</p>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    <div className="p-2 bg-muted rounded font-medium">Tipo</div>
                    <div className="p-2 bg-muted rounded font-medium">Nome</div>
                    <div className="p-2 bg-muted rounded font-medium">Valor</div>
                    <div className="p-2 bg-muted/50 rounded">CNAME</div>
                    <div className="p-2 bg-muted/50 rounded">@</div>
                    <div className="p-2 bg-muted/50 rounded truncate">proxy.agendai.app</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Button variant="gradient" onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" /> Salvar Domínio
            </Button>
          </motion.div>
        )}
      </div>
    </>
  )
}
