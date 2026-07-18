# 💧 Potare

App simples de lembrete de água. Você define a meta diária, de quanto em quanto
tempo quer ser lembrado e quanto conta cada gole. O app te lembra por
notificação; você abre, toca em "Bebi" e soma no total do dia.

Feito com **Expo + React Native + TypeScript**.

## Como rodar

```bash
npm install        # só na primeira vez
npm start          # abre o Metro + QR code
```

Depois escaneie o QR code com o app **Expo Go** (Android) ou a **Câmera** (iPhone).
Veja o passo a passo detalhado em [`COMO_RODAR.md`](./COMO_RODAR.md).

Scripts úteis:

| Comando            | O que faz                                  |
| ------------------ | ------------------------------------------ |
| `npm start`        | Inicia o servidor de desenvolvimento       |
| `npm run android`  | Abre direto num emulador/dispositivo Android |
| `npm run ios`      | Abre no simulador iOS (precisa de Mac)     |
| `npx tsc --noEmit` | Checa os tipos (sem gerar arquivos)        |

## Arquitetura

Organizado por camadas para escalar sem virar bagunça:

```
src/
├── components/            # UI reutilizável (Button, Card, Stepper, WaterProgress…)
├── features/
│   ├── hydration/         # Domínio: beber água
│   │   ├── hydrationStore.ts     # estado + histórico (Zustand + AsyncStorage)
│   │   ├── useReminderScheduler.ts # sincroniza lembretes com as configs
│   │   ├── types.ts / utils.ts
│   └── settings/
│       └── settingsStore.ts      # meta, intervalo, tema, idioma (persistido)
├── i18n/                  # Traduções (pt, en, fr, es) + detecção de idioma
│   └── locales/
├── navigation/            # Pilha de telas (React Navigation)
├── screens/               # HomeScreen, SettingsScreen
├── services/
│   └── notifications.ts   # Toda a lógica de notificação isolada aqui
└── theme/                 # Design tokens + light/dark (ThemeProvider)
```

### Princípios

- **Estado** vive nos stores Zustand e é persistido em `AsyncStorage` — fecha e
  reabre o app, os dados continuam lá.
- **Notificações** ficam 100% isoladas em `services/notifications.ts`. O resto do
  app não sabe qual biblioteca é usada.
- **Tema** e **idioma** são reativos: mudou nas configurações, a UI inteira
  atualiza na hora.
- Para **adicionar uma língua nova**: crie `src/i18n/locales/xx.ts` copiando a
  forma de `pt.ts`, registre em `src/i18n/index.ts` (`resources` e
  `SUPPORTED_LANGUAGES`) e adicione na lista de `SettingsScreen`.

## Como as notificações funcionam

`useReminderScheduler` observa as configurações. Quando os lembretes estão
ligados, ele calcula os horários dentro da janela (ex: das 8h às 22h, a cada
60 min) e agenda uma notificação **diária repetida** para cada horário. Mudou o
intervalo, a janela ou o idioma? Ele cancela tudo e reagenda automaticamente.

> Notificações locais só disparam em **celular físico** (não em emulador).
