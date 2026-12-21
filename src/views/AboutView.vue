<template>
  <div class="info-layout">
    <header class="topbar">
      <div>
        <p class="brand-name">UPPSALA UNIVERSITET</p>
        <p class="brand-sub">INGENJÖRSVETENSKAP</p>
      </div>

      <router-link class="back-button" to="/">← Till startsidan</router-link>
    </header>

    <main class="info-page">
      <h1>Om oss</h1>

      <p>
        Vi är fem studenter som utvecklar den här applikationen
        som ett grupparbete inom gränssnittsprogrammering.
      </p>

      <h2>Vår idé</h2>

      <p>
        Vi vill hjälpa gymnasieelever att upptäcka civilingenjörsprogram
        vid Uppsala universitet genom ett gemensamt intressequiz.
      </p>

      <h2>Så används appen</h2>

      <p>
        En studentambassadör startar quizet och deltagarna svarar
        från sina egna datorer eller mobiler. Klassens resultat
        uppdateras under tiden och blir ett underlag för samtal
        om utbildningarna.
      </p>
    </main>
  </div>
</template>

<style scoped>
.info-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.topbar p {
  margin: 0;
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}

.brand-sub {
  font-size: 0.75rem;
}

.back-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border: 2px solid var(--theme-fg-color);
  border-radius: 0.5rem;
  background-color: var(--theme-fg-color);
  color: var(--theme-bg-color);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.back-button:hover,
.back-button:focus-visible {
  background-color: transparent;
  color: var(--theme-fg-color);
}

.info-page {
  box-sizing: border-box;
  flex: 1;
  width: 100%;
  max-width: 48rem;
  margin: 0 auto;
  padding: 2rem 1.5rem 3rem;
  line-height: 1.6;
  font-size: 1.125rem;
}

h1 {
  margin: 1rem 0 2rem;
  font-size: 3rem;
  text-align: center;
}

h2 {
  margin-top: 2.5rem;
}

p {
  margin-top: 1rem;
}

.topbar p {
  margin-top: 0;
}

@media (max-width: 50rem) {
  .topbar {
    padding: 1rem 1.5rem;
  }

  h1 {
    font-size: 2.5rem;
  }
}
</style>