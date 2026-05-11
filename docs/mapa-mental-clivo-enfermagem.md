# Mapa mental - Clivo Enfermagem

## Ideia inicial

O **Clivo Enfermagem** nasceu como um app mobile de consulta pratica para enfermagem, pensado para estudantes, estagiarios e profissionais usarem durante estagio, plantao e rotina assistencial.

A proposta central e ser uma **central de consulta rapida offline**, nao uma plataforma de cursos. Por isso, o app nao trabalha com aulas, trilhas, progresso, porcentagem de conclusao ou modulos de estudo.

## Mapa mental

```mermaid
mindmap
  root((Clivo Enfermagem))
    Proposta
      Consulta rapida
      Uso em estagio e plantao
      Offline primeiro
      Nao e app de cursos
      Conteudo pratico de enfermagem
    Publico
      Estudantes
      Estagiarios
      Enfermeiros
      Equipe em rotina assistencial
    Tecnologia
      React Native
      Expo
      TypeScript
      SQLite local
      Navegacao por abas
    Areas principais
      Evolucoes
      Admissoes
      Altas
      Anotacoes
      Calculadoras
      Escalas
      Procedimentos
      Medicamentos
      Protocolos
    Telas atuais
      Home
      Areas
      Buscar
      Favoritos
      Mais
      Categoria
      Detalhe do item
    Dados locais
      Categorias
      Itens
      Favoritos
      Buscas recentes
      Itens recentes
      Metadados de conteudo
    Conteudos iniciais
      RN
      Gestante
      Puerpera
      Idoso
      Gotejamento
      IG DUM DPP
      Glasgow
      Braden
      Intramuscular
      Diluicao de medicamentos
    Planejado
      Mais conteudos offline
      Novas calculadoras
      Mais protocolos
      Altas e anotacoes
      Atualizacao de conteudo
      Backup
      Importacao
      Preferencias
```

## O que ja temos

### Base tecnica

- Projeto criado com React Native, Expo e TypeScript.
- Banco local SQLite configurado para funcionamento offline.
- Organizacao por pastas: `screens`, `components`, `navigation`, `database`, `services`, `types`, `theme` e `data`.
- Navegacao inferior com abas principais.
- Navegacao stack preparada para telas internas.
- Tema escuro global com cores, espacamentos, tipografia e estilos reutilizaveis.

### Navegacao atual

- **Inicio**: tela principal do app.
- **Areas**: entrada para as areas praticas de conteudo.
- **Buscar**: busca global.
- **Favoritos**: itens salvos.
- **Mais**: informacoes do app e espaco para recursos futuros.

Telas internas ja preparadas:

- Listagem por area/categoria.
- Detalhe do item.
- Busca com resultados.
- Favoritos agrupados.

### Home atual

A Home ja possui:

- Logo principal no topo.
- Botao de configuracoes.
- Card principal de saudacao.
- Barra de busca grande.
- Atalhos rapidos por area.
- Secao **Mais acessados**.
- Secao **Recentes**.
- Perfis de paciente.
- Favoritos.

### Areas principais

A estrutura principal foi refinada para ficar mais profissional e menos generica:

- Evolucoes
- Admissoes
- Altas
- Anotacoes
- Calculadoras
- Escalas
- Procedimentos
- Medicamentos
- Protocolos

Essa mudanca substituiu a categoria generica "Modelos" por areas mais especificas para consulta de enfermagem.

### Banco de dados local

Tabelas implementadas:

- `categories`
- `items`
- `favorites`
- `recent_searches`
- `recent_items`
- `content_metadata`

Funcoes ja contempladas:

- Inicializacao do banco.
- Criacao das tabelas.
- Seed inicial de categorias e itens.
- Busca por conteudo.
- Listagem por categoria.
- Favoritar e desfavoritar.
- Registro de buscas recentes.
- Registro de itens visualizados recentemente.
- Metadados para versao/pacote de conteudo.

### Conteudos iniciais

Conteudos mockados/seedados com estrutura util para consulta:

