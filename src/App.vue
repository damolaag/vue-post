<template>
  <ErrorBoundary>
    <header class="nav">
      <RouterLink to="/" class="nav-brand">
        <span class="nav-logo">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M3 4L11 18L19 4H15L11 12L7 4H3Z" fill="white"/>
          </svg>
        </span>
        <span>The Vue Post</span>
      </RouterLink>

      <nav class="nav-links">
        <RouterLink to="/" class="nav-home">Home</RouterLink>
        <button type="button" @click="$router.back()">← Back</button>
      </nav>
    </header>

    <Suspense>
      <template #default>
        <RouterView />
      </template>
      <template #fallback>
        <main class="page">
          <p>Loading page...</p>
        </main>
      </template>
    </Suspense>
  </ErrorBoundary>
</template>

<script setup>
import ErrorBoundary from "./components/ErrorBoundary.vue";
</script>
