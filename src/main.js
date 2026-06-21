const modLoaders = ['Vanilla', 'Fabric', 'Forge', 'Quilt', 'NeoForge'];
const versions = ['1.21.6', '1.21.5', '1.20.6', '1.20.1', '1.19.4'];

const featuredMods = [
  { name: 'Sodium', source: 'Modrinth', loader: 'Fabric', summary: 'Performance-focused rendering improvements for smoother gameplay.' },
  { name: 'JourneyMap', source: 'CurseForge', loader: 'Forge', summary: 'Real-time maps, waypoints, and exploration tools.' },
  { name: 'Iris Shaders', source: 'Modrinth', loader: 'Fabric', summary: 'Shader support designed to pair with modern performance mods.' },
];

const serverPresets = [
  { name: 'Survival Hub', address: 'play.example-survival.net', type: 'Java', status: 'Ready' },
  { name: 'Minigames Network', address: 'mc.example-minigames.org', type: 'Java', status: 'Ready' },
  { name: 'Creative Plots', address: 'build.example-creative.com', type: 'Java', status: 'Ready' },
];

const state = {
  loader: 'Fabric',
  version: '1.21.6',
  owned: false,
};

function options(items, selected) {
  return items.map((item) => `<option ${item === selected ? 'selected' : ''}>${item}</option>`).join('');
}

function render() {
  const selectedProfile = `${state.version} • ${state.loader}`;
  document.querySelector('#app').innerHTML = `
    <main class="app-shell">
      <section class="hero card">
        <div>
          <p class="eyebrow">Minecraft launcher concept</p>
          <h1>BlockForge Launcher</h1>
          <p class="hero-copy">
            A polished launcher concept for legally owned Minecraft accounts, with singleplayer profiles,
            mod discovery from Modrinth and CurseForge, and Java multiplayer server management.
          </p>
          <div class="actions">
            <button class="primary" ${state.owned ? '' : 'disabled'}>Play selected profile</button>
            <button class="secondary">Open instance folder</button>
          </div>
        </div>
        <aside class="license-panel">
          <h2>Ownership check</h2>
          <p>
            This app is not an official Minecraft launcher. Players must buy Minecraft from Microsoft/Mojang
            and sign in with a valid account before launching the game.
          </p>
          <label class="toggle">
            <input id="owned-toggle" type="checkbox" ${state.owned ? 'checked' : ''} />
            <span>I own Minecraft</span>
          </label>
        </aside>
      </section>

      <section class="grid">
        <div class="card profile-card">
          <p class="eyebrow">Singleplayer</p>
          <h2>Instance profile</h2>
          <label>Minecraft version
            <select id="version-select">${options(versions, state.version)}</select>
          </label>
          <label>Mod loader
            <select id="loader-select">${options(modLoaders, state.loader)}</select>
          </label>
          <div class="profile-preview"><span>Selected profile</span><strong>${selectedProfile}</strong></div>
        </div>

        <div class="card mods-card">
          <p class="eyebrow">Mods</p>
          <h2>Discover and install</h2>
          <p class="muted">Search provider catalogs, choose compatible loaders, and install into the active profile.</p>
          <div class="mod-list">
            ${featuredMods.map((mod) => `
              <article class="mod-item">
                <div><strong>${mod.name}</strong><p>${mod.summary}</p></div>
                <span>${mod.source} · ${mod.loader}</span>
              </article>`).join('')}
          </div>
        </div>

        <div class="card multiplayer-card">
          <p class="eyebrow">Multiplayer</p>
          <h2>Server list</h2>
          <div class="server-input">
            <input placeholder="server.example.com" aria-label="Server address" />
            <button class="secondary">Add server</button>
          </div>
          <div class="server-list">
            ${serverPresets.map((server) => `
              <article class="server-item">
                <div><strong>${server.name}</strong><p>${server.address}</p></div>
                <span>${server.type} · ${server.status}</span>
              </article>`).join('')}
          </div>
        </div>
      </section>
    </main>`;

  document.querySelector('#owned-toggle').addEventListener('change', (event) => {
    state.owned = event.target.checked;
    render();
  });
  document.querySelector('#version-select').addEventListener('change', (event) => {
    state.version = event.target.value;
    render();
  });
  document.querySelector('#loader-select').addEventListener('change', (event) => {
    state.loader = event.target.value;
    render();
  });
}

render();
