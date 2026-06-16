# EnferNote — Protótipo (estilo Sanar Note)

Protótipo mobile-first, **independente** do app Clivo Enfermagem, inspirado no
formato "notas/resumos de estudo" do Sanar Note, focado em enfermagem.

É um único arquivo autossuficiente (`index.html`): sem build, sem dependências,
sem servidor. Abre direto no navegador, com moldura de celular, e funciona offline.

## Como abrir

Basta abrir o arquivo no navegador:

```bash
# Linux
xdg-open sanar-note-prototype/index.html
# macOS
open sanar-note-prototype/index.html
```

Para a melhor experiência mobile, abra as DevTools (F12) e ative o modo
dispositivo (Ctrl/Cmd + Shift + M), escolhendo um iPhone.

## Módulos do protótipo

1. **Resumos por disciplina** — grade de disciplinas (Cardiologia, Farmacologia,
   Urgência, Saúde da Mulher, Semiologia, Microbiologia) → lista de temas →
   resumo estruturado com tópicos, destaques e caixas de alerta clínico.
2. **Flashcards / revisão** — baralhos por tema, cartão com animação de virar,
   e botões de avaliação ("Errei / Difícil / Acertei") simulando revisão
   espaçada (cartões errados voltam ao fim da rodada).
3. **Questões / quiz** — simulados por tema com múltipla escolha, correção
   imediata, explicação da resposta, pontuação e tela de resultado com %.
4. **Notas pessoais** — criar, editar, buscar e excluir resumos próprios, com
   etiquetas (Plantão, Resumo, Mnemônico...). **Persistido em `localStorage`**,
   então as notas continuam salvas entre sessões no mesmo navegador.

## Identidade visual

Reaproveita a paleta de saúde do Clivo (teal `#14B8A6` + dourado `#D6A84F`),
mantendo coerência caso vire um módulo do app principal no futuro.

## Próximos passos sugeridos

- Migrar o protótipo para telas React Native dentro do app, se aprovado.
- Conteúdo real validado por enfermeiro(a) / referências.
- Sincronização das notas e progresso na nuvem.
- Algoritmo de revisão espaçada real (SM-2 / Anki-like) com persistência.
