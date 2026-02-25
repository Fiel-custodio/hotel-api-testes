Hotel Booking API – Testes Automatizados com Cypress
Sobre o Projeto

Este projeto tem como objetivo automatizar os principais fluxos da API pública Restful Booker, utilizada para gerenciamento de reservas de hotel.

A automação foi desenvolvida após a conclusão da fase de testes manuais, que permitiu validar os fluxos críticos do sistema e identificar instabilidades no ambiente.

O foco principal é garantir a qualidade da API através de testes regressivos automatizados, assegurando que funcionalidades essenciais permaneçam estáveis após alterações no sistema.

Objetivo da Automação

Validar autenticação de administrador

Garantir funcionamento do fluxo completo de reservas

Executar testes regressivos automatizados

Preparar o projeto para execução em pipeline CI/CD

Escopo Automatizado
Fluxos Positivos

Autenticação de administrador

Buscar todas as reservas

Buscar reserva por ID

Criar nova reserva

Alterar reserva existente

Excluir reserva

Fluxos Condicionados ao Ambiente

Testes negativos de criação (API apresenta instabilidade eventual – erro 500)

Cenários dependentes de estado prévio inconsistente

Documentação

- [Testes Manuais](./docs/testes-manuais.md)

Arquitetura do Projeto
cypress/

 ├── e2e/
 
 │   ├── auth/
 
 │   │   └── auth.cy.js
 
 │   ├── booking/
 
 │   │   ├── create-booking.cy.js
 
 │   │   ├── get-booking.cy.js
 
 │   │   ├── update-booking.cy.js
 
 │   │   └── delete-booking.cy.js
 
 │   └── regression.cy.js
 
 │
 
 ├── fixtures/
 
 │   ├── booking-valid.json
 
 │   ├── booking-invalid.json
 
 │   └── credentials.json
 
 │
 
 ├── support/
 
 │   ├── commands.js
 
 │   └── e2e.js
 
 │
 
 └── api/
 
     └── routes.js
     

Organização

e2e → Casos de teste organizados por domínio funcional

fixtures → Payloads reutilizáveis

support → Comandos customizados e configurações globais

api → Centralização de rotas

Essa estrutura permite escalabilidade e manutenção facilitada.

Tecnologias Utilizadas

Node.js

Cypress

Postman (fase exploratória)

Git

GitHub

Como Executar o Projeto
1️⃣ Clonar o repositório
git clone <url-do-repositorio>

2️⃣ Instalar dependências
npm install

3️⃣ Executar modo interativo
npm run cy:open

4️⃣ Executar modo headless
npm run cy:run

5️⃣ Executar suíte de regressão
npm run cy:regression

Estratégia de Regressão

A suíte de regressão contempla os fluxos críticos da API:

Geração de token

Criação de reserva

Consulta da reserva criada

Atualização da reserva

Exclusão da reserva

Essa abordagem garante validação completa do ciclo de vida da reserva.

Cobertura de Testes
Funcionalidade	Status
Autenticação	Automatizado
Buscar reservas	Automatizado
Buscar por ID	Automatizado
Criar reserva	Automatizado
Atualizar reserva	Automatizado
Excluir reserva	Automatizado
Testes negativos criação	Parcial (instabilidade da API)
Limitações do Ambiente

A API utilizada é pública e não possui SLA garantido.
Durante os testes manuais foram identificadas instabilidades ocasionais (HTTP 500), impactando alguns cenários negativos.

A automação considera essa característica do ambiente.

Possíveis Evoluções

Integração com pipeline CI/CD (GitHub Actions)

Geração de relatórios automatizados

Testes de contrato

Mock de API para cenários negativos

Geração dinâmica de dados
