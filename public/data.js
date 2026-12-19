export const categories=[
 ['desktop','Desktop ricing','◫','Build your own Plasma or Hyprland setup with panels, colours and window rules.'],
 ['terminal','Terminal lab','❯_','Build a coordinated terminal with Alacritty, Konsole, Starship and tmux.'],
 ['shortcuts','Keyboard shortcuts','⌨','Work faster without touching the mouse.'],
 ['essentials','CachyOS essentials','◈','Know your system and keep it healthy.'],
 ['tools','Toolbox','⛭','Discover useful terminal applications.'],
 ['workflow','Productivity','↗','Build a smoother daily workflow.'],
 ['gaming','Gaming & performance','◉','Measure first, tweak second.'],
 ['rescue','Backup & rescue','⛨','Experiment confidently and recover safely.']
];
const wiki='https://wiki.cachyos.org/';
const arch='https://wiki.archlinux.org/title/';
const al='https://alacritty.org/config-alacritty.html';
const kon='https://docs.kde.org/stable_kf6/en/konsole/konsole/index.html';
const kde='https://docs.kde.org/';
const star='https://starship.rs/guide/';
const git='https://git-scm.com/docs/';
const install=(p)=>'sudo pacman -Syu '+p;
export const guides=[];
function add(id,cat,title,level,minutes,desc,steps,code='',undo='',source=wiki,tag='Any',risk='Read-only'){
 guides.push({id,cat,title,level,minutes,desc,steps,code,undo,source,tag,risk});
}
add('identify','essentials','Know your actual setup','Beginner',3,'Identify your desktop, session type, login shell and kernel before customising.', ['Run the commands individually. The desktop may be KDE, Hyprland or another environment; a terminal app alone does not tell you.','Record the results in Setup profile.'], 'echo "$XDG_CURRENT_DESKTOP"\necho "$XDG_SESSION_TYPE"\necho "$SHELL"\nuname -r','Nothing changes.',wiki);
add('specs','essentials','Get your hardware overview','Beginner',3,'See CPU, GPU, memory, disk and kernel at a glance.',['If Fastfetch is present, run it. Otherwise see the Fastfetch tool guide.','Avoid posting screenshots containing private hostname or network information.'],'fastfetch','Nothing changes.','https://github.com/fastfetch-cli/fastfetch');
add('update','essentials','Update CachyOS safely','Beginner',8,'Keep the entire rolling-release system in sync.',['Read recent CachyOS and Arch news before major upgrades. Make a backup of important data.','Run one full system upgrade and read prompts. Do not interrupt the transaction. Reboot after kernel or major graphics updates.'],'sudo pacman -Syu','Do not attempt random individual package downgrades. Use a verified full snapshot or consult official recovery guidance.',arch+'System_maintenance','Any','System change');
add('search-packages','essentials','Search package repositories','Beginner',2,'Look up packages before installing them.',['Search by name or keyword. Inspect descriptions and repository names.','Use pacman -Qi to inspect an installed package.'],'pacman -Ss fastfetch\npacman -Si fastfetch\npacman -Qi fastfetch','Nothing changes.',arch+'Pacman');
add('hello','essentials','Explore CachyOS Hello','Beginner',4,'Find official maintenance and gaming shortcuts.',['Open CachyOS Hello from the app launcher. Review Apps/Tweaks.','Read every option before applying it. Do not batch-enable unfamiliar tweaks.'],'','Only inspect the app; do not apply changes without reviewing them.',wiki+'cachyos_basic/why_cachyos/');
add('kernel','essentials','Compare installed kernels','Intermediate',5,'Learn what kernel you booted and which are available.',['Inspect your running kernel. Open CachyOS Kernel Manager to review options.','Keep a known-working bootable kernel if you later experiment. Avoid replacing your only kernel.'],'uname -r\npacman -Q | grep -E "^linux(-cachyos|-lts)"','Inspection only.',wiki+'features/kernel_manager/');
add('services','essentials','Inspect failed services','Beginner',3,'Find problems without changing services.',['List failed system units. If one is listed, inspect that specific unit with systemctl status.','Never disable unfamiliar units just to remove a warning.'],'systemctl --failed\nsystemctl --user --failed','Nothing changes.',arch+'Systemd');
add('disk','essentials','Find where space went','Beginner',4,'Inspect mounted filesystems and the size of your home folders.',['Review the output first. Hidden files may not be included in the second command.','Do not delete files based on size alone.'],'df -h\ndu -h -d 1 "$HOME" 2>/dev/null | sort -h','Nothing changes.',arch+'File_systems');
add('al-backup','terminal','Back up Alacritty first','Beginner',3,'Create a timestamped copy before changing TOML settings.',['Check whether the file exists; the XDG_CONFIG_HOME variable or a different location may override this common path.','Only run the backup if the file exists. Keep the backup name for later.'],'cp -a ~/.config/alacritty/alacritty.toml ~/.config/alacritty/alacritty.toml.backup.$(date +%Y%m%d-%H%M%S)','Restore the saved file after moving the edited version aside. Never overwrite your only backup.',al,'Alacritty','User config');
add('al-opacity','terminal','Glass terminal','Beginner',4,'Use subtle transparency and balanced padding.',['Back up your active TOML config. Merge the values into existing tables; never create duplicate [window] tables.','Opacity is not blur. Blur depends on the compositor; check supported settings.'],'[window]\nopacity = 0.88\npadding = { x = 14, y = 12 }','Set opacity to 1.0 and restore original padding, or restore your backup.',al,'Alacritty','User config');
add('al-font','terminal','Choose a readable font','Beginner',5,'Give the terminal consistent typography with a monospace font.',['List installed monospace fonts and check exact family names.','Merge the font example into your existing config and restart if necessary. JetBrains Mono must already be installed.'],'fc-list :spacing=100 family | sort -u\n\n# TOML example (not a shell command)\n[font]\nnormal = { family = "JetBrains Mono", style = "Regular" }\nsize = 12.0','Restore your previous font and size.',al,'Alacritty','User config');
add('al-cursor','terminal','Design the cursor','Beginner',3,'Choose a cursor that stays easy to spot.',['Merge this into your configuration after backing up.','Use underline or block if beam is harder to see.'],'[cursor]\nstyle = { shape = "Beam", blinking = "On" }','Restore your previous cursor setting.',al,'Alacritty','User config');
add('al-scroll','terminal','Keep more scrollback','Beginner',2,'Give long command output more room without saving it permanently.',['Change the scrolling table in your TOML config. Large history consumes memory.','Open a fresh terminal and test with a long output.'],'[scrolling]\nhistory = 10000\nmultiplier = 3','Restore the previous history and multiplier.',al,'Alacritty','User config');
add('al-vi','terminal','Navigate output with Vi mode','Intermediate',5,'Select output using the keyboard.',['Press Ctrl+Shift+Space to toggle Vi mode, then h/j/k/l to move.','Press v to select and y to copy. Exit Vi mode using the toggle.'], '', 'Toggle Vi mode off.','https://github.com/alacritty/alacritty/blob/master/docs/features.md','Alacritty');
add('kon-profile','terminal','Create a Konsole profile','Beginner',4,'Try a custom look without disturbing your original profile.',['Open Settings → Manage Profiles; create a new profile based on an existing one.','Change fonts, appearance and colours in the profile editor, then open a new tab with it.'],'','Switch back to the original profile.',kon,'Konsole','User config');
add('kon-colors','terminal','Konsole colour schemes','Beginner',5,'Create a consistent dark colour palette and adjust transparency.',['Open the test profile’s Appearance settings. Choose or edit a colour scheme.','Adjust background transparency if supported by your desktop compositor.'], '', 'Select the original scheme in your profile.',kon,'Konsole','User config');
add('kon-layout','terminal','Split and save terminal layouts','Intermediate',5,'Build a dashboard with two or more panes.',['Use View → Split View and choose left/right or top/bottom.','Use View → Save tab layout to file if available; later reload the layout.'], '', 'Close the extra empty panes after checking for running commands.',kon,'Konsole');
add('kon-search','terminal','Search terminal history','Beginner',2,'Find a particular line in long output.',['Use Ctrl+Shift+F to open the search bar. Try an ordinary query first.','Toggle regex or case sensitivity only when needed.'], '', 'Close the search bar.',kon,'Konsole');
add('kon-shortcuts','terminal','Personalise Konsole keys','Intermediate',5,'Avoid conflicts by inspecting the actual configured keybindings.',['Go to Settings → Configure Keyboard Shortcuts. Search for the command you want.','Use a combination that does not clash with shell editing or desktop shortcuts.'], '', 'Restore the command’s default shortcut.',kon,'Konsole','User config');
add('prompt','terminal','A smarter Starship prompt','Intermediate',6,'Show Git status, current directory and language versions.',['Install Starship using the package manager. Identify the actual shell.','Back up its startup file and add only the matching initialization line: bash to ~/.bashrc, zsh to ~/.zshrc, fish to ~/.config/fish/config.fish. Reopen the terminal.'],'sudo pacman -Syu starship\n\n# Bash\neval "$(starship init bash)"\n# Zsh\neval "$(starship init zsh)"\n# Fish\nstarship init fish | source','Remove the initialization line and reopen your shell.',star,'Any','System change');
add('kde-panel','desktop','Build a minimal Plasma panel','Beginner',8,'Arrange launcher, task manager and system tray deliberately.',['If he uses Plasma, right-click the desktop or panel and enter Edit Mode.','Try floating panels and autohide if available. Move or reorder widgets instead of deleting the original panel.'],'','Restore panel settings in Edit Mode.',kde,'KDE Plasma','User config');
add('kde-effects','desktop','Plasma window effects','Beginner',5,'Experiment with blur and subtle animations.',['In Plasma System Settings, search for Desktop Effects.','Enable one supported effect at a time and observe responsiveness. If effects are unavailable, check session and compositor support.'],'','Disable the effect you enabled.',kde,'KDE Plasma','User config');
add('kde-theme','desktop','Coordinated Plasma appearance','Beginner',8,'Align colours, icons, cursors and wallpapers.',['Use System Settings appearance entries. Prefer built-in or reviewed trusted themes.','Change individual components first; third-party global themes can include scripts and other configuration.'],'','Select the previous theme, icons and cursor.',kde,'KDE Plasma','User config');
add('kde-workspaces','desktop','Organise with virtual desktops','Beginner',5,'Separate coding, gaming and browsing workspaces.',['Search System Settings for Virtual Desktops. Add a few named desktops.','Open Overview to move windows between them; inspect your configured shortcut in System Settings.'],'','Move your windows back before removing a desktop.',kde,'KDE Plasma','User config');
add('hypr-bind','desktop','Inspect Hyprland keybindings','Intermediate',5,'Learn the bindings your actual configuration defines.',['Confirm that you are running Hyprland. Inspect active binds with hyprctl.','Read your config before editing; use the documentation matching your installed version.'],'hyprctl binds','Nothing changes.','https://wiki.hypr.land/Configuring/Binds/','Hyprland');
add('hypr-visual','desktop','Explore Hyprland decoration','Intermediate',8,'Plan borders, rounded corners and blur without blindly replacing dotfiles.',['If using Hyprland, back up the active configuration and any sourced files.','Read the decoration and animations docs for your installed release. Change one option, then check for errors.'],'hyprctl version\nhyprctl configerrors','Revert the edited lines or restore the known-good config.','https://wiki.hypr.land/Configuring/Variables/','Hyprland','User config');
add('wallpaper','desktop','Choose a coherent wallpaper','Beginner',4,'Make the desktop, terminal and panel share a visual language.',['Pick a wallpaper with enough calm space behind the desktop UI.','Use your desktop’s wallpaper controls; choose one accent colour for the rest of the interface.'],'','Choose the previous wallpaper.',wiki);
add('theme-safety','desktop','Review dotfiles before importing','Intermediate',6,'Avoid running untrusted setup scripts.',['Read each dotfile, installer and sourced script. Check paths, dependencies and commands that execute on shell startup.','Copy one small feature at a time into a backup-backed local configuration.'],'','Restore backed-up files.',arch+'Dotfiles');

