<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute, useRouter } from "vue-router";
import { countries } from '@/data/countries.js'
import { countryAliases } from '@/data/countryAliases.js'
import { searchCountries } from '@/data/countrySearch.js'
import CountrySearchResults from '@/components/CountrySearchResults.vue'

const route = useRoute()
const router = useRouter()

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

// --- Country search ---
const query = ref('')
const isMobileSearchOpen = ref(false)
const isDropdownOpen = ref(false)
const activeIndex = ref(0)
const headerRef = ref(null)
const desktopInputRef = ref(null)
const mobileInputRef = ref(null)

const hasQuery = computed(() => query.value.trim().length > 0)
const results = computed(() =>
  hasQuery.value ? searchCountries(query.value, countries, countryAliases).slice(0, 8) : [],
)

const announcement = computed(() => {
  if (!hasQuery.value) return ''
  return results.value.length === 1 ? '1 result' : `${results.value.length} results`
})

function openDropdown() {
  if (hasQuery.value) {
    isDropdownOpen.value = true
  }
}

function onInput() {
  activeIndex.value = 0
  openDropdown()
  if (!hasQuery.value) isDropdownOpen.value = false
}

function moveActive(delta) {
  if (!isDropdownOpen.value || results.value.length === 0) return
  const max = results.value.length - 1
  activeIndex.value = Math.min(max, Math.max(0, activeIndex.value + delta))
}

function selectResult(result) {
  router.push(`/countries/${result.slug}`)
  query.value = ''
  isDropdownOpen.value = false
  isMobileSearchOpen.value = false
}

function closeDropdown() {
  isDropdownOpen.value = false
}

function closeMobileSearch() {
  isMobileSearchOpen.value = false
  isDropdownOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    openDropdown()
    moveActive(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveActive(-1)
  } else if (event.key === 'Enter') {
    if (isDropdownOpen.value && results.value[activeIndex.value]) {
      event.preventDefault()
      selectResult(results.value[activeIndex.value])
    }
  } else if (event.key === 'Escape') {
    event.preventDefault()
    if (isMobileSearchOpen.value) {
      closeMobileSearch()
    } else {
      closeDropdown()
    }
  }
}

async function openMobileSearch() {
  isMobileSearchOpen.value = true
  await nextTick()
  mobileInputRef.value?.focus()
}

function onDocumentMousedown(event) {
  if (headerRef.value && !headerRef.value.contains(event.target)) {
    closeDropdown()
    if (isMobileSearchOpen.value) closeMobileSearch()
  }
}

onMounted(() => document.addEventListener('mousedown', onDocumentMousedown))
onBeforeUnmount(() => document.removeEventListener('mousedown', onDocumentMousedown))
</script>

<template>
  <header ref="headerRef" class="bg-neutral text-neutral-content shadow-sm sticky top-0 z-50">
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

      <div class="navbar-end">
        <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>

        <div class="relative hidden lg:block w-[170px]">
          <label for="country-search-desktop" class="sr-only">Search a country</label>
          <input
            id="country-search-desktop"
            ref="desktopInputRef"
            v-model="query"
            type="search"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-controls="country-search-listbox-desktop"
            :aria-expanded="isDropdownOpen"
            :aria-activedescendant="isDropdownOpen && results[activeIndex] ? `country-search-listbox-desktop-option-${activeIndex}` : undefined"
            autocomplete="off"
            placeholder="Search a country"
            class="w-full h-11 px-1 text-base bg-transparent text-neutral-content placeholder:text-neutral-content/60 border-0 border-b-2 border-neutral-content/40 focus:border-neutral-content focus:outline-none"
            @input="onInput"
            @focus="openDropdown"
            @keydown="onKeydown"
          />
          <CountrySearchResults
            v-if="isDropdownOpen"
            :results="results"
            :active-index="activeIndex"
            listbox-id="country-search-listbox-desktop"
            @select="selectResult"
          />
        </div>

        <button
          type="button"
          class="btn btn-ghost btn-circle lg:hidden min-h-11 min-w-11"
          aria-label="Search a country"
          @click="openMobileSearch"
        >
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="isMobileSearchOpen" class="lg:hidden bg-neutral text-neutral-content px-4 pb-4 relative">
      <label for="country-search-mobile" class="sr-only">Search a country</label>
      <input
        id="country-search-mobile"
        ref="mobileInputRef"
        v-model="query"
        type="search"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-controls="country-search-listbox-mobile"
        :aria-expanded="isDropdownOpen"
        :aria-activedescendant="isDropdownOpen && results[activeIndex] ? `country-search-listbox-mobile-option-${activeIndex}` : undefined"
        autocomplete="off"
        placeholder="Search a country"
        class="input border border-base-content/20 shadow-none w-full h-11 text-base bg-base-100 text-base-content"
        @input="onInput"
        @focus="openDropdown"
        @keydown="onKeydown"
      />
      <CountrySearchResults
        v-if="isDropdownOpen"
        :results="results"
        :active-index="activeIndex"
        listbox-id="country-search-listbox-mobile"
        @select="selectResult"
      />
    </div>
  </header>
</template>
