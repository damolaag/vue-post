<template>
  <main class="page">
    <section class="error">
      <p class="meta">404</p>
      <h1>Page not found</h1>
      <p>The route you visited does not exist. You can go home or return to the previous page.</p>

      <div class="actions">
        <RouterLink to="/">Go home</RouterLink>
        <button type="button" @click="router.back()">Previous page</button>
      </div>
    </section>
  </main>
</template>

<script setup>
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();
</script>
