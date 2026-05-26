# AgendaI — Sistema de Agendamentos Multi-Tenant White Label

## Visão Geral

Plataforma completa de agendamentos online com suporte a múltiplos tenants, white label, integração Google Calendar e painel administrativo.

---

## Arquitetura

```
AgendaI
├── Multi-Tenant       → Cada cliente tem seu próprio espaço isolado
├── White Label        → Domínio próprio, cores e logo personalizados
├── Multi-Empresa      → Cada tenant pode ter N empresas
├── Google Calendar    → Sync automático por tenant
└── Admin Central      → Controle de aprovações e billing
```

---

## Tipos de Clientes

### 1. Assinante (subscriber)
- Paga mensalmente (ex: R$97/mês)
- Usa subdomínio: `empresa.agendai.app`
- Limite de empresas e agendamentos por plano
- Administrador aprova após confirmar pagamento PIX

### 2. Personalizado / White Label (custom)
- Paga mensalmente (ex: R$297/mês)
- Usa domínio próprio: `agenda.empresa.com.br`
- Remove branding AgendaI
- Empresas e agendamentos ilimitados

---

## Estrutura de Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Landing page pública |
| `/book` | Página de agendamento público (white label) |
| `/onboarding` | Cadastro de novo cliente |
| `/dashboard` | Dashboard do tenant |
| `/dashboard/bookings` | Gerenciar agendamentos |
| `/dashboard/services` | Gerenciar serviços |
| `/dashboard/staff` | Gerenciar equipe |
| `/dashboard/companies` | Gerenciar empresas |
| `/dashboard/reports` | Relatórios e gráficos |
| `/dashboard/settings` | Configurações (Google API, Cor, Domínio) |
| `/admin` | Painel do administrador GOATech |
| `/admin/tenants` | Gerenciar e aprovar clientes |

---

## Entidades (Base44)

- **Tenant** — Conta principal (empresa cliente)
- **Company** — Empresa de agendamentos do tenant
- **Service** — Serviços que a empresa oferece
- **Booking** — Agendamentos realizados
- **Staff** — Colaboradores
- **Plan** — Planos disponíveis na plataforma

---

## Configuração e Setup

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar em desenvolvimento
```bash
npm run dev
```

### 3. Build para produção
```bash
npm run build
npm start
```

### 4. Variáveis de ambiente
Crie um arquivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://seu-backend.base44.app/functions
```

---

## Fluxo de Aprovação

1. Cliente acessa `/onboarding`, escolhe plano e preenche dados
2. Admin recebe notificação no painel `/admin/tenants`
3. Admin verifica pagamento (referência PIX) e clica **Aprovar**
4. Sistema ativa o tenant com o plano selecionado
5. Cliente acessa o dashboard e configura suas empresas

---

## Stack Técnica

- **Framework:** Next.js 14 (App Router)
- **UI:** Tailwind CSS + Radix UI
- **Animações:** Framer Motion
- **Gráficos:** Recharts
- **Forms:** React Hook Form + Zod
- **Notificações:** Sonner
- **Backend:** Base44 (entities + functions)

---

## Próximos Passos

- [ ] Integração real com Google Calendar API
- [ ] Integração real com Google Gmail (envio de emails)
- [ ] Autenticação de usuários (NextAuth ou Clerk)
- [ ] Webhook de pagamentos (Stripe/Pix)
- [ ] App mobile (React Native)
- [ ] Notificações por WhatsApp (Z-API)
