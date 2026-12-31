<script setup>
import { useHead } from '@unhead/vue'
import { homeSections } from '@/data/homeSections.js'
import ResourceCard from '@/components/ResourceCard.vue'
import { SITE_URL } from '@/constants.js'

useHead({
  title: 'Help Missing – Missing Persons Resources Worldwide',
  link: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  meta: [
    {
      name: 'description',
      content:
        'A curated directory of missing persons databases, police resources, and support organizations from around the world.',
    },
    { property: 'og:title', content: 'Help Missing – Missing Persons Resources Worldwide' },
    {
      property: 'og:description',
      content:
        'A curated directory of missing persons databases, police resources, and support organizations from around the world.',
    },
    { property: 'og:image', content: `${SITE_URL}/og-image.png` },
    { property: 'og:url', content: `${SITE_URL}/` },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Help Missing – Missing Persons Resources Worldwide' },
    {
      name: 'twitter:description',
      content:
        'A curated directory of missing persons databases, police resources, and support organizations from around the world.',
    },
    { name: 'twitter:image', content: `${SITE_URL}/og-image.png` },
  ],
})
</script>

<template>
  <main>
    <h1 class="text-3xl font-bold text-center mb-4">Help Missing</h1>
    <p class="mb-8">
      Welcome to Help Missing, a collection of missing persons resources and organizations from
      around the world that I've gathered through research. Browse by country below to find official
      databases, police resources, and support organizations that can help locate missing
      individuals.
    </p>
    <div v-for="section in homeSections" :key="section.title" class="mb-10">
      <h2 class="text-xl font-bold text-center mb-4 flex items-center justify-center gap-2">
        <img v-if="section.code" :src="`https://flagcdn.com/w40/${section.code}.png`" :alt="section.title" class="w-6 rounded" />
        {{ section.title }}
      </h2>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        <ResourceCard
          v-for="resource in section.resources.slice(0,6)"
          :key="resource.url"
          :name="resource.name"
          :url="resource.url"
          :description="resource.description"
          class="card bg-base-100 shadow-sm hover:shadow-md transition-shadow p-4"
        >

        </ResourceCard>
      </div>
      <RouterLink
        v-if="section.slug && section.resources.length > 6"
        :to="`/countries/${section.slug}`"
        class="btn btn-sm btn-neutral btn-outline text-sm mt-2"
      >
        View all {{ section.resources.length }} resources ->
      </RouterLink>
    </div>
  </main>
</template>