add('plasma-dual-panel','desktop','Build a two-panel Plasma layout','Intermediate',15,'Put status widgets across the top and keep a small launcher at the bottom.',[
 'Take a screenshot of the current layout and leave the existing panel in place while building the top bar.',
 'Enter Edit Mode and add an empty panel. Move it to the top edge and add a Digital Clock, System Tray and spacer. Give the tray enough room when several icons are visible.',
 'On the bottom panel, keep the Application Launcher and Icons-Only Task Manager. Pin your usual apps, then try the fit-content length and floating appearance if available.',
 'Test opening apps, checking tray icons and switching virtual desktops. If you use a second monitor, confirm each panel stays on the intended display after reconnecting it.'
],'','Remove the new top panel and restore the bottom panel settings from your screenshot.','https://userbase.kde.org/Plasma/Panels','KDE Plasma','User config');

add('plasma-color-scheme','desktop','Design your own Plasma colour scheme','Intermediate',15,'Save a custom colour scheme and tune window, input and selection colours.',[
 'Open System Settings and search for Colors. Note your active scheme, then open a built-in scheme close to your intended look in the scheme editor.',
 'Change a small set of roles first: window background, window text and selection background. Use Save As to give the copy a new name and apply it from the list.',
 'Open Dolphin and System Settings. Check focused and unfocused text, selected rows, disabled controls and text in editable fields. Adjust pairs of foreground and background colours together.',
 'If you want a matching terminal, open Theme studio, choose a nearby palette and use a separate test profile or config when applying it.'
],'','Reapply the original scheme and delete the custom copy in the scheme manager if you no longer need it.','https://docs.kde.org/stable_kf6/en/plasma-workspace/kcontrol/colors/','KDE Plasma','User config');

