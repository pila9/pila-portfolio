<script setup lang="ts">
import { projects } from '@/data/portfolioData'
import { LoaderCircle } from '@lucide/vue'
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

      <div class="space-y-16">
        <div
          v-for="project in projects"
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
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true"></span>
                  <span>{{ item }}</span>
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
