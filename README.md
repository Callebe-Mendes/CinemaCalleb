# 🎬 CineCallebe - Sistema Web de Controle de Cinema

## 📋 Descrição

**CineCallebe** é um sistema web robusto e funcional para gerenciar cinema, desenvolvido com **HTML**, **CSS**, **Bootstrap** e **JavaScript**, utilizando **LocalStorage** para armazenamento de dados.

O sistema permite gerenciar filmes, salas de projeção, sessões de cinema e vendas de ingressos de forma intuitiva e segura.

---

## ✨ Características Principais

### 🎥 Gerenciamento de Filmes
- ✅ Cadastrar novos filmes
- ✅ Armazenar informações: Nome, Gênero (2D, 3D, IMAX), Duração, Data de Lançamento e Classificação Indicativa
- ✅ Listar todos os filmes
- ✅ Deletar filmes

### 🎪 Gerenciamento de Salas
- ✅ Cadastrar salas de projeção
- ✅ Definir capacidade de lugares
- ✅ Registrar localização das salas
- ✅ Acompanhar disponibilidade de lugares
- ✅ Deletar salas (com cascata para sessões)

### ⏰ Gerenciamento de Sessões
- ✅ Agendar sessões de cinema
- ✅ Associar filme a sala
- ✅ Definir data e hora (10:00, 12:30, 15:00, 17:30, 20:00, 22:30)
- ✅ Definir preço do ingresso
- ✅ Controlar disponibilidade de lugares
- ✅ Deletar sessões

### 🎫 Venda de Ingressos
- ✅ Vender ingressos em lote
- ✅ Registrar cliente
- ✅ Selecionar tipo de pagamento (Cartão, Pix, Dinheiro)
- ✅ Calcular total automaticamente
- ✅ Atualizar disponibilidade de places
- ✅ Consultar histórico de vendas

### 📊 Relatórios e Análises
- ✅ Dashboard com resumo de estatísticas
- ✅ Visualizar sessões disponíveis
- ✅ Filtrar por filme, data e hora
- ✅ Indicador visual de ocupação
- ✅ Resumo de vendas (Total de ingressos, Faturamento, Ticket Médio)

---

## 🎨 Design e Interface