add('plasma-window-rules','desktop','Give apps their own Plasma window rules','Advanced',15,'Make a specific application open on a chosen virtual desktop or at a fixed initial size.',[
 'Create and name a second virtual desktop. Open the application you want to move and leave a second, unrelated application open for comparison.',
 'In System Settings, search for Window Rules and add a rule. Use Detect Window Properties and select the target window. Match the detected application class and leave the title unset unless you need to distinguish windows within that app.',
 'Add the Virtual Desktop property and choose Apply Initially with the new desktop. Save the rule, fully close the target window, then reopen it.',
 'Confirm the target opens on the chosen desktop and can still be moved manually. Open the unrelated app and check its behaviour. Add size as a separate property only after the match works.'
],'','Disable or remove the new rule and reopen the target app.','https://docs.kde.org/stable_kf6/en/kwin/kcontrol/windowspecific/kwin-rule-editor.html','KDE Plasma','User config');

add('hypr-launcher-bind','desktop','Add a Hyprland terminal shortcut','Intermediate',10,'Bind a spare key to Alacritty and verify that your existing launchers still work.',[
 'Run hyprctl version and hyprctl binds. Confirm your session loads a Lua config and choose a key combination that is free. For a session using hyprland.conf, use the matching Hyprland wiki version and its bind syntax.',
 'Launch Alacritty from an existing terminal to confirm the executable works. Keep that original terminal open and back up the active Hyprland config file and any file you plan to edit.',
 'Add the Lua example alongside the existing binds. Substitute a free combination or your preferred terminal command as needed.',
 'Run hyprctl reload, then hyprctl configerrors. Test the new shortcut and your previous terminal shortcut while the backup is close at hand.'
],'-- Hyprland Lua config\nhl.bind("SUPER + SHIFT + T", hl.dsp.exec_cmd("alacritty"))','Remove the new binding or restore the edited file from its backup. Reload the configuration.','https://wiki.hypr.land/configuring/core/binds/','Hyprland','User config');

