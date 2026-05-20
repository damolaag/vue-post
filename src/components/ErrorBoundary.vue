<template>
  <slot v-if="!error" />

  <main v-else class="page">
    <section class="error" role="alert" aria-live="assertive">
      <p class="meta">Route error</p>
      <h1>{{ title }}</h1>
      <p>{{ message }}</p>

      <div class="actions">
        <button type="button" @click="reset">Try again</button>
        <RouterLink to="/">Return home</RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onErrorCaptured, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";

const route = useRoute();
const error = ref(null);

onErrorCaptured((capturedError) => {
  error.value = capturedError;
  return false;
});

watch(
  () => route.fullPath,
  () => {
    error.value = null;
  },
);

const title = computed(() => {
  if (error.value?.status === 404) {
    return "That post is not available";
  }

  return "This page could not be loaded";
});

const message = computed(() => {
  return error.value?.message || "Please try again or return to the post list.";
});

function reset() {
  error.value = null;
}
</script>
