
# CrossRun Team Six - Documento de Arquitetura Full-Stack

## 1. Introdução e Arquitetura de Alto Nível

### Base de Código Inicial
A arquitetura deste projeto partirá de uma base de código pré-existente gerada pela ferramenta de IA Perplexity, consistindo em uma aplicação de página única (SPA) estática construída com HTML, CSS e JavaScript (vanilla).

### Resumo Técnico
A arquitetura adotada será um modelo **desacoplado (decoupled)**. Teremos um **frontend estático** de alta performance, responsável pela apresentação visual, que consumirá dados e serviços de um **backend de API REST** robusto e independente, responsável por toda a lógica de negócios e persistência de dados.

### Diagrama de Alto Nível
```mermaid
graph TD
    subgraph "Navegador do Usuário"
        A[HTML / CSS / JS]
    end

    subgraph "Backend (Nuvem)"
        B[API REST (Django on Firebase)]
        C[Banco de Dados (Firestore)]
    end

    A --"Faz chamadas (Ex: login, buscar eventos)"--> B;
    B --"Lê e escreve dados"--> C;
````

## 2\. Pilha de Tecnologias (Tech Stack)

| Categoria | Tecnologia Proposta | Propósito e Racionalidade |
| :--- | :--- | :--- |
| **Frontend** | HTML, CSS, JavaScript (ES6+) | **Base do site.** Usaremos a estrutura já gerada, que é leve e performática. |
| **Backend (Linguagem)** | **Python** | Conforme sua preferência. Uma linguagem poderosa com um vasto ecossistema para web. |
| **Backend (Framework)**| **Django** | Conforme sua preferência. Um framework "baterias inclusas" que oferece alta segurança e desenvolvimento rápido. |
| **Banco de Dados** | **Firestore (via Firebase)** | É o banco de dados NoSQL nativo do Firebase, perfeitamente integrado e com escalabilidade automática. |
| **Autenticação** | **Firebase Authentication** | É o serviço de autenticação nativo do Firebase. Ele simplifica enormemente o processo de login/registro. |
| **Hospedagem (Frontend)** | Vercel | **Onde o site ficará no ar.** Plataforma otimizada para sites de frontend, oferecendo performance global. |
| **Hospedagem (Backend)** | **Google Firebase** | Conforme sua preferência. Oferece uma plataforma integrada que simplifica a infraestrutura. |
| **Testes** | Jest (Frontend) / PyTest (Backend) | **Garantia de qualidade.** Ferramentas padrão para testes automatizados em seus respectivos ecossistemas. |

## 3\. Modelos de Dados

  * **`User` (Usuário):** Representa um membro da equipe. Contém `userId`, `name`, `email`, `profilePictureUrl`, `createdAt`.
  * **`Event` (Evento):** Representa um treino ou evento. Contém `eventId`, `title`, `date`, `location`, `description`.
  * **`EventAttendance` (Presença em Evento):** Liga um `User` a um `Event`. Contém `attendanceId`, `userId`, `eventId`, `confirmedAt`.

## 4\. Especificação da API (Endpoints Principais)

  * **Autenticação:** `POST /register`, `POST /login`
  * **Eventos:** `GET /events`, `GET /events/{id}`
  * **Presença em Eventos:** `POST /events/{id}/attend`, `GET /events/{id}/attendees`
  * **Perfis de Usuário:** `GET /users/me`, `PUT /users/me`

## 5\. Componentes Lógicos

  * **Frontend (Aplicação Estática):** Renderiza a interface e se comunica com a API.
  * **API Backend (Serviço Django):** Processa requisições, aplica regras de negócio e interage com o banco de dados.
  * **Firebase Authentication:** Gerencia registro, login e sessões de usuários.
  * **Firestore (Banco de Dados):** Armazena todos os dados da aplicação.

### Diagrama de Interação

```mermaid
graph TD
    A[Usuário] -- Interage com --> B[Frontend];
    B -- Faz chamadas à API --> C[API Backend];
    C -- Usa para validar usuários --> D[Firebase Authentication];
    C -- Lê e escreve dados em --> E[Firestore];
```

## 6\. APIs Externas

  * **API: Exibição do Feed do Instagram**
      * **Propósito:** Buscar e exibir as fotos do feed da CrossRun na página "Galeria".
      * **Abordagem Recomendada:** Usar um serviço intermediário de widget (ex: Elfsight) para simplificar o desenvolvimento e a manutenção.

## 7\. Fluxos de Trabalho Principais

### Fluxo 1: Registro de Novo Usuário

```mermaid
sequenceDiagram
    participant Usuário
    participant Frontend
    participant API Backend (Django)
    participant Firebase Auth
    participant Firestore DB

    Usuário->>Frontend: Preenche formulário e clica em "Registrar"
    Frontend->>API Backend: POST /register com os dados
    API Backend->>Firebase Auth: Solicita criação de usuário
    Firebase Auth-->>API Backend: Retorna sucesso com o userId
    API Backend->>Firestore DB: Salva informações adicionais do usuário
    Firestore DB-->>API Backend: Confirma que salvou
    API Backend-->>Frontend: Retorna sucesso
    Frontend->>Usuário: Exibe "Registro bem-sucedido!"
```

### Fluxo 2: Confirmação de Presença em Evento

```mermaid
sequenceDiagram
    participant Usuário Logado
    participant Frontend
    participant API Backend (Django)
    participant Firestore DB

    Usuário Logado->>Frontend: Clica em "Vou Participar"
    Frontend->>API Backend: POST /events/{id}/attend (com token)
    API Backend->>API Backend: Valida o token de autenticação
    API Backend->>Firestore DB: Cria registro de presença
    Firestore DB-->>API Backend: Confirma criação
    API Backend-->>Frontend: Retorna sucesso
    Frontend->>Usuário Logado: Atualiza a interface
```
