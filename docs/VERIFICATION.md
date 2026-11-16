# Verificação — 26/10/2026

## Origem e escopo

- Captura das configurações ativas de Wave e Zed e do código-fonte do auxiliar criado neste chat.
- Referência dos temas: assets locais `codex-dark-5fb95d1c65ca.js` e `codex-light-53d4e35e1869.js` do Codex 26.1021.31345.
- Versões observadas na captura deste repositório: Wave 0.14.5 e Zed 1.25.3. A configuração inicial do Zed foi preparada quando a versão observada era 1.25.2.
- O `.zshrc` integral não é versionado. `zsh/prompt.zsh` contém somente o tema, a lista de plugins e os estilos de realce pertinentes.
- Modelo de README: `Space Square/03-Internal Projects/ss-engineering/readme-template/README.md`; estrutura, navegação, badges e rodapé adaptados. Logo/hero genéricos e comandos npm não pertinentes foram removidos.

## Validação executada

Em 26/10/2026: nove testes Python passaram em HOME temporário; `dotfiles.py check` passou; o auxiliar Swift compilou com o compilador instalado e seu autoteste passou. A instalação no HOME real foi executada somente em prévia. Um backup local integral dos arquivos gerenciados foi criado. A revisão por padrões comuns de credenciais não encontrou correspondências; isso não é uma certificação de ausência de todo tipo possível de dado sensível.

- JSON das configurações e temas, sintaxe Zsh e template plist.
- Correspondência das 16 cores ANSI entre Wave e as duas variantes do Zed.
- Testes de mesclagem preservando preferências não gerenciadas, prévia sem escrita e instalação repetida sem duplicar o bloco do Zsh.
- Restauração de bytes e permissões originais, incluindo remoção de arquivos que não existiam antes.
- Recusa de JSON inválido, symlinks de destino e caminhos externos no manifesto de restauração.
- Captura de preferências sem tokens e sem variáveis de ambiente do terminal.
- Compilação e autoteste do auxiliar Swift em diretório temporário.
- Revisão dos arquivos versionados e diff do Git antes do commit inicial.

Os testes operam em HOME temporário. A criação deste repositório não reinstala nem aplica novamente as configurações ativas.

## Limites de evidência

- Controle de interface não estava autorizado; não houve revisão visual do Zed ou do Wave pelo agente.
- O usuário ainda não confirmou visualmente que desativar WebGL eliminou os retângulos pretos no tema claro do Wave.
- O auxiliar ativo foi conferido em execução, sem erros, com tema compatível com a aparência corrente. O autoteste exercita claro e escuro isoladamente; uma troca real de aparência do macOS não foi acionada.
- Temas manuais de blocos Wave prevalecem sobre o padrão global. O auxiliar controla o terminal, não toda a interface do Wave.
- O código usa cores de origem do Codex; superfícies exclusivas do Zed são adaptações. Linguagens/extensões podem acrescentar categorias ou recorrer a cores herdadas. Não há garantia de igualdade visual pixel a pixel em todos os contextos.
- Restauração validada em diretório temporário, não em um segundo Mac. Dependências não são instaladas pelo script.
- Backups completos são locais e não criptografados. A publicação inicial foi privada em 26/10/2026. A versão pública usa histórico com e-mail noreply e repositório independente do arquivo privado original. Apenas o conteúdo versionado é enviado; backups integrais permanecem privados e precisam de estratégia própria contra perda do equipamento.

## Fontes técnicas

