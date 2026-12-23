This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Analytics e consentimento

O Google Analytics 4 só é carregado depois que o visitante aceita os cookies de análise. A escolha fica no cookie `zenrep_consent` (12 meses).

### Variáveis (em tempo de build)

| Variável | Valor |
| -------- | ----- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` do app Web do Firebase |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | `G-XXXXXXXXXX` |

Use o mesmo app Web do `zenrep-web`. Faltando uma delas, o site não mostra o aviso e não coleta. Depois de mudar, gere um build novo. Localmente, coloque-as em `.env.local`.

### No console do GA4

1. **Fluxo Web → Medição otimizada → Visualizações de página:** desligue "Mudanças de página baseadas em eventos do histórico". O site envia o próprio `page_view`; com a opção ligada a contagem duplica.
2. **Fluxo Web → Medição otimizada → Pesquisa no site:** desligue. Ela lê parâmetros do endereço, fora do filtro do site.
3. **Retenção de dados:** 14 meses. É o prazo informado na Política de Privacidade.
4. **Dimensões personalizadas** (escopo evento): `store`.

### Eventos

| Evento | Quando | Parâmetros |
| ------ | ------ | ---------- |
| `page_view` | Ao aceitar e a cada troca de página | `page_location` (só `utm_*`), `page_title` |
| `store_click` | Clique em App Store ou Google Play | `store` |
| `web_app_click` | Clique em "Experimente na Web" | nenhum |

No relatório, o `hostname` separa o site do app.

### Mudou o que se coleta?

Ferramenta nova fica atrás de uma categoria do consentimento e exige `CONSENT_VERSION` nova em `src/lib/consent/consent.ts`, para o aviso voltar. Atualize a Política de Privacidade junto.
