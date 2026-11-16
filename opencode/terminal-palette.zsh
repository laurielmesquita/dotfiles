# OpenCode's persistent terminals use the opencode-pty parent process.
if [[ -o interactive && -t 1 ]]; then
  local_opencode_parent="$(/bin/ps -p "$PPID" -o comm= 2>/dev/null)"
  if [[ ${OPENCODE_TERMINAL:-} == 1 || ${local_opencode_parent:t} == opencode-pty ]]; then
    autoload -Uz add-zsh-hook
    function _codex_opencode_terminal_palette() {
      printf '\e]4;4;#339cff;6;#339cff;12;#339cff;14;#339cff\e\\'
    }
    add-zsh-hook precmd _codex_opencode_terminal_palette
  fi
  unset local_opencode_parent
fi
