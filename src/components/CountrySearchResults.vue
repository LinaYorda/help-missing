<script setup>
import { internationalResources } from '@/data/internationalResources.js'

defineProps({
  results: { type: Array, required: true },
  listboxId: { type: String, required: true },
  activeIndex: { type: Number, required: true },
})
defineEmits(['select'])
</script>

<template>
  <div class="absolute left-0 right-0 mt-2 bg-base-100 text-base-content rounded-box shadow-lg z-50 p-2 max-h-96 overflow-auto">
    <ul v-if="results.length" :id="listboxId" role="listbox" class="flex flex-col gap-1">
      <li
        v-for="(result, index) in results"
        :id="`${listboxId}-option-${index}`"
        :key="`${result.slug}-${result.resourceName ?? ''}`"
        role="option"
        :aria-selected="index === activeIndex"
      >
        <button
          type="button"
          class="w-full text-left flex items-center gap-2 rounded-field px-3 py-2 min-h-11 text-base"
          :class="index === activeIndex ? 'bg-base-200' : ''"
          @mousedown.prevent="$emit('select', result)"
        >
          <img v-if="result.code" :src="`https://flagcdn.com/w40/${result.code}.png`" :alt="result.name" class="w-5 rounded" />
          <span>
            <span class="font-semibold">{{ result.name }}</span>
            <span v-if="result.resourceName" class="block text-sm text-base-content/70">{{ result.resourceName }}</span>
          </span>
        </button>
      </li>
    </ul>
    <div v-else class="p-2">
      <p class="mb-2 text-base">We don't have this country yet.</p>
      <p class="text-sm font-semibold mb-1">International resources</p>
      <ul class="flex flex-col gap-1">
        <li v-for="resource in internationalResources" :key="resource.url">
          <a
            :href="resource.url"
            target="_blank"
            rel="noopener noreferrer"
            class="block text-sm underline px-3 py-1 min-h-11 flex items-center"
          >
            {{ resource.name }}
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