- Admissao do RN
- Evolucao diaria do RN
- Admissao da gestante
- Evolucao diaria da gestante
- Admissao da puerpera
- Evolucao diaria da puerpera
- Admissao do idoso
- Evolucao diaria do idoso
- Calculo de gotejamento
- IG / DUM / DPP
- Escala de Glasgow
- Escala de Braden
- Administracao intramuscular
- Diluicao de medicamentos

### Identidade visual

Ja foi aplicado:

- Tema escuro moderno.
- Cor principal azul.
- Destaques discretos em azul e dourado.
- Logo principal em `assets/logo/logo.png`.
- Icone do app em `assets/logo/ico.png`.
- Cards refinados.
- Barra de busca premium.
- Bottom tab mais elegante.
- Miniaturas com asset local para cards e listas.

## Arquitetura atual

```mermaid
flowchart TD
  A[App.tsx] --> B[Inicializacao SQLite]
  A --> C[Navegacao principal]
  C --> D[Bottom Tabs]
  C --> E[Stack interno]
  D --> F[Inicio]
  D --> G[Areas]
  D --> H[Buscar]
  D --> I[Favoritos]
  D --> J[Mais]
  E --> K[Categoria]
  E --> L[Detalhe do item]
  B --> M[(SQLite local)]
  M --> N[Categorias]
  M --> O[Itens]
  M --> P[Favoritos]
  M --> Q[Recentes]
  M --> R[Buscas recentes]
```

## O que estamos planejando fazer

### Proxima prioridade

- Validar o app rodando no Android sem erro de runtime.
- Revisar o cache/Metro quando houver erro visual persistente.
- Conferir a experiencia real no emulador: Home, busca, abas, detalhe e favoritos.

### Conteudo

- Criar conteudos reais para **Altas**.
- Criar conteudos reais para **Anotacoes**.
- Ampliar protocolos de conduta inicial.
- Ampliar medicamentos com apresentacao, vias, diluicao e cuidados.
- Adicionar mais procedimentos comuns.
- Adicionar mais escalas de avaliacao.
- Criar conteudos por perfil de paciente: RN, gestante, puerpera, crianca, adulto e idoso.

### Calculadoras

- Expandir a area de calculadoras.
- Adicionar calculadoras de enfermagem alem de gotejamento e IG/DUM/DPP.
- Melhorar campos, resultados e observacoes de seguranca.
- Separar calculadoras por contexto clinico quando fizer sentido.

### Experiencia de uso

- Melhorar filtros por perfil de paciente.
- Melhorar tela de detalhe por tipo de conteudo.
- Refinar estados vazios.
- Ajustar microdetalhes visuais depois de testar no Android.
- Revisar acessibilidade visual: contraste, tamanho de toque e legibilidade.

### Evolucao futura

- Sistema de atualizacao de conteudo sem backend no primeiro momento.
- Pacotes de conteudo offline.
- Importacao de conteudos.
- Backup futuro de favoritos e historico.
- Preferencias do usuario.
- Politica de conteudo mais completa.
- Termos de uso e avisos profissionais mais robustos.

## Visao de produto

O Clivo Enfermagem deve se posicionar como uma ferramenta de bolso, rapida e confiavel para consulta no cuidado de enfermagem.

O app deve continuar com tres principios:

- **Rapidez**: achar informacao em poucos toques.
- **Clareza**: conteudo organizado por area e perfil.
- **Offline**: funcionar no plantao mesmo sem internet.

## Mensagem curta para apresentar a equipe

O Clivo Enfermagem e um app mobile de consulta pratica para enfermagem, feito em React Native com Expo e SQLite local. A ideia nao e ser uma plataforma de cursos, mas uma ferramenta de plantao e estagio para buscar evolucoes, admissoes, calculadoras, escalas, procedimentos, medicamentos e protocolos rapidamente. Ja temos a base do app, navegacao, tema escuro, banco local, Home refinada, busca, favoritos, recentes e conteudos iniciais. A proxima fase e estabilizar os testes no Android, ampliar os conteudos offline e preparar novas calculadoras e protocolos.
