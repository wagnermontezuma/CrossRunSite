
# CrossRun Team Six Product Requirements Document (PRD)

## 1. Metas e Contexto de Fundo

### Metas
* Ser o hub digital central da comunidade CrossRun.
* Atrair novos membros de forma eficaz.
* Facilitar a organização de treinos e eventos.
* Fomentar o engajamento e a interação entre os membros.
* Estabelecer uma base para futuras iniciativas de monetização (venda de produtos).

### Contexto de Fundo
A CrossRun é uma equipe de corrida e CrossFit que valoriza a amizade e a superação. Atualmente, a equipe carece de uma plataforma digital unificada, o que fragmenta a comunicação e a organização. Este projeto visa resolver esse problema criando um site interativo e "mobile-first" que servirá como o principal ponto de encontro da comunidade, refletindo o profissionalismo e a energia da equipe e se destacando dos sites estáticos concorrentes.

### Log de Alterações
| Data | Versão | Descrição | Autor |
| :--- | :--- | :--- | :--- |
| 03/08/2025 | 1.0 | Criação inicial do PRD | John (PM) |

## 2. Requisitos

### Requisitos Funcionais (FR)
* **FR1:** O site deve exibir uma página "Nossa História" com a identidade e os valores da equipe CrossRun.
* **FR2:** O site deve apresentar um calendário com os próximos treinos e eventos.
* **FR3:** Usuários (inicialmente, qualquer visitante) devem poder confirmar presença em um evento (um simples "Vou" ou sistema similar).
* **FR4:** O site deve exibir uma galeria de fotos integrada com o feed do Instagram da equipe.
* **FR5:** O site deve ter um formulário de contato e uma página "Junte-se a Nós" para capturar o interesse de novos membros.
* **FR6:** Usuários devem poder se registrar na plataforma criando uma conta com nome, e-mail e senha.
* **FR7:** Usuários registrados devem poder fazer login e logout da sua conta.
* **FR8:** Usuários logados devem poder visualizar e editar um perfil básico (nome, foto).

### Requisitos Não Funcionais (NFR)
* **NFR1:** O site deve ser totalmente responsivo, com uma experiência de uso excelente em dispositivos móveis (mobile-first).
* **NFR2:** O design do site deve ser moderno, profissional e alinhado com a identidade visual da CrossRun.
* **NFR3:** O tempo de carregamento das páginas principais não deve exceder 3 segundos em uma conexão 4G.
* **NFR4:** Os dados dos usuários (informações de perfil, senhas) devem ser armazenados de forma segura.

## 3. Metas de Design da Interface do Usuário (UI/UX)

### Visão Geral de UX (Experiência do Usuário)
A experiência do usuário deve ser acolhedora, motivadora e moderna. O site deve ser intuitivo, fazendo com que novos visitantes se sintam bem-vindos e membros atuais encontrem facilmente o que precisam. A "vibe" deve ser de energia e comunidade.

### Telas e Visualizações Principais
* Página Inicial
* Calendário de Eventos
* Galeria de Fotos
* Página de Cadastro e Login
* Página de Perfil do Membro
* Página "Junte-se a Nós" / Contato

### Identidade Visual (Branding)
O design será guiado pelo logo e pela estética visual fornecida (tema escuro com detalhes em neon Azul Turquesa e Rosa Magenta), aplicando as fontes Rajdhani (títulos) e Inter (corpo).

## 4. Suposições Técnicas

### Estrutura do Repositório: Monorepo
* **O que é:** Manteremos todo o código do projeto (frontend, backend, etc.) em um único repositório central.
* **Por que:** Facilita o compartilhamento de código e a gestão do projeto.

### Arquitetura de Serviços: Monolito
* **O que é:** O backend do site será construído como uma única aplicação unificada.
* **Por que:** Para o escopo do nosso MVP, esta abordagem é a mais rápida para desenvolver e mais simples de manter.

### Requisitos de Teste: Testes Unitários + Testes de Integração
* **O que é:** Vamos garantir que as menores partes do código e a forma como elas se conectam sejam testadas automaticamente.
* **Por que:** Oferece um ótimo equilíbrio entre garantir a qualidade e manter a agilidade.

## 5. Lista de Épicos

### Épico 1: Fundação e Presença Online
* **Objetivo:** Estabelecer a estrutura inicial do projeto e lançar as páginas públicas essenciais que apresentam a equipe CrossRun ao mundo.

### Épico 2: Gestão de Eventos e Comunidade (MVP)
* **Objetivo:** Implementar as funcionalidades de registro e login, permitindo que os membros interajam com o calendário de eventos e gerenciem seus perfis.

