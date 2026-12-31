<script setup>
import { RouterLink, useRoute } from "vue-router";

const route = useRoute()

const navItems = [
  { name: 'Home', url: '/'},
  { name: 'Countries', url: '/countries'},
  { name: 'About', url: '/about'},
  { name: 'Social Feed', url: '/social-feed'},
]

function isActive(url) {
  if (url === '/') return route.path === '/'
  return route.path.startsWith(url)
}

function closeMenu() {
  document.activeElement?.blur()
}
</script>

<template>
  <header class="bg-neutral text-neutral-content shadow-sm sticky top-0 z-50">
    <div class="navbar container mx-auto px-4">
      <div class="navbar-start gap-2">
        <div class="dropdown lg:hidden">
          <button
            type="button"
            class="btn btn-ghost btn-circle"
            aria-label="Open navigation menu"
            aria-haspopup="menu"
          >
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
          </button>
          <ul tabindex="0" class="menu dropdown-content bg-base-100 text-base-content rounded-box z-1 mt-3 w-56 p-2 shadow">
            <li v-for="navItem in navItems" :key="navItem.url">
              <RouterLink
                :to="navItem.url"
                :aria-current="isActive(navItem.url) ? 'page' : undefined"
                class="text-base min-h-11 flex items-center"
                :class="isActive(navItem.url) ? 'font-bold underline underline-offset-4' : ''"
                @click="closeMenu"
              >{{ navItem.name}}</RouterLink>
            </li>
          </ul>
        </div>

        <RouterLink to="/" aria-label="Help Missing, home" class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8">
            <circle cx="10" cy="10" r="7"/>
            <line x1="15" y1="15" x2="21" y2="21"/>
            <circle cx="10" cy="8" r="1.8" fill="currentColor" stroke="none"/>
            <path d="M6.7 13.3c0-1.82 1.48-3.3 3.3-3.3s3.3 1.48 3.3 3.3"/>
          </svg>
        </RouterLink>
      </div>

      <div class="navbar-center hidden lg:flex">
        <ul class="flex items-center gap-6">
          <li v-for="navItem in navItems" :key="navItem.url">
            <RouterLink
              :to="navItem.url"
              :aria-current="isActive(navItem.url) ? 'page' : undefined"
              class="text-base"
              :class="isActive(navItem.url) ? 'font-bold underline underline-offset-4' : ''"
            >{{ navItem.name}}</RouterLink>
          </li>
        </ul>
      </div>

      <div class="navbar-end"></div>
    </div>
  </header>
</template>