add('hypr-window-rules','desktop','Float selected apps in Hyprland','Advanced',20,'Use an exact window match to float and centre a single application.',[
 'Confirm you are editing the active Hyprland Lua configuration. Back up the file and keep a terminal outside the app you are testing.',
 'Open the app you want to float. Run hyprctl clients and find its initialClass, which is used for rules applied when a window opens. Check the other open windows for the same class before choosing the match.',
 'Replace YourAppClass in the Lua example with the observed initialClass. For this first test, choose a class made of letters, digits, underscores or hyphens so it can be inserted directly into the pattern.',
 'Reload Hyprland, check hyprctl configerrors, then close and reopen the test app. Confirm it floats in the centre and a different app still tiles.'
],`-- Hyprland Lua config
hl.window_rule({
  name = "float-one-app",
  match = { class = "^YourAppClass$" },
  float = true,
  center = true,
})`,'Remove the rule, reload and reopen the test app.','https://wiki.hypr.land/configuring/core/rules/window-rules/','Hyprland','User config');

add('hypr-waybar','desktop','Style a Hyprland Waybar','Advanced',25,'Preview a bar with workspaces and a clock, then apply the layout and GTK CSS to your own bar.',[
 'Confirm Waybar is installed and you are in Hyprland. Find the config and stylesheet used by your Waybar launch command. Back them up before editing.',
 'In a scratch directory, save the configuration part of the example as config.jsonc and the CSS part as style.css. Keep the two parts in separate files.',
 'From that directory, run waybar -c ./config.jsonc -s ./style.css in a terminal. If your normal bar is already running, the preview can appear alongside it. Switch workspaces, check the clock, then stop the foreground preview with Ctrl+C.',
 'Merge the module placement and CSS you want into your normal files. Restart Waybar using your usual launcher or user service. Check both the active and inactive workspace colours.'
],`{
  "layer": "top",
  "position": "top",
  "modules-left": ["hyprland/workspaces"],
  "modules-right": ["clock"],
  "clock": { "format": "{:%H:%M}" }
}

/* style.css */
window#waybar { background-color: #1e1e2e; color: #cdd6f4; }
#workspaces button { color: #cdd6f4; }
#workspaces button.active { background-color: #cba6f7; color: #1e1e2e; }
#clock { padding: 0 12px; }`,'Stop the preview or restore the original files and restart your normal Waybar instance.','https://github.com/Alexays/Waybar/wiki/Configuration','Hyprland','User config');

add('al-layered-theme','terminal','Split an Alacritty palette into its own file','Advanced',20,'Keep colours in a reusable TOML import and preserve your local font and window settings.',[
 'Locate and back up the active Alacritty config. Copy it to a scratch directory as alacritty-test.toml. Check existing imports and make relative paths resolve correctly from the test copy.',
 'Download a palette from Theme studio. In the scratch directory, save only its colour tables as palette.toml. Keep window padding, opacity and font size in the main file.',
 'Merge the import line below into the test file’s existing general table and list. Remove conflicting colour entries from the test file because the importing file takes precedence.',
 'From the scratch directory, run alacritty --config-file ./alacritty-test.toml. Confirm colours and window settings in the new window. Copy the palette next to your real config and repeat the import there once the test works.'
],'[general]\nimport = ["./palette.toml"]','Restore your original main config from backup. Remove the new palette file if nothing else imports it.',al,'Alacritty','User config');

