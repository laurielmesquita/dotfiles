# Decisions — Dotfiles

> Registro único de decisões arquiteturais e operacionais. Ao atingir ~300–400 linhas, avaliar extração para `docs/adr/NNNN-slug.md` preservando IDs e links.

## 001 — Preservar as variantes Codex e o azul de referência

- **Data:** 2026-11-27
- **Status:** `Active`
- **Contexto e motivo:** os temas claro e escuro e o azul original do Codex são escolhas explícitas do projeto; mudanças de contraste ou cor não devem ser feitas por iniciativa do agente.
- **Evidência:** [AGENTS.md](AGENTS.md) registra a regra de preservação; [README.md](README.md) identifica as variantes e a referência `#339cff`; os temas estão em `wave/`, `zed/`, `opencode/` e `antigravity-ide/`.

## 002 — Manter captura seletiva e excluir dados privados do repositório

- **Data:** 2026-11-27
- **Status:** `Active`
- **Contexto e motivo:** somente os arquivos e campos explicitamente declarados devem ser gerenciados; credenciais, histórico, sessões, backups, binários e configurações integrais de agentes ficam fora do conteúdo versionado.
- **Evidência:** [manifest.json](manifest.json) lista os campos e arquivos gerenciados; [AGENTS.md](AGENTS.md) e [docs/SECURITY.md](docs/SECURITY.md) registram as exclusões e os cuidados de publicação.

## 003 — Sincronizar o tema do Wave por notificação do macOS

- **Data:** 2026-11-27
- **Status:** `Active`
- **Contexto e motivo:** a aparência do terminal do Wave acompanha notificações de mudança de aparência do macOS, preservando a operação sem polling e sem acesso à rede.
- **Evidência:** [AGENTS.md](AGENTS.md) exige preservar esse comportamento; `macos/wave-theme-sync/main.swift` registra `AppleInterfaceThemeChangedNotification` e atualiza `term:theme`.
