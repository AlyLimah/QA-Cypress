# 🧪 QA Automation – Sauce Demo (Cypress)

Projeto de automação de testes E2E construído **exclusivamente com Cypress + Mocha** (`describe`, `context`, `it`), sem Cucumber/Gherkin.

![Cypress](https://img.shields.io/badge/Cypress-13.x-17202C?logo=cypress)
![Testes](https://img.shields.io/badge/testes-15-brightgreen)
![Esperas fixas](https://img.shields.io/badge/cy.wait(ms)-0-blue)

## 👥 Integrantes

| Nome | Funcionalidade | Casos de teste |
|---|---|---|
| _Seu nome_ | Login | CT01 – CT05 |
| _Nome 2 (se houver)_ | Catálogo e Carrinho | CT06 – CT10 |
| _Nome 3 (se houver)_ | Checkout | CT11 – CT15 |

> Mínimo exigido: 5 testes por integrante. Este projeto possui 15 testes (atende de 1 a 3 pessoas).

---

## 1. 🎯 Sistema alvo

| Item | Descrição |
|---|---|
| **Sistema** | Sauce Demo – e-commerce de demonstração criado para prática de automação |
| **URL** | https://www.saucedemo.com |
| **Motivo da escolha** | Público, estável, com atributos `data-test` em todos os elementos e usuários de teste oficiais |

**Usuários utilizados** (fornecidos pelo próprio site):

| Usuário | Senha | Comportamento |
|---|---|---|
| `standard_user` | `secret_sauce` | Acesso normal |
| `locked_out_user` | `secret_sauce` | Acesso bloqueado |

---

## 2. 📋 Regras de negócio levantadas

### Funcionalidade 1 – Login
| ID | Regra |
|---|---|
| RN01 | O usuário só acessa o catálogo informando usuário e senha válidos. |
| RN02 | Credenciais que não correspondem a um cadastro exibem a mensagem de erro de credenciais inválidas e não autenticam. |
| RN03 | Usuário com acesso bloqueado não pode entrar, e o sistema informa o bloqueio. |
| RN04 | Usuário e senha são obrigatórios; o sistema valida primeiro o usuário e depois a senha. |
| RN05 | O usuário autenticado pode encerrar a sessão pelo menu lateral e retorna à tela de login. |

### Funcionalidade 2 – Catálogo e Carrinho
| ID | Regra |
|---|---|
| RN06 | Ao adicionar um produto, o botão muda para "Remove" e o ícone do carrinho exibe a quantidade de itens. |
| RN07 | É possível adicionar vários produtos; o carrinho lista todos os itens adicionados. |
| RN08 | Um produto pode ser removido pelo carrinho; sem itens, o contador desaparece. |
| RN09 | O catálogo pode ser ordenado por preço (menor para maior e vice-versa). |
| RN10 | Ao clicar no nome do produto, abre-se a página de detalhe, com opção de voltar ao catálogo. |

### Funcionalidade 3 – Checkout
| ID | Regra |
|---|---|
| RN11 | Nome é obrigatório para avançar no checkout. |
| RN12 | Sobrenome é obrigatório para avançar no checkout. |
| RN13 | CEP (Postal Code) é obrigatório para avançar no checkout. |
| RN14 | O resumo do pedido exibe os itens, o subtotal e o total (subtotal + imposto de 8%). |
| RN15 | Ao finalizar, o sistema exibe a confirmação do pedido e esvazia o carrinho. |

---

## 3. 🗺️ Mapeamento dos casos de teste

### Login (`cypress/e2e/login.cy.js`)
| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT01 | RN01 | Login com credenciais válidas | Redireciona para `/inventory.html`, título "Products" e produtos listados |
| CT02 | RN05 | Logout pelo menu lateral | Retorna à tela de login com o botão "Login" visível |
| CT03 | RN02 | Login com senha inválida | Mensagem "Username and password do not match any user in this service" |
| CT04 | RN03 | Login com `locked_out_user` | Mensagem de usuário bloqueado e permanência fora do catálogo |
| CT05 | RN04 | Login com campos vazios | "Username is required"; ao informar só o usuário, "Password is required" |

### Catálogo e Carrinho (`cypress/e2e/carrinho.cy.js`)
| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT06 | RN06 | Adicionar um produto | Badge do carrinho = 1 e botão "Remove" visível |
| CT07 | RN07 | Adicionar dois produtos | Badge = 2 e dois itens listados no carrinho |
| CT08 | RN08 | Remover produto pelo carrinho | Item some e o badge deixa de existir |
| CT09 | RN09 | Ordenar por preço (menor → maior) | Preços exibidos em ordem crescente |
| CT10 | RN10 | Abrir detalhe do produto e voltar | URL de detalhe, nome correto e retorno ao catálogo |

### Checkout (`cypress/e2e/checkout.cy.js`)
| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT11 | RN11 | Continuar sem nome | "First Name is required" |
| CT12 | RN12 | Continuar sem sobrenome | "Last Name is required" |
| CT13 | RN13 | Continuar sem CEP | "Postal Code is required" |
| CT14 | RN14 | Dados válidos – resumo do pedido | Item "Sauce Labs Backpack", subtotal $29.99 e total $32.39 |
| CT15 | RN15 | Finalizar compra | "Thank you for your order!", carrinho vazio e retorno ao catálogo |

---

## 4. 🧱 Boas práticas aplicadas

- **Sem esperas fixas:** nenhum `cy.wait(ms)`. A sincronização usa o retry nativo do Cypress (`should`, `contains`, `have.length`).
- **Seletores estáveis:** prioridade para `data-test`, centralizados no comando `cy.getByTest()`.
- **Comandos customizados** (`cypress/support/commands.js`): `loginUI`, `loginSession`, `addToCart`.
- **Sessão em cache** (`cy.session`) nos fluxos que não testam o login, deixando a execução mais rápida.
- **Dados externalizados** em `cypress/fixtures/users.json`.
- **Testes independentes:** cada teste prepara seu próprio estado.

Para conferir que não há esperas fixas:
```bash
# Linux/Mac
grep -rn "cy.wait(" cypress/
# Windows (PowerShell)
Select-String -Path "cypress\**\*.js" -Pattern "cy.wait\("
```
A saída deve ser vazia.

---

## 5. 📁 Estrutura do projeto

```
QA-Cypress/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js
│   │   ├── carrinho.cy.js
│   │   └── checkout.cy.js
│   ├── fixtures/
│   │   └── users.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

---

## 6. ⚙️ Como instalar e executar

### Pré-requisitos
- [Node.js](https://nodejs.org) versão 18 ou superior (LTS)
- [Git](https://git-scm.com)
- Navegador Google Chrome (opcional, o Electron do Cypress também funciona)

Confira as versões:
```bash
node -v
npm -v
```

### Instalação
```bash
git clone https://github.com/AlyLimah/QA-Cypress.git
cd QA-Cypress
npm install
```

### Execução

| Objetivo | Comando |
|---|---|
| Modo interativo (interface gráfica) | `npm run cy:open` |
| Todos os testes em modo headless | `npm run cy:run` |
| Headless no Chrome | `npm run cy:run:chrome` |
| Apenas uma funcionalidade | `npx cypress run --spec "cypress/e2e/login.cy.js"` |

No modo interativo: clique em **E2E Testing**, escolha o navegador e selecione o arquivo de teste.

### Problemas comuns
- **`Cypress executable not found`:** rode `npx cypress install`.
- **`package.json not found`:** confirme que o terminal está dentro da pasta que contém o `package.json`.

---

## 7. 📄 Licença
Projeto acadêmico, desenvolvido para fins de estudo.
