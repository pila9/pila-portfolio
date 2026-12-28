<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { projects, type ProjectCategory } from '@/data/portfolioData'
import { Building2, LoaderCircle, UserRound } from '@lucide/vue'

const tabs = [
  { id: 'company' as ProjectCategory, label: 'Company Work', icon: Building2 },
  { id: 'personal' as ProjectCategory, label: 'Personal Projects', icon: UserRound },
].map((tab) => ({ ...tab, count: projects.filter((p) => p.category === tab.id).length }))

const activeTab = ref<ProjectCategory>('company')
const visibleProjects = computed(() => projects.filter((p) => p.category === activeTab.value))

// Arrow keys, Home and End move between tabs.
async function onTabKeydown(event: KeyboardEvent, index: number) {
  const last = tabs.length - 1
  const next = {
    ArrowRight: index === last ? 0 : index + 1,
    ArrowLeft: index === 0 ? last : index - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return
  event.preventDefault()
  activeTab.value = tabs[next].id
  await nextTick()
  document.getElementById(`projects-tab-${tabs[next].id}`)?.focus()
}
</script>

<template>
  <section id="projects" class="section">
    <div class="container mx-auto">
      <div class="text-center mb-12">
        <p class="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-4">
          Selected work
        </p>
        <h2 class="text-3xl font-bold text-slate-100 mb-4">Featured Projects</h2>
        <p class="text-slate-400 max-w-2xl mx-auto">
          Products I have built and helped deliver, from digital wallets and payment
          gateways to service marketplaces, admin systems and my own full-stack projects.
        </p>
      </div>

      <div class="flex justify-center mb-10">
        <div
          role="tablist"
          aria-label="Project type"
          class="grid grid-cols-2 w-full max-w-md gap-1 p-1 bg-slate-800/50 border border-slate-700/50 rounded-xl"
        >
          <button
            v-for="(tab, index) in tabs"
            :id="`projects-tab-${tab.id}`"
            :key="tab.id"
            type="button"
            role="tab"
            aria-controls="projects-panel"
            :aria-selected="activeTab === tab.id"
            :tabindex="activeTab === tab.id ? 0 : -1"
            :class="[
              'inline-flex items-center justify-center gap-2 min-h-11 px-2 sm:px-4 py-2 text-sm font-medium rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
              activeTab === tab.id
                ? 'text-emerald-300 bg-emerald-500/15 border-emerald-400/40'
                : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-700/40',
            ]"
            @click="activeTab = tab.id"
            @keydown="onTabKeydown($event, index)"
          >
            <component :is="tab.icon" class="hidden sm:block w-4 h-4" aria-hidden="true" />
            {{ tab.label }}
            <span class="text-xs opacity-80">{{ tab.count }}</span>
          </button>
        </div>
      </div>

      <div
        id="projects-panel"
        role="tabpanel"
        :aria-labelledby="`projects-tab-${activeTab}`"
        class="space-y-16"
      >
        <div
          v-for="project in visibleProjects"
          :key="project.id"
          class="group bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300"
        >
          <div class="grid lg:grid-cols-2 gap-0">
            <!-- Image -->
           <div
             v-if="project.image"
             class="relative aspect-[16/9] lg:aspect-auto lg:h-full overflow-hidden">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-contain transition-transform duration-500"
                loading="lazy"
              />
              <div
                class="absolute top-4 left-4 text-3xl font-bold text-slate-100/30"
              >
              </div>
              <div
                v-if="project.subtitle"
                class="absolute bottom-4 left-4 px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-medium rounded-full backdrop-blur-sm"
              >
                {{ project.subtitle }}
              </div>
            </div>

            <!-- Content -->
            <div
              :class="[
                'p-8 space-y-5',
                project.image ? 'lg:col-span-1' : 'lg:col-span-2',
              ]"
            >
              <div>
                <div class="flex flex-wrap items-baseline gap-3 mb-1">
                  <h3
                    class="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors"
                  >
                    {{ project.title }}
                  </h3>
                  <span
                    v-if="project.status"
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-amber-300 bg-amber-500/10 border border-amber-400/30 rounded-full"
                  >
                    <LoaderCircle class="w-3.5 h-3.5 animate-spin" />
                    {{ project.status }}
                  </span>
                </div>
                <p class="text-slate-400 text-sm">
                  {{ project.subtitle }}
                </p>
                <p
                  v-if="project.company"
                  class="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-300"
                >
                  <Building2 class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {{ project.company }}
                </p>
              </div>

              <p class="text-slate-300 text-sm leading-relaxed">
                {{ project.description }}
              </p>

              <ul
                v-if="project.highlights?.length"
                class="space-y-1.5 text-slate-300 text-sm leading-relaxed"
              >
                <li
                  v-for="item in project.highlights"
                  :key="item"
                  class="flex gap-2"
                >
                  <span v-if="item.startsWith('## ')" class="pt-2 font-semibold text-slate-100">{{ item.slice(3) }}</span>
                  <template v-else>
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true"></span>
                    <span>{{ item }}</span>
                  </template>
                </li>
              </ul>

              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.techStack"
                  :key="tech"
                  class="px-3 py-1 text-xs font-medium text-slate-300 bg-slate-900/50 border border-slate-700/50 rounded-full"
                >
                  {{ tech }}
                </span>
              </div>

              <div
                v-if="project.privacy && !project.links?.live"
                class="flex items-center gap-4 pt-2"
              >
                <span
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-900/50 border border-slate-700/50 rounded-lg"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 15V17M12 11V13M18 12C18 19 12 21 12 21C12 21 6 19 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12Z"
                      stroke="#94a3bc"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  {{ project.privacyLabel || "It's Privacy" }}
                </span>
              </div>
              <div
                v-else-if="project.links?.live"
                class="flex items-center gap-4 pt-2"
              >
                <a
                  :href="project.links.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-500/20 border border-amber-400/30 rounded-lg hover:bg-amber-500/30 transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 13H12V19L19.995 12 L12 5V11H18V13Z"
                      fill="#FBBF24"
                    />
                  </svg>
                  {{ project.buttonText || 'View Project' }}
                </a>
                <a
                  v-for="extra in project.extraLinks"
                  :key="extra.url"
                  :href="extra.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-slate-900/50 border border-slate-600/50 rounded-lg hover:bg-slate-800/70 transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 13H12V19L19.995 12 L12 5V11H18V13Z"
                      fill="#cbd5e1"
                    />
                  </svg>
                  {{ extra.label }}
                </a>
                <span
                  v-if="project.comingSoonLabel"
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-900/50 border border-slate-600/50 rounded-lg"
                  aria-label="App coming soon"
                >
                  {{ project.comingSoonLabel }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
