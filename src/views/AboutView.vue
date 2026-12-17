<template>
  <main class="info-page">
    <router-link to="/">← Till startsidan</router-link>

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
</template>

<style scoped>
.info-page {
  max-width: 48rem;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  line-height: 1.6;
}

a {
  color: var(--theme-bg-color);
}

h1 {
  margin: 2rem 0;
  font-size: 2.5rem;
}

h2 {
  margin-top: 2rem;
}

details {
  padding: 1rem 0;
  border-bottom: 1px solid #d8d8d8;
}

summary {
  font-weight: 600;
  cursor: pointer;
}

p {
  margin-top: 1rem;
}
</style>