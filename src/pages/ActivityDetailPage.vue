<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { activities } from '../data/activities'
import { vScrollReveal } from '../directives/scrollReveal'

const route = useRoute()
const { t } = useI18n()
const activity = computed(() => activities.find((item) => item.slug === route.params.slug))
</script>

<template>
  <main v-if="activity" class="activity-detail-page">
    <div class="activity-detail-inner">
      <RouterLink class="activity-back-link" :to="{ name: 'activity-list' }">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16 10H4m5 5-5-5 5-5" />
        </svg>
        {{ t('activityPages.backToAll') }}
      </RouterLink>

      <header class="activity-detail-header" v-scroll-reveal>
        <p>{{ t('activityPages.showcaseTitle') }}</p>
        <h1>{{ activity.title }}</h1>
        <div>{{ activity.description }}</div>
      </header>

      <section class="activity-documentation" :aria-label="t('activityPages.documentation')" v-scroll-reveal>
        <h2>{{ t('activityPages.documentation') }}</h2>
        <div class="activity-photo">
          <img :src="activity.image" :alt="activity.title" loading="lazy" decoding="async" />
        </div>
      </section>
    </div>
  </main>

  <main v-else class="activity-not-found">
    <div>
      <h1>{{ t('activityPages.notFoundTitle') }}</h1>
      <p>{{ t('activityPages.notFoundDescription') }}</p>
      <RouterLink class="activity-not-found-link" :to="{ name: 'activity-list' }">
        {{ t('activityPages.allActivities') }}
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.activity-detail-page {
  min-height: calc(100vh - 84px);
  background: #fff;
  color: #14283f;
  padding: 54px 36px 88px;
}

.activity-detail-inner {
  width: min(100%, 1280px);
  margin: 0 auto;
}

.activity-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #087c38;
  font-weight: 700;
  text-decoration: none;
}

.activity-back-link svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.activity-detail-header {
  max-width: 850px;
  margin: 42px 0;
}

.activity-detail-header > p {
  color: #087c38;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.activity-detail-header h1 {
  margin-top: 10px;
  font-size: clamp(2.3rem, 4vw, 3.5rem);
  letter-spacing: -0.045em;
  line-height: 1.12;
}

.activity-detail-header div {
  margin-top: 18px;
  color: #566575;
  font-size: 1.1rem;
  line-height: 1.75;
}

.activity-documentation h2 {
  margin-bottom: 20px;
  font-size: 1.55rem;
}

.activity-photo img {
  display: block;
  width: min(100%, 980px);
  max-height: 640px;
  border-radius: 14px;
  background: #f5faf6;
  object-fit: cover;
}

.activity-not-found {
  display: grid;
  min-height: calc(100vh - 84px);
  place-items: center;
  background: #f5faf6;
  color: #14283f;
  padding: 32px;
  text-align: center;
}

.activity-not-found p {
  margin-top: 12px;
  color: #566575;
}

.activity-not-found-link {
  display: inline-flex;
  margin-top: 22px;
  border-radius: 999px;
  background: #07843b;
  color: #fff;
  font-weight: 700;
  padding: 12px 20px;
  text-decoration: none;
}

@media (max-width: 760px) {
  .activity-detail-page {
    padding: 42px 22px 72px;
  }

  .activity-detail-header {
    margin: 34px 0;
  }

  .activity-photo img {
    max-height: 460px;
  }
}
</style>
