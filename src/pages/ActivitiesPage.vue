<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import DonationAccounts from '../components/DonationAccounts.vue'
import { activities } from '../data/activities'
import { vScrollReveal } from '../directives/scrollReveal'

const { t } = useI18n()
</script>

<template>
  <main class="activities-page">
    <div class="activities-page-inner">
      <header class="activities-page-header" v-scroll-reveal>
        <p>{{ t('activityPages.showcaseTitle') }}</p>
        <h1>{{ t('activityPages.allTitle') }}</h1>
        <div>{{ t('activityPages.allDescription') }}</div>
      </header>

      <div class="activities-page-grid">
        <article
          v-for="activity in activities"
          :key="activity.slug"
          class="activities-page-card"
          v-scroll-reveal
        >
          <RouterLink
            class="activities-page-image-link"
            :to="{ name: 'activity-detail', params: { slug: activity.slug } }"
            :aria-label="t('activityPages.exploreActivity', { title: activity.title })"
          >
            <img
              class="activities-page-image"
              :src="activity.image"
              :alt="activity.title"
              loading="lazy"
              decoding="async"
            />
          </RouterLink>

          <div class="activities-page-card-content">
            <h2>{{ activity.title }}</h2>
            <p>{{ activity.description }}</p>
            <RouterLink
              class="activities-page-explore"
              :to="{ name: 'activity-detail', params: { slug: activity.slug } }"
            >
              {{ t('activityPages.explore') }}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3.5 10h12m-5-5 5 5-5 5" />
              </svg>
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
    <DonationAccounts />
  </main>
</template>

<style scoped>
.activities-page {
  min-height: calc(100vh - 84px);
  background: #f5faf6;
  color: #14283f;
  padding: 76px 36px 88px;
}

.activities-page-inner {
  width: min(100%, 1280px);
  margin: 0 auto;
}

.activities-page-header {
  max-width: 760px;
  margin-bottom: 42px;
}

.activities-page-header > p {
  color: #087c38;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.activities-page-header h1 {
  margin-top: 10px;
  font-size: clamp(2.4rem, 4vw, 3.5rem);
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.activities-page-header div {
  margin-top: 16px;
  color: #566575;
  font-size: 1.1rem;
  line-height: 1.7;
}

.activities-page-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 24px;
}

.activities-page-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e1e9e5;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 8px 22px rgb(23 75 40 / 5%);
}

.activities-page-image-link,
.activities-page-placeholder {
  display: grid;
  width: 100%;
  aspect-ratio: 1.58 / 1;
  overflow: hidden;
  place-items: center;
}

.activities-page-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 240ms ease;
}

.activities-page-image-link:hover .activities-page-image {
  transform: scale(1.035);
}

.activities-page-card-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 22px 24px 24px;
}

.activities-page-card-content h2 {
  color: #14283f;
  font-size: 1.2rem;
  line-height: 1.4;
}

.activities-page-card-content p {
  margin-top: 10px;
  color: #566575;
  line-height: 1.6;
}

.activities-page-explore {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 20px;
  color: #087c38;
  font-weight: 700;
  text-decoration: none;
}

.activities-page-explore svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

@media (max-width: 980px) {
  .activities-page-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .activities-page {
    padding: 58px 22px 72px;
  }

  .activities-page-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .activities-page-card-content {
    padding: 20px;
  }
}
</style>
