# Dotfiles

> Padrão compartilhado: [Engineering Playbook — STANDARD.md](../Engineering%20Playbook/STANDARD.md) e [Tech Hub — AGENTS.md](../AGENTS.md).

Repositório pessoal de configurações para Zsh, Wave, Zed, OpenCode e Antigravity IDE no macOS.

- Preserve os temas claros e escuros e o azul original do Codex. Não ajuste contraste ou cores por iniciativa própria.
- Leia README.md, manifest.json e docs/VERIFICATION.md antes de alterar instalação ou restauração.
- Os comandos de instalação/restauração mostram uma prévia sem `--apply`. Valide em um HOME temporário antes de aplicá-los ao ambiente real.
- Não versione credenciais, histórico, sessões, backups, binários ou diretórios completos de aplicativos/agentes. O `.zshrc` integral fica apenas no backup local.
- Não instale pacotes, altere configurações ativas ou publique mudanças como efeito de editar uma cópia versionada.
- O auxiliar do Wave reage a notificações do macOS; preserve ausência de polling e acesso à rede.
- Valide com `python3 scripts/dotfiles.py check` e `python3 -m unittest discover -s tests -v`.

## Comandos de verificação

Execute a partir da raiz deste repositório.

| Comando | Efeito | Objetivo |
|---|---|---|
| `python3 scripts/dotfiles.py check` | **Somente leitura / validação** | Conferir arquivos e estrutura gerenciada. |
| `python3 -m unittest discover -s tests -v` | **Validação**; os testes exercitam operações em HOME temporário | Conferir captura, instalação, backup e restauração sem aplicar ao HOME real. |

## Armadilhas conhecidas

- Os comandos `install`, `restore` e `capture` podem alterar arquivos quando usados com `--apply`; sem essa opção, instalação/restauração exibem uma prévia. Não execute `--apply` como parte da edição ou validação documental.
- `--enable-sync` compila/carrega o auxiliar e altera o LaunchAgent do usuário; não use durante uma inspeção ou teste isolado.
- Instalar a extensão local do Antigravity IDE altera o ambiente do aplicativo; `scripts/install-antigravity-theme.py` deve ser usado somente quando a tarefa autorizar explicitamente essa instalação.
- As verificações estruturais não comprovam fidelidade visual nem alternância automática de aparência nos aplicativos.
