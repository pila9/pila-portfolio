<script setup lang="ts">
import type { Component } from 'vue'
import { ChartColumn, CodeXml, Compass, FileText, MessagesSquare, Users } from '@lucide/vue'
import { personalInfo, productSkills, type ProductSkill } from '@/data/portfolioData'

const skillIcons: Record<ProductSkill['icon'], Component> = {
  compass: Compass,
  messages: MessagesSquare,
  file: FileText,
  chart: ChartColumn,
  users: Users,
  code: CodeXml,
}
</script>

<template>
  <section id="about" class="section pt-8 md:pt-12">
    <div class="container mx-auto">
      <div class="text-center mb-12">
        <p class="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-4">
          About me
        </p>
        <h2 class="text-3xl font-bold text-slate-100 mb-4">Introduction</h2>
        <p v-if="personalInfo.bio" class="text-slate-400 max-w-2xl mx-auto">
          {{ personalInfo.bio }}
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-16 items-start">
        <!-- Left: Overview & Role Cards -->
        <div class="space-y-8">
          <div class="space-y-4 text-slate-300">
            <p
              v-for="(paragraph, i) in personalInfo.bioLong"
              :key="i"
              class="text-base leading-relaxed"
              :class="i === 0 ? 'text-lg text-slate-200' : ''"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- Right: Profile Image & Product Skills -->
        <div class="space-y-10">
          <!-- Profile -->
          <div class="flex flex-col items-center text-center">
            <div
              class="relative mb-4"
            >
              <div
                class="w-48 h-48 rounded-full overflow-hidden ring-4 ring-emerald-400/20 border-4 border-slate-700/50 shadow-xl"
              >
                <img
                  :src="personalInfo.profileImage"
                  :alt="personalInfo.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <h3 class="text-xl font-bold text-slate-100">
              {{ personalInfo.name }}
            </h3>
            <p class="text-emerald-400">
              {{ personalInfo.title }}
            </p>
          </div>

          <!-- Core strengths -->
          <div class="space-y-5">
            <h3 class="text-lg font-semibold text-slate-200">Core Strengths</h3>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="skill in productSkills"
                :key="skill.id"
                class="group flex gap-3 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4 transition-colors duration-200 hover:border-emerald-400/40 hover:bg-slate-800/70"
              >
                <span
                  class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/20 transition-transform duration-200 group-hover:scale-110"
                >
                  <component :is="skillIcons[skill.icon]" class="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p class="font-semibold text-slate-100">{{ skill.name }}</p>
                  <p class="mt-1 text-sm leading-snug text-slate-400">{{ skill.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