add('al-custom-key','terminal','Add an Alacritty shortcut without replacing the defaults','Intermediate',12,'Add a keyboard shortcut for increasing font size without changing shell bindings.',[
 'Back up your active config and open a separate Alacritty window for testing. Check the upstream default bindings and the keyboard.bindings in your config for a free combination.',
 'Add the example as a new keyboard.bindings entry. If your file already defines bindings as a single array, append an equivalent object inside that array.',
 'Open a fresh Alacritty window if the config did not reload automatically. Try the new key combination and verify the font grows on each press.',
 'Try your original font controls and copy/paste. If a desktop shortcut takes precedence, choose another combination and repeat the checks.'
],'[[keyboard.bindings]]\nkey = "F11"\nmods = "Control | Shift"\naction = "IncreaseFontSize"','Remove your added binding, reopen the test window and reset the font size.',al,'Alacritty','User config');

add('kon-coding-profile','terminal','Build a reusable Konsole coding profile','Intermediate',15,'Create a separate profile with a readable font, theme and project starting directory.',[
 'In Settings → Manage Profiles, create a profile named Coding. Keep your existing profile as the default while testing.',
 'In the new profile’s general settings, set an initial directory that exists, such as your projects folder. Keep the command unchanged so your regular shell starts.',
 'In Appearance, choose a monospace font size you can read comfortably and a colour scheme. Try a less opaque background only after the text looks clear at full opacity.',
 'Open a fresh tab or window with the Coding profile. Run pwd, inspect a coloured command listing and open a second tab to confirm the starting directory behaves as expected.'
],'','Switch back to your old profile and remove Coding from Manage Profiles if you no longer need it.',kon,'Konsole','User config');

add('starship-palette','terminal','Build a compact Starship prompt','Advanced',20,'Make a prompt that shows the current folder, Git branch and command status in matching colours.',[
 'Confirm Starship already renders your prompt. Save the example in a test file such as ~/starship-test.toml, leaving your active config alone.',
 'In a fresh shell, run export STARSHIP_CONFIG="$HOME/starship-test.toml" for Bash or Zsh. In Fish, use set -gx STARSHIP_CONFIG "$HOME/starship-test.toml".',
 'Open an ordinary folder and then a Git repository. Check that the branch appears only in Git, long paths shorten, and the prompt arrow changes colour after the command false.',
 'Back up your active Starship config and merge the tested settings into it. Place format and palette before any TOML section headings. Reopen a normal shell to check the permanent version.'
],`format = '$directory$git_branch$character'
palette = 'mint'

[palettes.mint]
accent = '#65e6b4'
muted = '#80baff'

[directory]
style = 'bold accent'
truncation_length = 3

[git_branch]
format = '[$branch]($style) '
style = 'muted'

[character]
success_symbol = '[>](bold accent)'
error_symbol = '[>](bold red)'`,'Close the temporary shell. If you applied the settings to your active config, restore its backup and reopen the shell.','https://starship.rs/config/','Any','User config');

add('tmux-custom-layout','terminal','Style tmux and inherit the current folder in splits','Advanced',20,'Give tmux a themed status bar and make new panes open in the current project folder.',[
 'Save the sample as ~/tmux-style-test.conf. Start a separate test server with tmux -L style-preview -f ~/tmux-style-test.conf new-session.',
 'Check the status bar for the session name and time. Change to a different directory in the active pane, press Ctrl+B then v, and run pwd in the new pane.',
 'If the split opens in the right folder, try the status colours with your terminal’s active palette. Adjust tmux colours if the clock or session name is difficult to read.',
 'Back up your live tmux config, check it for an existing v binding and merge the settings you want. Source your live config or start a new tmux server when it is safe to do so.'
],`set -g status-style 'bg=#1e1e2e,fg=#cdd6f4'
set -g status-left ' #S '
set -g status-right ' %H:%M '
bind v split-window -h -c "#{pane_current_path}"`,'Exit the test panes. If applied to your usual server, restore the original file and start a new server when your sessions are finished.','https://github.com/tmux/tmux/wiki/Recipes','Any','User config');

add('fastfetch-custom','terminal','Design a screenshot-friendly Fastfetch card','Intermediate',10,'Choose a short list of system details and label the output for your desktop screenshots.',[
 'Run fastfetch --version and save the sample as a new file named fastfetch-preview.jsonc. The example leaves out title, network and disk modules.',
 'In that file’s directory, run fastfetch -c ./fastfetch-preview.jsonc. Check the output for any details you do not want to share.',
 'Reorder the modules, remove lines you do not need and try running the same command with -l none to preview it without a logo.',
 'If you want it as your default, find your current config with fastfetch --list-config-paths. Back up any active file and save your edited version there.'
],`{
  "modules": [
    { "type": "os", "key": "OS" },
    { "type": "wm", "key": "Desktop" },
    { "type": "terminal", "key": "Terminal" },
    "shell",
    "colors"
  ]
}`,'Keep using the preview file explicitly or restore the previous Fastfetch config.','https://github.com/fastfetch-cli/fastfetch/wiki/Modules','Any','User config');