## 6. Detalhamento dos Épicos

### Épico 1: Fundação e Presença Online

#### História 1.1: Configuração Inicial do Projeto
**Como** um desenvolvedor, **Eu quero** configurar a estrutura base do projeto web, **Para que** a equipe possa começar a construir as funcionalidades.
* **Critérios de Aceitação:**
    1. Repositório Git inicializado.
    2. Estrutura de pastas básica criada.
    3. Framework web instalado e página "Olá, Mundo" funcionando.

#### História 1.2: Criação da Página "Nossa História"
**Como** um visitante, **Eu quero** ver uma página "Nossa História", **Para que** eu possa entender a identidade da CrossRun.
* **Critérios de Aceitação:**
    1. Página acessível pelo menu principal.
    2. A página exibe o texto e a identidade da equipe.
    3. O design é responsivo.

#### História 1.3: Integração da Galeria de Fotos do Instagram
**Como** um visitante, **Eu quero** ver uma galeria com as fotos recentes, **Para que** eu possa me conectar visualmente com as atividades.
* **Critérios de Aceitação:**
    1. Página "Galeria" acessível pelo menu.
    2. A página exibe as últimas fotos do feed do Instagram.
    3. A galeria é responsiva.

#### História 1.4: Criação da Página "Junte-se a Nós"
**Como** um potencial novo membro, **Eu quero** uma página "Junte-se a Nós" com um formulário, **Para que** eu possa expressar meu interesse.
* **Critérios de Aceitação:**
    1. Página acessível.
    2. Formulário com Nome, E-mail, Mensagem.
    3. Validação de e-mail.
    4. Mensagem de confirmação após envio.
    5. Dados do formulário são enviados para um e-mail da equipe.

### Épico 2: Gestão de Eventos e Comunidade (MVP)

#### História 2.1: Implementação do Sistema de Registro de Usuário
**Como** um novo membro, **Eu quero** me registrar no site, **Para que** eu possa ter acesso às funcionalidades da comunidade.
* **Critérios de Aceitação:**
    1. Página de "Registro" pública.
    2. Formulário solicita Nome, E-mail, Senha.
    3. Senha com requisitos mínimos de segurança.
    4. Novo usuário é criado no banco de dados.
    5. Usuário é redirecionado para login com mensagem de sucesso.

#### História 2.2: Implementação do Sistema de Login e Logout
**Como** um membro registrado, **Eu quero** fazer login e logout, **Para que** eu possa acessar a área restrita e proteger minha sessão.
* **Critérios de Aceitação:**
    1. Página de "Login" acessível.
    2. Sistema valida as credenciais.
    3. Em caso de sucesso, redireciona para o perfil.
    4. Em caso de falha, exibe erro.
    5. Usuário logado tem opção de "Sair".

#### História 2.3: Criação da Página de Perfil do Membro
**Como** um membro logado, **Eu quero** ter uma página de perfil, **Para que** eu possa ver e gerenciar minhas informações.
* **Critérios de Aceitação:**
    1. Usuário é levado ao perfil após o login.
    2. Página exibe nome e foto do usuário.
    3. Deve haver opção para editar o perfil.
    4. Página acessível apenas por usuários autenticados.

#### História 2.4: Criação do Calendário de Eventos
**Como** um membro, **Eu quero** ver um calendário com os eventos, **Para que** eu possa me planejar.
* **Critérios de Aceitação:**
    1. Página "Eventos" acessível no menu.
    2. Exibe uma lista ou calendário visual dos eventos.
    3. Cada evento mostra Nome, Data, Hora e Local.

#### História 2.5: Implementação da Confirmação de Presença em Eventos
**Como** um membro logado, **Eu quero** confirmar minha presença em um evento, **Para que** a equipe saiba que vou participar.
* **Critérios de Aceitação:**
    1. Usuário logado vê um botão "Vou Participar".
    2. Ao clicar, a presença é registrada no sistema.
    3. O botão muda de estado para "Presença Confirmada".
    4. Usuários não logados são incentivados a fazer login.

## 7. Relatório de Resultados do Checklist
* **Status:** ✅ PASSOU
* **Comentário:** O PRD foi validado em todas as seções e está completo, consistente e pronto para guiar as próximas fases do projeto.

## 8. Próximos Passos
* **Diretriz para a Especialista em UX (Sally):** Usar este PRD como base para criar a Especificação de UI/UX.
* **Diretriz para o Arquiteto (Winston):** Após a Spec de UI/UX, usar ambos os documentos para projetar a Arquitetura Full-Stack.
