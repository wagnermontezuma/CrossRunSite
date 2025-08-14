
# CrossRun Team Six - Especificação de UI/UX

## 1. Metas e Princípios Gerais de UX

### Personas de Usuário Alvo
* **Membros Atuais:** Buscam eficiência e acesso rápido a informações relevantes (treinos, eventos, resultados).
* **Potenciais Novos Membros:** Precisam de um caminho claro, acolhedor e informativo para conhecer e se juntar à equipe.
* **Visitantes (Amigos/Familiares/Patrocinadores):** Querem uma visão geral atraente das atividades e conquistas da equipe.

### Metas de Usabilidade
* **Facilidade de Aprendizagem:** Um novo visitante deve entender como navegar no site e encontrar as informações principais em menos de um minuto.
* **Eficiência de Uso:** Um membro deve conseguir se inscrever em um evento com o mínimo de cliques possível.
* **Prevenção de Erros:** Formulários devem ter validações claras para evitar envios incorretos.

### Princípios de Design
1.  **Comunidade em Primeiro Lugar:** O design deve promover a interação e destacar os membros, reforçando o sentimento de família.
2.  **Clareza e Simplicidade:** Informações devem ser fáceis de encontrar e consumir. Menos é mais.
3.  **Energia e Motivação:** A estética visual deve refletir a paixão e a força da CrossRun.

## 2. Arquitetura da Informação (IA)

### Mapa do Site
```mermaid
graph TD
    A[Página Inicial] --> B[Nossa História];
    A --> C[Eventos];
    A --> D[Galeria];
    A --> E[Junte-se a Nós];
    A --> F{Área de Membros};

    F --> G[Login];
    F --> H[Registro];
    G --> I[Página de Perfil];
````

### Estrutura de Navegação

  * **Menu Principal (Sempre visível):** Início, Nossa História, Eventos, Galeria, Junte-se a Nós.
  * **Navegação do Usuário (Canto superior direito):** Um botão de "Login" para visitantes, que se transforma em um ícone de perfil (com acesso à "Página de Perfil" e "Sair") após o login.

## 3\. Fluxos de Usuário

### Fluxo 1: Registro de Novo Membro

  * **Objetivo:** Criar uma conta para ter acesso às funcionalidades da comunidade.
  * **Diagrama:**
    ```mermaid
    graph TD
        A(Visitante clica em "Registrar") --> B[Abre a página de Registro];
        B --> C{Preenche o formulário};
        C --> D[Clica em "Criar Conta"];
        D --> E{Sistema valida os dados};
        E -- Dados Válidos --> F[Cria o usuário];
        F --> G[Exibe mensagem de sucesso];
        G --> H[Redireciona para o Login];
        E -- Dados Inválidos --> I[Exibe mensagem de erro];
        I --> C;
    ```

### Fluxo 2: Confirmação de Presença em Evento

  * **Objetivo:** Membro logado confirma que irá participar de um evento.
  * **Diagrama:**
    ```mermaid
    sequenceDiagram
        participant Usuário Logado
        participant Frontend
        participant API Backend

        Usuário Logado->>Frontend: Clica em "Vou Participar"
        Frontend->>API Backend: POST /events/{id}/attend (com token)
        API Backend-->>Frontend: Retorna sucesso
        Frontend->>Usuário Logado: Atualiza a interface (botão muda de estado)
    ```

## 4\. Wireframes e Mockups

### Wireframe Conceitual: Página de Eventos

  * **Propósito:** Apresentar de forma clara e organizada todos os treinos e eventos futuros.
  * **Elementos Principais:** Cabeçalho, Título da Página ("Nossos Próximos Eventos"), Filtros Rápidos (Todos, Treinos, Corridas), Lista de Eventos em formato de "cards", Botão "Carregar Mais", Rodapé.
  * **Interação:** Filtros atualizam a lista sem recarregar a página.

## 5\. Biblioteca de Componentes / Design System

  * **Abordagem:** Usar uma biblioteca de componentes de mercado e personalizá-la com a identidade visual da CrossRun para agilizar o desenvolvimento e garantir consistência.
  * **Componentes Principais:** Botão, Card de Evento, Campo de Formulário, Cabeçalho/Menu de Navegação.

## 6\. Identidade Visual e Guia de Estilo

### Paleta de Cores

| Tipo de Cor | Código Hex | Descrição |
| :--- | :--- | :--- |
| **Primária** | `#00F0FF` | Azul Turquesa Neon |
| **Acento** | `#FF1BCF` | Rosa Magenta Neon |
| **Fundo** | `#0D0D0D` | Preto Profundo |
| **Tipografia**| `#E0E0E0` | Cinza-Claro |

### Tipografia (Fontes)

  * **Fonte de Título:** Rajdhani
  * **Fonte de Corpo:** Inter

## 7\. Requisitos de Acessibilidade

  * **Padrão:** WCAG 2.1 Nível AA.
  * **Requisitos Chave:** Bom contraste de cores, navegação completa por teclado, compatibilidade com leitores de tela e descrições alternativas para imagens.

## 8\. Estratégia de Responsividade

  * **Abordagem:** Mobile-first, garantindo uma experiência excelente em celulares.
  * **Breakpoints:** Layouts adaptáveis para Celular, Tablet e Desktop.
  * **Padrões:** Conteúdo em coluna única em telas menores, menu "sanduíche" (☰) em celulares.

## 9\. Animações e Micro-interações

  * **Princípios:** Animações devem ser rápidas, sutis e funcionais.
  * **Exemplos:** Efeitos "hover" em itens clicáveis, transições de página suaves, carregamento progressivo de conteúdo.

## 10\. Considerações de Performance

  * **Metas:** Carregamento de página em menos de 3 segundos.
  * **Estratégias:** Otimização de imagens (formatos modernos como WebP) e Carregamento Progressivo (Lazy Loading).

## 11\. Próximos Passos

  * **Checklist de Handoff:**
      * [x] Fluxos de Usuário mapeados.
      * [x] Inventário de componentes definido.
      * [x] Requisitos de Acessibilidade estabelecidos.
      * [x] Estratégia de Responsividade aprovada.
      * [x] Diretrizes de Identidade Visual criadas.
      * [x] Metas de Performance definidas.

<!-- end list -->
