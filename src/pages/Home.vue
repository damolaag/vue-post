<template>
  <main class="page">
    <section class="hero">
      <p class="meta">Latest posts</p>
      <h1>The Vue Post</h1>
      <p>Browse published posts from the API, then open any article for the full content.</p>
    </section>

    <section class="posts" aria-label="Blog posts">
      <article v-for="post in posts" :key="post.id" class="post-card">
        <div class="post-card-body">
          <p class="meta">{{ post.category }} &middot; {{ post.publishedLabel }}</p>
          <h2>{{ post.title }}</h2>
          <p class="post-excerpt">{{ post.excerpt }}</p>
        </div>
        <RouterLink :to="{ name: 'post-detail', params: { id: post.routeParam } }" class="read-link">
          Read article →
        </RouterLink>
      </article>
    </section>
  </main>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { getPosts } from "../services/posts";

const posts = await getPosts();
</script>
