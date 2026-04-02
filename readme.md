# 🛡️ Widget IA - Assistente de Triagem (LGPD)

Este projeto implementa uma Assistente Virtual Inteligente desenvolvida para realizar uma triagem automatizada e interativa sobre a adequação de empresas à Lei Geral de Proteção de Dados (LGPD). O sistema qualifica leads em tempo real e os direciona para uma equipe de especialistas.

## 🚀 Tecnologias Utilizadas
* **Front-end:** HTML, CSS e JavaScript Vanilla (Widget injetável e adaptável a qualquer CMS/site).
* **Back-end/Automação:** [n8n](https://n8n.io/) para orquestração de webhooks e integração com LLMs.
* **Inteligência Artificial:** Integração via API da **Groq** utilizando o modelo **Llama 3 (70B Versatile)** para respostas ultrarrápidas e contextuais.
* **Back-end Alternativo (Node.js):** Inclui também uma versão em Node.js utilizando a API do Google Gemini (`server.js`).

## 🧠 Arquitetura e Solução de Problemas
Um dos grandes desafios de integrar LLMs via Webhook (arquitetura *stateless*) é a "amnésia" do bot a cada nova mensagem. Para solucionar isso:
* A memória de curto prazo (histórico da conversa) foi estruturada e gerenciada diretamente no **JavaScript do cliente (Front-end)**.
* A cada nova mensagem, o array de contexto é empacotado no JSON e enviado ao backend, garantindo que a IA nunca perca o fio da meada do roteiro de vendas estruturado no System Prompt.

## ⚙️ Como rodar este projeto

### Opção 1: Usando n8n + Groq (Recomendado)
1. Importe o arquivo `workflow_ayleen.json` no seu ambiente n8n.
2. Adicione a sua chave de API da Groq nas credenciais do n8n.
3. Ative o Workflow e copie a URL de Produção do Webhook.
4. No arquivo `index.html`, substitua a variável `URL_DO_SEU_WEBHOOK` pelo link gerado.
5. Abra o `index.html` no navegador e inicie o chat.

### Opção 2: Usando Node.js + Gemini (Servidor Local)
1. Clone o repositório e rode `npm install` para instalar as dependências.
2. Renomeie o arquivo `.env.example` para `.env` e insira sua chave da API do Gemini.
3. Inicie o servidor com `node server.js`.
4. O backend estará escutando na porta 3000, pronto para receber requisições do front-end.

---
*Desenvolvido com foco em conversão de leads, automação e segurança de dados.*