### Tema Vermelho e Preto
- **Cores Primárias**: Vermelho (#dc3545) e Preto (#1a1a1a)
- **Tema Dark Mode**: Interface moderna e confortável
- **Responsivo**: Funciona em desktop, tablet e mobile
- **Bootstrap 5**: Framework CSS robusto

### Elementos Visuais
- Cards com efeito hover e sombras
- Botões com transições suaves
- Barra de navegação elegante
- Scrollbar customizada
- Formulários com validação visual
- Ícones emoji intuitivos

---

## 💾 Armazenamento Local

### LocalStorage Utilizado
```
cinecalebe_filmes    → Array de filmes cadastrados
cinecalebe_salas     → Array de salas cadastradas
cinecalebe_sessoes   → Array de sessões agendadas
cinecalebe_ingressos → Array de ingressos vendidos
```

### Estrutura de Dados

#### Filme
```javascript
{
  id: timestamp,
  nome: "Nome do Filme",
  genero: "2D|3D|IMAX",
  duracao: 120,  // em minutos
  dataLancamento: "2026-03-30",
  classificacao: "L|10|12|14|16|18"
}
```

#### Sala
```javascript
{
  id: timestamp,
  nome: "Sala 1",
  capacidade: 100,
  localizacao: "Andar 2",
  lugaresDisponiveis: 100
}
```

#### Sessão
```javascript
{
  id: timestamp,
  filmeId: timestamp,
  filmeName: "Nome do Filme",
  salaId: timestamp,
  salaNome: "Sala 1",
  data: "2026-03-30",
  hora: "20:00",
  preco: 35.00,
  lugaresDisponiveis: 50,
  lugaresVendidos: 50
}
```

#### Ingresso
```javascript
{
  id: timestamp,
  sessaoId: timestamp,
  filmeName: "Nome do Filme",
  nomeCliente: "João Silva",
  quantidade: 2,
  preco: 35.00,
  total: 70.00,
  tipoPagamento: "Cartão|Pix|Dinheiro",
  data: "30/03/2026",
  hora: "14:30:45"
}
```

---

## 📋 Páginas do Sistema

### 1. **index.html** - Página Inicial
- Bem-vindo ao sistema
- Resumo de estatísticas
- Links de atalho para funcionalidades
- Informações dos módulos

### 2. **cadastro-filmes.html** - Gerenciar Filmes
- Formulário para adicionar filmes
- Lista de filmes cadastrados
- Opção de deletar filmes

### 3. **cadastro-salas.html** - Gerenciar Salas
- Formulário para adicionar salas
- Lista de salas com informações de ocupação
- Opção de deletar salas

### 4. **cadastro-sessoes.html** - Agendar Sessões
- Formulário para agendar sessões
- Seleção dinâmica de filmes e salas
- Lista de sessões agendadas
- Visualização de lugares disponíveis

### 5. **venda-ingressos.html** - Vender Ingressos
- Formulário para vender ingressos
- Seleção de sessão e quantidade
- Dados do cliente e pagamento
- Histórico de vendas
- Resumo de estatísticas de vendas

### 6. **listagem-sessoes.html** - Sessões Disponíveis
- Visualização de todas as sessões
- Filtros por filme, data e hora
- Cards informativos de sessões
- Indicador visual de ocupação
- Links para venda de ingressos

---

## 🚀 Como Utilizar

### Instalação
1. Faça download ou clone o projeto
2. Coloque a pasta `CineCallebe` em um local acessível
3. Abra o arquivo `index.html` em um navegador web

### Navegação
- **Menu Superior**: Acesso rápido a todas as funcionalidades
- **Links Inter-páginas**: Navegação entre módulos via `href`
- **Botões Contextuais**: Ações diretas dentro de cada página

### Fluxo Recomendado

#### 1. Preparar o Cinema
```
Cadastro de Filmes → Cadastro de Salas → Cadastro de Sessões
```

#### 2. Vender Ingressos
```
Venda de Ingressos → Consultar Disponibilidade
```

#### 3. Acompanhar
```
Página Inicial (Resumo) → Listagem de Sessões (Filtros)
```

---

## 🛠️ Funcionalidades Técnicas

### Validação de Dados
- ✅ Campos obrigatórios validados
- ✅ Tipos de dados verificados
- ✅ Feedback visual ao usuário

### Integridade Referencial
- ✅ Ao deletar sala, sessões associadas são removidas
- ✅ Ao remover venda, lugares são devolvidos à sessão
- ✅ Validação de disponibilidade em tempo real

### Performance
- ✅ Uso eficiente de localStorage
- ✅ Sem requisições HTTP (offline-first)
- ✅ Carregamento rápido de dados
- ✅ Animações suaves e responsivas

### Segurança
- ✅ Dados armazenados localmente (sem servidor)
- ✅ Validação de entrada em formulários
- ✅ Confirmação antes de deletar dados
- ✅ Sem exposição de dados sensíveis

---

## 📁 Estrutura do Projeto

```
CineCallebe/
├── index.html                 # Página inicial
├── cadastro-filmes.html      # Gerenciar filmes
├── cadastro-salas.html       # Gerenciar salas
├── cadastro-sessoes.html     # Agendar sessões
├── venda-ingressos.html      # Vender ingressos
├── listagem-sessoes.html     # Listar sessões
├── css/
│   └── style.css             # Estilos (tema vermelho/preto)
├── js/
│   └── app.js                # Funções compartilhadas
└── README.md                 # Este arquivo
```

---

## 🎯 Requisitos Atendidos

- ✅ **Nome**: CineCallebe
- ✅ **Cores**: Tema Vermelho e Preto
- ✅ **Robustez**: Validações, tratamento de erros, integridade referencial
- ✅ **Funcionalidade**: Todas as funcionalidades documentadas implementadas
- ✅ **HTML/CSS/JS**: Estrutura completa e moderna
- ✅ **Bootstrap**: Framework responsivo
- ✅ **LocalStorage**: Armazenamento persistente
- ✅ **Navegação**: Links entre páginas
- ✅ **Interface**: Intuitiva e profissional

---

## 💡 Exemplos de Uso

### Adicionar um Filme
1. Acesse o menu "Filmes"
2. Preencha o formulário com dados do filme
3. Clique em "Adicionar Filme"
4. O filme aparecerá na lista

### Agendar uma Sessão
1. Certifique-se de ter cadastrado filmes e salas
2. Acesse o menu "Sessões"
3. Selecione filme, sala, data, hora e preço
4. Clique em "Agendar Sessão"

### Vender Ingresso
1. Acesse o menu "Vender Ingressos"
2. Selecione uma sessão disponível
3. Digite a quantidade e dados do cliente
4. Escolha o tipo de pagamento
5. Clique em "Confirmar Venda"

---

## 🔧 Manutenção

### Limpar Todos os Dados
- Na página inicial, clique em "Limpar Dados"
- Confirme a ação (não pode ser desfeita)

### Exportar Dados (Função Disponível)
- Use a função `exportarDados()` via console do navegador
- Salve o JSON para backup

### Importar Dados (Função Disponível)
- Use a função `importarDados(jsonData)` via console
- Passe o JSON exportado anteriormente

---

## 📊 API de Funções Disponíveis

O arquivo `js/app.js` fornece funções reutilizáveis:

```javascript
// Gerenciamento de Filmes
obterFilmes()
adicionarFilmeAoStorage(filme)
deletarFilmeDoStorage(id)

// Gerenciamento de Salas
obterSalas()
adicionarSalaAoStorage(sala)
deletarSalaDoStorage(id)

// Gerenciamento de Sessões
obterSessoes()
adicionarSessaoAoStorage(sessao)
deletarSessaoDoStorage(id)
atualizarSessaoNoStorage(id, atualizacoes)

// Gerenciamento de Ingressos
obterIngressos()
adicionarIngressoAoStorage(ingresso)
deletarIngressoDoStorage(id)

// Utilidades
obterEstatisticas()
formatarData(data)
formatarMoeda(valor)
validarFilme(filme)
validarSala(sala)
validarSessao(sessao)
exportarDados()
importarDados(jsonData)
calcularOcupacao(sessao)
temSessoesDisponiveis()
limparTodosDados()
```

---

## 🐛 Solução de Problemas

### Dados não aparecem
- Verifique se o LocalStorage está ativado no navegador
- Abra o DevTools (F12) → Application → LocalStorage

### Sessão não aparece nas vendas
- Certifique-se de que a sessão tem lugares disponíveis
- Verifique se o filme e sala estão cadastrados

### Design estranho
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Acesse em modo incógnito para testar

---

## 📞 Suporte

Para dúvidas ou sugestões sobre o **CineCallebe**, revise a documentação acima ou analise o código-fonte das páginas HTML e do arquivo `js/app.js`.

---

## 📄 Licença

CineCallebe © 2026 - Todos os direitos reservados.

---

## ✅ Checklist de Funcionalidades

- [x] Cadastro de Filmes
  - [x] Nome, Gênero, Duração, Data de Lançamento, Classificação
  - [x] Listar filmes
  - [x] Deletar filmes

- [x] Cadastro de Salas
  - [x] Nome, Capacidade, Localização
  - [x] Listar salas
  - [x] Deletar salas

- [x] Cadastro de Sessões
  - [x] Selecionar filme e sala
  - [x] Data, hora, preço
  - [x] Listar sessões
  - [x] Deletar sessões

- [x] Venda de Ingressos
  - [x] Selecionar sessão
  - [x] Nome do cliente
  - [x] Tipo de pagamento
  - [x] Calcular total
  - [x] Listar vendas
  - [x] Remover vendas

- [x] Listagem de Sessões Disponíveis
  - [x] Mostrar todas as sessões
  - [x] Filtrar por filme, data, hora
  - [x] Indicador de ocupação
  - [x] Link para vender ingressos

- [x] Interface
  - [x] Tema vermelho e preto
  - [x] Bootstrap responsivo
  - [x] Navegação intuitiva
  - [x] Design profissional

- [x] Armazenamento
  - [x] LocalStorage para filmes
  - [x] LocalStorage para salas
  - [x] LocalStorage para sessões
  - [x] LocalStorage para ingressos

---

**CineCallebe - Seu Cinema na Palma da Mão! 🎬🎫**
