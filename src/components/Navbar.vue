<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted, watch, type Component } from 'vue'
import { Award, Briefcase, Download, FolderKanban, GraduationCap, Menu, Send, User, Wrench, X } from '@lucide/vue'
import { resumeUrl } from '@/data/portfolioData'

interface NavLink {
  label: string
  id: string
  icon: Component
}

// Same order as the sections on the page. Contact is the "Let's talk" button.
const navLinks: NavLink[] = [
  { label: 'About', id: 'about', icon: User },
  { label: 'Skills', id: 'skills', icon: Wrench },
  { label: 'Projects', id: 'projects', icon: FolderKanban },
  { label: 'Experience', id: 'experience', icon: Briefcase },
  { label: 'Education', id: 'education', icon: GraduationCap },
  { label: 'Certifications', id: 'certifications', icon: Award },
]

// Roles shown one by one under the name in the header.
const openRoles = [
  'Product Manager',
  'Product Owner',
  'Business Analyst',
  'Data Analyst',
  'Full-Stack Developer',
  'AI Engineer',
  'Front-end Developer',
  'Web Developer',
  'Assistant Manager',
]
const roleIndex = ref(0)
let roleTimer: number | undefined

const isMenuOpen = ref(false)
const activeSection = ref('hero')
const scrolled = ref(false)
const progress = ref(0)

// ----- Which section is on screen -----
const sectionIds = ['hero', ...navLinks.map((l) => l.id), 'contact', 'reference']
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) activeSection.value = entry.target.id === 'reference' ? 'contact' : entry.target.id
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
)

// ----- Scroll state and reading progress -----
const onScroll = () => {
  scrolled.value = window.scrollY > 20
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
}

// ----- Sliding highlight behind the active desktop link -----
const linkEls = ref<HTMLElement[]>([])
const pill = ref({ left: 0, width: 0, visible: false })
const updatePill = () => {
  const index = navLinks.findIndex((l) => l.id === activeSection.value)
  const el = linkEls.value[index]
  pill.value = el ? { left: el.offsetLeft, width: el.offsetWidth, visible: true } : { ...pill.value, visible: false }
}
watch(activeSection, () => nextTick(updatePill))

// ----- Mobile menu -----
const closeMenu = () => (isMenuOpen.value = false)
const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu()
const onResize = () => {
  if (window.innerWidth >= 1024) closeMenu()
  updatePill()
}
watch(isMenuOpen, (open) => document.body.classList.toggle('overflow-hidden', open))

onMounted(() => {
  sectionIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKey)
  roleTimer = window.setInterval(() => (roleIndex.value = (roleIndex.value + 1) % openRoles.length), 2600)
  // Fonts can shift link widths after load.
  document.fonts?.ready.then(updatePill)
})

