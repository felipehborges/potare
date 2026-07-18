# 📱 Como rodar o Potare no celular

Guia passo a passo pra quem nunca mexeu com React Native. Você **não** precisa de
Android Studio nem Xcode pra começar — só o celular e o computador na mesma
rede Wi-Fi.

---

## 1. Instale as dependências (só na primeira vez)

No terminal, dentro da pasta do projeto (`E:\code\potare`):

```bash
npm install
```

## 2. Instale o app "Expo Go" no celular

O Expo Go é um aplicativo que roda o seu código sem precisar gerar um APK/IPA.

- **Android:** baixe **Expo Go** na Play Store.
- **iPhone:** baixe **Expo Go** na App Store.

## 3. Inicie o servidor

```bash
npm start
```

Vai aparecer um **QR code** no terminal e um menu com atalhos.

## 4. Abra no celular

- **Android:** abra o app **Expo Go** → toque em **"Scan QR code"** → aponte pro
  QR code do terminal.
- **iPhone:** abra o app **Câmera** normal → aponte pro QR code → toque na
  notificação que aparece (ela abre o Expo Go).

O app vai compilar e abrir no seu celular. A primeira vez demora um pouquinho.

> **Importante:** o celular e o computador precisam estar **na mesma rede Wi-Fi**.
> Se não conectar, rode com túnel (funciona em qualquer rede):
> ```bash
> npx expo start --tunnel
> ```

---

## 5. Testando os lembretes (notificações)

1. No app, toque no ⚙️ (canto superior direito) → **Configurações**.
2. Ative **"Lembretes ligados"** — o celular vai pedir permissão de notificação.
   **Aceite.**
3. Ajuste o intervalo e a janela de horário como quiser.

⚠️ **Notificações só funcionam em celular físico**, nunca em emulador. E no Expo
Go elas funcionam para testar, mas para a versão final recomenda-se um
*development build* (veja abaixo).

---

## 6. Atalhos do dia a dia (no terminal, com `npm start` rodando)

| Tecla | Ação                                        |
| ----- | ------------------------------------------- |
| `r`   | Recarrega o app                             |
| `m`   | Abre o menu de desenvolvedor                |
| `j`   | Abre o debugger                             |
| `?`   | Mostra todos os comandos                    |

No celular, **chacoalhe o aparelho** pra abrir o menu de desenvolvedor (recarregar,
inspecionar, etc). O app também tem **fast refresh**: salvou o código, ele
atualiza sozinho na tela.

---

## 7. (Mais pra frente) Gerar um app "de verdade"

Quando quiser um app instalável de fato (ícone na tela inicial, notificações
100% confiáveis, publicar nas lojas), o caminho é o **EAS Build** da Expo:

```bash
npm install -g eas-cli
eas login
eas build --profile development --platform android
```

Isso gera um *development build* — um APK que você instala e que roda seu código
igual ao Expo Go, mas sem as limitações dele. Para iPhone o processo é parecido,
mas a Apple exige uma conta de desenvolvedor (paga) pra instalar em aparelho
físico. Podemos fazer esse passo juntos quando você chegar nessa fase.

---

## Problemas comuns

| Sintoma                             | Solução                                              |
| ----------------------------------- | ---------------------------------------------------- |
| QR code não conecta                 | Use `npx expo start --tunnel`                        |
| "Something went wrong" no Expo Go   | Feche e reabra o Expo Go; no terminal aperte `r`     |
| Mudei o código e não atualizou      | Aperte `r` no terminal                               |
| Notificação não chega               | Confirme que é celular físico e que deu a permissão  |
| Erro de dependência após `git pull` | Rode `npm install` de novo                           |