- [Temas do Zed](https://zed.dev/docs/themes)
- [Terminal e contraste no Zed](https://zed.dev/docs/terminal)
- [Personalização do Wave](https://docs.waveterm.dev/customization)
- [Relato de fundos pretos no Wave 0.14.5](https://github.com/wavetermdev/waveterm/issues/3563) — indício usado para o contorno, não prova de resolução neste Mac.

## Ajuste de cursor — 26/10/2026

Cursor do Wave alterado de bloco para barra vertical (`term:cursor = bar`), conforme preferência do usuário. Configuração ativa e snapshot versionado foram atualizados; o campo foi incluído na lista de captura. Backup local criado antes da alteração. Conferência visual ainda depende do aplicativo.

## OpenCode — 14/11/2026

Os arquivos de tema e o plugin gráfico local foram instalados no OpenCode 2.3.0. O backup anterior está em `~/.local/state/dotfiles/backups/20261114T234602Z-ugqrbdhu`. A CLI foi iniciada em PTY e emitiu as cores escuras `#181818` e `#339cff`. O servidor registrou o pacote do plugin gráfico. A seleção e a renderização gráfica, o modo claro e a troca automática ainda precisam de conferência visual.

A implementação do terminal gráfico do OpenCode 2.3.0 deriva fundo, texto, cursor e seleção do tema e utiliza o esquema de cores do terminal para as demais cores. Não fornece os 16 campos ANSI no objeto de tema do terminal. Foi observada uma falha preexistente no plugin `execucao-eficiente.js`, distinta do plugin de tema.

## Revisão das cores — 15/11/2026

Os prints claros e escuros orientaram a revisão do OpenCode. Na versão 2.3.0, o renderizador associa funções a `syntax-primitive` e números a `syntax-constant`; esses campos agora recebem as cores de função e número do Codex. Como o renderizador compartilha `syntax-constant` entre números e outros símbolos constantes, tais símbolos também recebem a cor de número. Os tons de texto, links e superfícies foram ajustados nas duas variantes. O diff gráfico da comparação recebida no OpenCode era uma página gerada, portanto não comprova a renderização do diff nativo.

Os dois arquivos ativos foram substituídos após backup em `~/.local/state/dotfiles/backups/20261115T035733Z-tc8j3z9v`; seus bytes foram comparados com os arquivos do repositório. Os 11 testes e `dotfiles.py check` passaram. O log do servidor registra carregamento do plugin; a aplicação visual das novas cores e a alternância entre modos continuam pendentes de confirmação no aplicativo.

### Comparação visual posterior — 15/11/2026

Os prints enviados após reabrir mostram as funções em roxo e os números em azul no OpenCode. O identificador `LIMITE_MS` também ficou azul, pois o renderizador compartilha o token de constantes com os números; no Codex ele aparece laranja. O link escuro ficou azul mais escuro que o desejado. O tema do OpenCode foi corrigido para usar `#339cff` nos links e destaques interativos escuros, mesma referência do Wave. O arquivo do plugin e o tema CLI ativos foram atualizados após backup em `~/.local/state/dotfiles/backups/20261115T041315Z-y_5l4yaf`. A nova renderização visual ainda requer conferência.

### Caminhos no chat — 15/11/2026

O estilo do OpenCode 2.3.0 para caminhos em código inline usa `v2-text-text-code-path`. A definição foi alinhada à cor de links de cada variante (`#0169cc` claro e `#339cff` escuro). O plugin ativo foi atualizado após backup em `~/.local/state/dotfiles/backups/20261115T042858Z-0k5jose9`; os 11 testes passaram. A aparência no aplicativo ainda requer confirmação visual.

### Azul do terminal integrado — 15/11/2026

O teste em sessão existente recebeu confirmação visual do usuário: os índices ANSI 4, 6, 12 e 14 passaram a `#339cff`. O hook persistente identifica o processo pai `opencode-pty` ou a variável `OPENCODE_TERMINAL=1` e reaplica as cores no prompt. Foi validado em Zsh interativo com a variável ligada e desligada, sem emitir sequências no caso desligado. A instalação em HOME temporário e os 13 testes passaram. Foi criado backup em `~/.local/state/dotfiles/backups/20261115T044133Z-g5xrairq` antes da instalação ativa. A inicialização automática de um novo terminal gráfico ainda precisa de confirmação visual.

### Continuidade da revisão — 15/11/2026

Um processo de teste chamado `opencode-pty` iniciou um Zsh interativo sem a variável `OPENCODE_TERMINAL`; o hook reconheceu o pai e emitiu a sequência ANSI esperada. Isso confirma a detecção no teste, sem comprovar visualmente um novo terminal do aplicativo. A paleta também foi reenviada à sessão integrada identificada. A troca de aparência em uma sessão já aberta pode substituir a paleta antes do próximo prompt e ainda não foi verificada visualmente.

No OpenCode 2.3.0, o componente de código aplica `--v2-text-text-faint` aos números de linha. O plugin recebeu um estilo limitado aos componentes de arquivo enquanto o tema Codex estiver ativo, para aproximar a margem da referência. O registro do tema e do estilo foi exercitado com um host simulado e os 13 testes do dotfiles passaram; a aplicação visual do estilo ainda precisa de confirmação. O renderizador vincula propriedades e variáveis ao mesmo token e parâmetros ao texto geral, de modo que esses itens não foram alterados globalmente. O backup anterior do plugin está em `~/.local/state/dotfiles/backups/20261115T050419Z-7f_ht4gi`.

### Antigravity IDE — tema Codex

A extensão local foi instalada pelo CLI do Antigravity IDE 2.6.0, após teste em diretório temporário. As 19 extensões registradas anteriormente permaneceram, e o tema ativo anterior, Dracula Pro, foi preservado no backup. As preferências existentes foram mantidas, com seleção automática clara/escura configurada. A instalação isolada e a restauração das configurações anteriores passaram; a renderização e a troca visual de aparência no aplicativo ainda precisam ser verificadas. O aplicativo separado Antigravity não é configurado por este projeto.

#### Comparação com Dracula Pro 2.2.4

A inspeção local do pacote adquirido compara estruturas, não incorpora os arquivos proprietários. No Zed, as duas famílias definem os mesmos 130 campos de estilo no tema escuro; o Codex também contempla os 43 nomes de sintaxe presentes no Dracula Pro e possui 72 nomes ao todo. Isso não comprova equivalência visual nem significa que os campos adicionais produzam destaque em todas as linguagens.

O pacote Dracula Pro não contém um tema específico para Wave. Como referência de terminal, o arquivo iTerm examinado define as 16 posições ANSI e cores adicionais para seleção, texto selecionado, negrito e links. As duas paletas Wave do Codex incluem cores ANSI, fundo, texto, cursor e fundo de seleção; os formatos e os controles expostos pelos aplicativos não são idênticos. Para o OpenCode, a definição gráfica, o plugin incorporado e o auxiliar ANSI são partes separadas, de modo que não há equivalência direta com o arquivo de iTerm.

Na extensão VS Code, o tema Dracula Pro escuro examinado define 652 cores e 104 regras de sintaxe, enquanto Codex Dark no Antigravity IDE define 57 cores e 10 regras. O Dracula Pro define `textPreformat.foreground` e `textPreformat.background`; o tema Codex do IDE ainda não os define. Os totais não são um critério de qualidade, pois versões, seletores e herança diferem. Essas propriedades são candidatos para uma revisão separada no IDE.

## Limpeza do aplicativo Antigravity — 16/11/2026

A pedido do usuário, todo o trabalho feito para o aplicativo separado Antigravity foi desfeito e o tema Codex ficou restrito ao Antigravity IDE.

- O aplicativo 2.32.1 não instala temas: expõe presets embutidos (Default, Legacy, Catppuccin, Everforest, Gruvbox Material, One Light e Solarized Light) e apenas três campos de cor por modo (Background, Foreground e Accent), sem campo para link, código ou CSS personalizado. O bundle contém temas de plugin condicionados à flag `enable-plugin-themes` com `userCohort: ["google"]`, sem caminho público de habilitação.
- A injeção via CDP foi removida ao vivo: os estilos `codex-blue` e `codex-file-link` não existem mais na janela; a conferência foi feita pelo depurador remoto que o próprio aplicativo habilita (`--remote-debugging-port=0` quando a opção não é passada).
- As preferências do aplicativo voltaram aos presets originais pelos botões "Reset to preset" do Settings → Appearance: modo System, `--primary #2F71E3`, `--background #050507`, `--foreground #FFFFFF`. Nenhum arquivo do aplicativo ou do pacote foi alterado.
- Foram apagados `scripts/antigravity-blue.py`, `tests/test_antigravity_blue.py`, `antigravity/codex-colors.json`, os protótipos em diretório temporário e as seções de injeção e BetterGravity do README e deste documento. Nenhuma referência a eles permanece no repositório.
- A extensão do Antigravity IDE e o instalador `scripts/install-antigravity-theme.py` foram preservados; `python3 -m unittest discover -s tests` passou com 13 testes e `python3 scripts/dotfiles.py check` passou. Nada foi commitado ou enviado.

### Estado dos temas — 16/11/2026

Registro do que foi verificado nesta data, sem hierarquia entre aplicativos:

- **Zed:** `~/.config/zed/settings.json` com `theme.mode = system`, `light = Codex Light` e `dark = Codex Dark`; `~/.config/zed/themes/codex.json` tem o mesmo SHA-1 (`52d298197a34fde7c7a5a2c5539d6fcbe6c56cf8`) que `zed/themes/codex.json` do repositório. Ligações e `text.accent` usam `#0169cc` no claro e `#339cff` no escuro.
- **Wave:** `~/.config/waveterm/settings.json` com `term:theme = codex-dark`, `term:cursor = bar`, `term:disablewebgl = true` e `term:transparency = 0`. O LaunchAgent `local.waveterm.codex-system-theme` está carregado e o auxiliar Swift em `~/.config/waveterm/system-theme-sync/` registra alternância `codex-light`/`codex-dark` no `sync.log`, sem erros.
- **Antigravity IDE:** extensão `dotfiles.codex-theme-1.0.0` registrada em `~/.antigravity-ide/extensions/`; `~/Library/Application Support/Antigravity IDE/User/settings.json` com `window.autoDetectColorScheme = true`. A escolha de tema por modo é preferência do usuário e pode divergir de `antigravity-ide/settings.json` versionado; essa divergência não é tratada como falha. A renderização visual e a troca automática no aplicativo seguem sem verificação pelo agente.
- **Antigravity (aplicativo separado):** sem configurações deste projeto, nos presets originais.

Checagem visual do IDE, do Zed e do Wave pelo agente continua pendente; a troca de aparência em sessão aberta também não foi verificada visualmente.
