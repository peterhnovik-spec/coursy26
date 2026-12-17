<template>
  <main class="info-page">
    <router-link to="/">← Till startsidan</router-link>

    <h1>Vanliga frågor</h1>

    <details>
      <summary>Hur deltar jag?</summary>
      <p>
        Öppna adressen som ambassadören delar, ange quizets ID
        och skriv ditt namn i lobbyn. Vänta sedan på att quizet startar.
      </p>
    </details>

    <details>
      <summary>Hur svarar jag på frågorna?</summary>
      <p>
        Använd svarsknapparna eller swipa kortet.
        Svara utifrån vad du tycker verkar intressant.
      </p>
    </details>

    <details>
      <summary>Behöver jag kunna något om ämnena?</summary>
      <p>
        Du behöver inga förkunskaper. Välj Osäker om du inte vet
        vad du tycker om ett ämne.
      </p>
    </details>

    <details>
      <summary>Hur räknas min matchning ut?</summary>
      <p>
        Varje svar ger poäng till olika program utifrån frågans
        viktningar. Dina svar summeras till en intressematchning.
      </p>
    </details>

    <details>
      <summary>Vad kan jag använda resultatet till?</summary>
      <p>
        Använd resultatet som en startpunkt för att utforska program
        och ställa frågor till studentambassadören.
      </p>
    </details>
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