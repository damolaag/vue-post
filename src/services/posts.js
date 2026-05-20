const API_URL = "https://api.oluwasetemi.dev/posts";
const POST_LIMIT = 12;

export class BlogApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "BlogApiError";
    this.status = status;
  }
}

export async function getPosts() {
  const response = await fetchJson(`${API_URL}?limit=${POST_LIMIT}&status=PUBLISHED&sort=DESC`);
  return unpackPosts(response).map(normalizePost);
}

export async function getPost(identifier) {
  const postIdentifier = String(identifier || "").trim();

  if (!postIdentifier) {
    throw new BlogApiError("That post address does not match an available article.", 404);
  }

  const post = await fetchJson(`${API_URL}/${encodeURIComponent(postIdentifier)}`);

  if (!post?.id) {
    throw new BlogApiError("We could not find that post.", 404);
  }

  return normalizePost(post, true);
}

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    const message = await getErrorMessage(response);
    throw new BlogApiError(message || `The blog API returned ${response.status}.`, response.status);
  }

  return response.json();
}

async function getErrorMessage(response) {
  try {
    const data = await response.json();
    return data?.message || data?.error?.message;
  } catch {
    return "";
  }
}

function unpackPosts(response) {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  return [];
}

function normalizePost(post, includeParagraphs = false) {
  const content = cleanText(post.content || "");
  const excerpt = cleanText(post.excerpt || createExcerpt(content));
  const normalizedPost = {
    ...post,
    title: cleanText(post.title || "Untitled post"),
    content,
    excerpt,
    routeParam: post.slug || post.id,
    category: post.category || "General",
    publishedLabel: formatDate(post.publishedAt || post.createdAt),
    tags: parseTags(post.tags),
  };

  if (includeParagraphs) {
    normalizedPost.paragraphs = buildParagraphs(content);
  }

  return normalizedPost;
}

function buildParagraphs(content) {
  const sentences = content
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  if (sentences.length <= 2) {
    return [content];
  }

  const paragraphs = [];

  for (let index = 0; index < sentences.length; index += 5) {
    paragraphs.push(sentences.slice(index, index + 5).join(" "));
  }

  return paragraphs;
}

function createExcerpt(content) {
  if (content.length <= 150) {
    return content;
  }

  return `${content.slice(0, 150).trim()}...`;
}

function cleanText(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function parseTags(value) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return String(value)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function formatDate(value) {
  if (!value) {
    return "Unscheduled";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}
