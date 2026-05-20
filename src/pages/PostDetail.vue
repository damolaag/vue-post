<template>
  <main class="page">
    <article class="post-detail">
      <p class="meta">{{ post.category }} &middot; {{ post.publishedLabel }}</p>
      <h1>{{ post.title }}</h1>
      <p>{{ post.excerpt }}</p>

      <ul v-if="post.tags.length" class="tags" aria-label="Post tags">
        <li v-for="tag in post.tags" :key="tag">{{ tag }}</li>
      </ul>

      <div class="article-body">
        <p v-for="(paragraph, index) in post.paragraphs" :key="`${post.id}-${index}`">
          {{ paragraph }}
        </p>
      </div>

      <div class="actions">
        <RouterLink to="/">Return to all posts</RouterLink>
        <button type="button" @click="router.back()">Previous page</button>
      </div>
    </article>
  </main>
</template>

<script setup>
import { RouterLink, useRouter } from "vue-router";
import { getPost } from "../services/posts";

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
});

const router = useRouter();
const post = await getPost(props.id);
</script>