const tools=[
 ['fastfetch','Fastfetch','fastfetch','fastfetch','A clean system information display.','https://github.com/fastfetch-cli/fastfetch'],
 ['btop','btop','btop','btop','Live CPU, memory, disks, network and processes.','https://github.com/aristocratos/btop'],
 ['cava','CAVA','cava','cava','A terminal audio visualiser. Requires a compatible audio input.','https://github.com/karlstav/cava'],
 ['eza','eza','eza','eza -lah --icons','A more expressive directory listing; icons require a compatible font.','https://github.com/eza-community/eza'],
 ['bat','bat','bat','bat --help','Syntax highlighting and line numbers for files.','https://github.com/sharkdp/bat'],
 ['fzf','fzf','fzf','printf "alpha\\nbeta\\ngamma\\n" | fzf','Interactively filter a list with fuzzy matching.','https://github.com/junegunn/fzf'],
 ['ripgrep','ripgrep','ripgrep','rg --help','Fast recursive text searching.','https://github.com/BurntSushi/ripgrep'],
 ['fd','fd','fd','fd --help','A friendly file finder.','https://github.com/sharkdp/fd'],
 ['zoxide','zoxide','zoxide','zoxide --help','Learn directory navigation from your history; initialise for your own shell using its docs.','https://github.com/ajeetdsouza/zoxide'],
 ['yazi','Yazi','yazi','yazi','A terminal file manager; previews need optional dependencies.','https://github.com/sxyazi/yazi'],
 ['tmux','tmux','tmux','tmux new -s practice','Create a persistent terminal session with windows and panes.','https://github.com/tmux/tmux/wiki'],
 ['atuin','Atuin','atuin','atuin --help','Search shell history. Review local storage and sync privacy before activating.','https://docs.atuin.sh/'],
 ['lazygit','LazyGit','lazygit','lazygit','A terminal UI for Git. Try it inside a practice repository.','https://github.com/jesseduffield/lazygit'],
 ['neovim','Neovim','neovim','nvim +Tutor','A powerful editor; begin with its built-in tutorial.','https://neovim.io/doc/user/'],
 ['micro','Micro','micro','micro --help','A modern terminal text editor with familiar keybindings.','https://micro-editor.github.io/'],
 ['dust','dust','dust','dust --help','Visualise disk usage as a tree.','https://github.com/bootandy/dust'],
 ['ncdu','ncdu','ncdu','ncdu -r "$HOME"','Browse directory sizes in a read-only mode.','https://dev.yorhel.nl/ncdu'],
 ['jq','jq','jq','echo \'{"os":"CachyOS"}\' | jq .','Read and filter JSON in the terminal.','https://jqlang.org/manual/'],
 ['cmatrix','CMatrix','cmatrix','cmatrix','Classic animated terminal effect.','https://github.com/abishekvashok/cmatrix']
];
for (const [id,name,pkg,cmd,desc,src] of tools) add('tool-'+id,'tools',name,'Beginner',5,desc,['Check whether the package exists in your enabled repositories first. If unavailable, skip it instead of adding an untrusted repository.','Install only if wanted. Run the demo command after installation. Use q or Ctrl+C to leave interactive demos when appropriate.'],'pacman -Si '+pkg+'\n'+install(pkg)+'\n'+cmd,'If you no longer want the tool, review the removal transaction with sudo pacman -R '+pkg+'. User configuration may remain.',src,'Any','System change');
add('history','workflow','Search previous commands','Beginner',2,'Recall commands instead of typing them repeatedly.',['In Bash or Zsh with Emacs-style bindings, press Ctrl+R and type part of a previous command.','Review the recalled command before running it. Fish and Vi-style bindings differ.'],'','Press Ctrl+G to cancel Bash incremental search.',arch+'Readline','Bash / Zsh');
add('aliases','workflow','Create temporary aliases','Beginner',4,'Shorten common, harmless commands without changing startup files.',['Try the alias in Bash or Zsh first. Only save it to your shell startup file if you find it useful.','Use descriptive names; avoid aliases that hide destructive command behavior.'],'alias ll="ls -lah"\nll','unalias ll',arch+'Bash','Bash / Zsh','Session only');
add('git-safety','workflow','Review dotfile changes with Git','Intermediate',6,'Track changes in a local configuration repository.',['Create a dedicated folder and copy only config files you intentionally want to track.','Never commit credentials, private keys, shell history or tokens. Review every staged file before publishing.'],'git status\ngit diff\ngit diff --cached','Unstage a file with git restore --staged FILE; this does not undo its working copy edits.',git);
add('tmux-session','workflow','Resume a tmux session','Intermediate',5,'Leave a terminal session running while closing its client.',['Create a named tmux session. Inside it, press Ctrl+B then D to detach.','List sessions and attach again. Exiting the last shell ends the session.'],'tmux new -s lab\ntmux ls\ntmux attach -t lab','Stop processes deliberately, then exit the shell inside the session.','https://github.com/tmux/tmux/wiki','Any','Session only');
add('find','workflow','Find files without clicking','Beginner',4,'Search by filename from the current folder.',['Start in a small project directory. Results are relative to the directory you choose.','The command only lists matches; it does not delete them.'],'find . -type f -name "*.txt"','Nothing changes.',arch+'Find');
add('pipes','workflow','Chain commands with pipes','Beginner',4,'Pass one command’s standard output into the next.',['List running processes, filter specific entries, then take the first few lines.','A pipe is different from redirecting output to a file.'],'ps -eo pid,comm,pcpu --sort=-pcpu | head -n 10','Nothing changes.',arch+'Core_utilities');
add('gaming-pack','gaming','Set up official gaming packages','Intermediate',10,'Install the supported CachyOS gaming collection if you need it.',['Confirm your graphics drivers work. Back up your system and review the size and dependencies.','CachyOS Hello offers an Install Gaming packages option, or use the command below.'],'sudo pacman -Syu cachyos-gaming-meta cachyos-gaming-applications','Review which packages were installed before removing anything; do not remove shared drivers or dependencies blindly.',wiki+'configuration/gaming/','Any','System change');
add('mango','gaming','See real gaming metrics','Intermediate',5,'Use a MangoHud overlay to compare FPS and frametimes.',['With MangoHud installed and a supported game, set the following Steam launch option.','Keep settings, resolution and the test scene identical when comparing runs.'],'mangohud %command%','Clear the Steam launch option.','https://github.com/flightlessmango/MangoHud','Any','User config');
add('benchmark','gaming','Benchmark before tuning','Beginner',5,'Establish a repeatable performance baseline.',['Choose a reproducible in-game benchmark or workload. Run it multiple times.','Record FPS, frametime, temperatures and settings; change one variable only.'], '','No change.',wiki+'configuration/gaming/');
add('proton','gaming','Choose Proton deliberately','Intermediate',5,'Use game-specific compatibility settings rather than changing every title.',['In Steam, open the affected game Properties → Compatibility.','Read CachyOS gaming guidance. Try a supported Proton version and compare; review anti-cheat compatibility.'],'','Disable the per-game compatibility override.',wiki+'configuration/gaming/','Any','User config');
add('sched','gaming','Inspect CPU scheduler','Advanced',4,'Learn before experimenting with the sched-ext framework.',['Use Kernel Manager to inspect available choices; not every kernel supports the same options.','Avoid changing governors, schedulers or kernel flags until you have a measured baseline and recovery path.'],'uname -r\ncat /sys/kernel/sched_ext/state 2>/dev/null','Inspection only.',wiki+'features/kernel_manager/');
add('logs','rescue','Read logs before guessing','Beginner',4,'Inspect warnings from the current boot.',['Read log messages in context. Use pager search with /, and q to exit.','Distinguish errors from unrelated warnings before trying fixes.'],'journalctl -b -p warning\njournalctl --user -b -p warning','Nothing changes.',arch+'Systemd/Journal');
add('backups','rescue','Make a real backup','Beginner',8,'Protect documents and configuration before major changes.',['Use a separate trustworthy drive or backup service. Copy important documents and config directories.','Open a few restored files to verify the backup. Snapshots on the same disk are not a substitute for backups.'],'','No system change required.',arch+'System_backup');
add('snapshots','rescue','Check your snapshot compatibility','Intermediate',6,'Learn whether your filesystem and snapshot setup support recovery.',['Inspect filesystem type first. Btrfs snapshots require Btrfs and appropriate subvolume setup.','Check the official CachyOS or Arch Snapper guidance for your setup before creating a rollback procedure.'],'findmnt -no FSTYPE /\nlsblk -f','Inspection only.',arch+'Snapper');
add('config-diff','rescue','Compare configs before replacing','Beginner',4,'Spot the exact changes between a working and edited config.',['Substitute the actual path to your backup. Use diff to inspect the differences.','Keep both files until satisfied.'],'diff -u BACKUP_FILE EDITED_FILE','Nothing changes.',arch+'Dotfiles');
add('live-usb','rescue','Prepare an emergency live USB','Intermediate',10,'Plan recovery before modifying system components.',['Download CachyOS installation media from the official website and verify it according to their instructions.','Write it only to an expendable USB drive using a trusted tool, verifying the target carefully. Test booting without installing.'],'','Do not reinstall or format disks during the test.',wiki,'Any','System change');
add('changes','rescue','Keep a change log','Beginner',3,'Track experiments so you can undo them later.',['Record date, changed file, old setting, new setting and test result.','Make one meaningful change at a time. Keep a known-good copy.'],'','Revert each change in reverse order.',wiki);
export const shortcuts=[
 ['Alacritty','Ctrl + Shift + C','Copy selected text'],['Alacritty','Ctrl + Shift + V','Paste clipboard'],['Alacritty','Ctrl + Shift + Space','Toggle Vi mode'],['Alacritty','Ctrl + Shift + F','Search forward'],['Alacritty','Ctrl + Shift + B','Search backward'],['Alacritty','Ctrl + =','Increase font size'],['Alacritty','Ctrl + -','Decrease font size'],['Alacritty','Ctrl + 0','Reset font size'],['Alacritty','Shift + Page Up','Scroll up one page'],['Alacritty','Shift + Page Down','Scroll down one page'],['Alacritty','Vi: v','Start selection'],['Alacritty','Vi: y','Copy selection'],['Alacritty','Vi: h / j / k / l','Move left / down / up / right'],
 ['Konsole','Ctrl + Shift + C','Copy selection'],['Konsole','Ctrl + Shift + V','Paste clipboard'],['Konsole','Ctrl + Shift + T','New tab'],['Konsole','Ctrl + Shift + N','New window'],['Konsole','Ctrl + Shift + F','Find in output'],['Konsole','F3','Next search match'],['Konsole','Shift + F3','Previous search match'],['Konsole','Ctrl + Shift + E','Toggle maximized split view'],['Konsole','Ctrl + Shift + L','Detach current tab'],['Konsole','Ctrl + Shift + H','Detach current view'],['Konsole','Ctrl + Shift + ]','Expand current view'],['Konsole','Ctrl + Shift + [','Shrink current view'],
 ['Bash / Zsh','Ctrl + A','Move to beginning of line'],['Bash / Zsh','Ctrl + E','Move to end of line'],['Bash / Zsh','Ctrl + R','Reverse history search'],['Bash / Zsh','Ctrl + L','Clear the visible screen'],['Bash / Zsh','Ctrl + U','Kill text before cursor'],['Bash / Zsh','Ctrl + K','Kill text after cursor'],['Bash / Zsh','Ctrl + W','Delete previous word'],['Bash / Zsh','Alt + B','Move one word backward'],['Bash / Zsh','Alt + F','Move one word forward'],['Bash / Zsh','Ctrl + Y','Yank killed text'],
 ['General','Ctrl + C','Interrupt running foreground program'],['General','Ctrl + Z','Suspend foreground program (not close)'],['General','Ctrl + D','Send EOF; may exit an empty shell'],['tmux','Ctrl + B, then D','Detach session'],['tmux','Ctrl + B, then C','New window'],['tmux','Ctrl + B, then %','Split left and right'],['tmux','Ctrl + B, then "','Split top and bottom'],['tmux','Ctrl + B, then arrow','Switch pane'],['tmux','Ctrl + B, then Z','Toggle pane zoom'],['tmux','Ctrl + B, then N','Next window']
];
export const themes=[
 {name:'Catppuccin Mocha',bg:'#1e1e2e',fg:'#cdd6f4',accent:'#cba6f7',green:'#a6e3a1',red:'#f38ba8',blue:'#89b4fa',yellow:'#f9e2af',black:'#45475a',cyan:'#94e2d5',white:'#bac2de'},
 {name:'Tokyo Night',bg:'#1a1b26',fg:'#c0caf5',accent:'#bb9af7',green:'#9ece6a',red:'#f7768e',blue:'#7aa2f7',yellow:'#e0af68',black:'#414868',cyan:'#7dcfff',white:'#a9b1d6'},
 {name:'Nord',bg:'#2e3440',fg:'#d8dee9',accent:'#b48ead',green:'#a3be8c',red:'#bf616a',blue:'#81a1c1',yellow:'#ebcb8b',black:'#3b4252',cyan:'#88c0d0',white:'#e5e9f0'},
 {name:'Gruvbox',bg:'#282828',fg:'#ebdbb2',accent:'#d3869b',green:'#b8bb26',red:'#fb4934',blue:'#83a598',yellow:'#fabd2f',black:'#3c3836',cyan:'#8ec07c',white:'#d5c4a1'},
 {name:'Rose Pine',bg:'#191724',fg:'#e0def4',accent:'#c4a7e7',green:'#9ccfd8',red:'#eb6f92',blue:'#31748f',yellow:'#f6c177',black:'#26233a',cyan:'#ebbcba',white:'#e0def4'},
 {name:'Mint Circuit',bg:'#101a1b',fg:'#d5ede2',accent:'#65e6b4',green:'#a9e477',red:'#ff859a',blue:'#80baff',yellow:'#e5c978',black:'#263638',cyan:'#85e4eb',white:'#d0e4dc'}
];
export function themeToml(t,opacity=1,size=12){
 return '# Merge these tables into your active Alacritty TOML config.\n# Back it up first. Do not duplicate existing tables.\n[window]\nopacity = '+Number(opacity).toFixed(2)+'\npadding = { x = 14, y = 12 }\n\n[font]\nsize = '+Number(size).toFixed(1)+'\n\n[colors.primary]\nbackground = "'+t.bg+'"\nforeground = "'+t.fg+'"\n\n[colors.normal]\n'+[['black','black'],['red','red'],['green','green'],['yellow','yellow'],['blue','blue'],['magenta','accent'],['cyan','cyan'],['white','white']].map(([k,v])=>k+' = "'+t[v]+'"').join('\n')+'\n';
}