onUnmounted(() => {
  observer.disconnect()
  window.clearInterval(roleTimer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('overflow-hidden')
})

const isActive = (id: string) => activeSection.value === id
const contactActive = computed(() => isActive('contact'))
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <!-- Reading progress -->
    <div class="absolute inset-x-0 top-0 h-0.5 bg-transparent" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 transition-[width] duration-150 ease-out"
        :style="{ width: progress + '%' }"
      />
    </div>

    <div class="mx-auto max-w-7xl px-3 sm:px-4 transition-all duration-300" :class="scrolled ? 'pt-3' : 'pt-4'">
      <nav
        class="flex items-center justify-between gap-3 rounded-2xl border px-3 py-2 sm:px-4 transition-all duration-300"
        :class="
          scrolled || isMenuOpen
            ? 'border-slate-700/60 bg-slate-900/80 shadow-lg shadow-slate-950/50 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        "
        aria-label="Main navigation"
      >
        <!-- Logo -->
        <a href="#hero" class="group flex items-center gap-2.5" @click="closeMenu" aria-label="San Pila, back to top">
          <span
            class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-400 text-sm font-extrabold text-slate-900 shadow-md shadow-emerald-500/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
          >
            SP
          </span>
          <span class="flex min-w-0 flex-col leading-tight">
            <span class="text-base font-bold text-slate-100 transition-colors group-hover:text-emerald-400">San Pila</span>
            <span class="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span class="sr-only">Open to roles: {{ openRoles.join(', ') }}</span>
              <span aria-hidden="true" class="whitespace-nowrap">Open to</span>
              <span aria-hidden="true" class="relative inline-grid overflow-hidden">
                <Transition
                  enter-active-class="transition duration-300 ease-out"
                  enter-from-class="opacity-0 translate-y-2"
                  leave-active-class="transition duration-300 ease-in absolute inset-0"
                  leave-to-class="opacity-0 -translate-y-2"
                >
                  <span :key="roleIndex" class="whitespace-nowrap font-semibold text-emerald-300">
                    {{ openRoles[roleIndex] }}
                  </span>
                </Transition>
              </span>
            </span>
          </span>
        </a>

        <!-- Desktop links with a sliding highlight -->
        <div class="relative hidden items-center lg:flex">
          <span
            class="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30 transition-all duration-300 ease-out"
            :class="pill.visible ? 'opacity-100' : 'opacity-0'"
            :style="{ left: pill.left + 'px', width: pill.width + 'px' }"
            aria-hidden="true"
          />
          <a
            v-for="link in navLinks"
            :key="link.id"
            ref="linkEls"
            :href="'#' + link.id"
            :aria-current="isActive(link.id) ? 'location' : undefined"
            class="relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 xl:px-4"
            :class="isActive(link.id) ? 'text-emerald-300' : 'text-slate-300 hover:text-white'"
          >
            {{ link.label }}
          </a>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-2">
          <a
            v-if="resumeUrl"
            :href="resumeUrl"
            download="San-Pila-CV.pdf"
            class="hidden items-center gap-1.5 rounded-xl border border-slate-600 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-emerald-400 hover:text-emerald-400 sm:flex"
            title="Download my CV (PDF)"
          >
            <Download class="h-4 w-4" />
            CV
          </a>
          <a
            href="#contact"
            class="group hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-md shadow-emerald-500/20 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/30 hover:brightness-110 sm:flex"
            :class="contactActive ? 'ring-2 ring-emerald-300 ring-offset-2 ring-offset-slate-900' : ''"
          >
            Let's talk
            <Send class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <!-- Mobile menu button -->
          <button
            type="button"
            class="rounded-xl p-2 text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 lg:hidden"
            :aria-expanded="isMenuOpen"
            aria-controls="mobile-menu"
            :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
            @click="isMenuOpen = !isMenuOpen"
          >
            <X v-if="isMenuOpen" class="h-6 w-6" />
            <Menu v-else class="h-6 w-6" />
          </button>
        </div>
      </nav>

      <!-- Mobile menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="isMenuOpen"
          id="mobile-menu"
          class="mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-slate-700/60 bg-slate-900/95 p-3 shadow-xl shadow-slate-950/60 backdrop-blur-md lg:hidden"
        >
          <div class="grid grid-cols-2 gap-2">
            <a
              v-for="link in navLinks"
              :key="link.id"
              :href="'#' + link.id"
              :aria-current="isActive(link.id) ? 'location' : undefined"
              class="flex items-center gap-3 rounded-xl border px-3 py-3 text-sm font-medium transition-colors"
              :class="
                isActive(link.id)
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-slate-700/60 text-slate-300 hover:border-slate-600 hover:bg-slate-800/60 hover:text-white'
              "
              @click="closeMenu"
            >
              <component :is="link.icon" class="h-4 w-4 shrink-0" />
              {{ link.label }}
            </a>
          </div>
          <div class="mt-3 grid grid-cols-2 gap-2 border-t border-slate-700/60 pt-3">
            <a
              v-if="resumeUrl"
              :href="resumeUrl"
              download="San-Pila-CV.pdf"
              class="flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-3 py-3 text-sm font-medium text-slate-200 hover:border-emerald-400 hover:text-emerald-400"
              @click="closeMenu"
            >
              <Download class="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#contact"
              class="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-3 text-sm font-semibold text-slate-900"
              :class="resumeUrl ? '' : 'col-span-2'"
              @click="closeMenu"
            >
              Let's talk
              <Send class="h-4 w-4" />
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>
