<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { featuredActivities } from '../data/activities'
import { vScrollReveal } from '../directives/scrollReveal'

const { t } = useI18n()
const track = ref<HTMLElement | null>(null)
const currentIndex = ref(0)
const visibleCount = ref(3)
const slideWidth = ref(0)

const maxIndex = computed(() => Math.max(0, featuredActivities.length - visibleCount.value))
const dots = computed(() => Array.from({ length: maxIndex.value + 1 }, (_, index) => index))
const trackStyle = computed(() => ({
  transform: `translateX(-${currentIndex.value * slideWidth.value}px)`,
}))

function updateMetrics() {
  visibleCount.value = window.innerWidth <= 640 ? 1 : window.innerWidth <= 980 ? 2 : 3

  const firstCard = track.value?.querySelector<HTMLElement>('.activity-card')
  if (track.value && firstCard) {
    const gap = Number.parseFloat(getComputedStyle(track.value).columnGap) || 0
    slideWidth.value = firstCard.getBoundingClientRect().width + gap
  }

  currentIndex.value = Math.min(currentIndex.value, maxIndex.value)
}

function goTo(index: number) {
  currentIndex.value = Math.max(0, Math.min(index, maxIndex.value))
}

onMounted(() => {
  updateMetrics()
  window.addEventListener('resize', updateMetrics)
})

onBeforeUnmount(() => window.removeEventListener('resize', updateMetrics))
</script>

<template>
  <section id="kegiatan" class="activity-showcase" aria-labelledby="activity-showcase-title">
    <div class="activity-showcase-inner">
      <header class="activity-showcase-header" v-scroll-reveal>
        <div class="activity-showcase-copy">
          <h2 id="activity-showcase-title">{{ t('activityPages.showcaseTitle') }}</h2>
          <p>{{ t('activityPages.showcaseDescription') }}</p>
        </div>

        <div class="activity-showcase-actions">
          <div class="activity-carousel-controls">
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="t('activityPages.previous')"
              :disabled="currentIndex === 0"
              @click="goTo(currentIndex - 1)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5m7 7-7-7 7-7" />
              </svg>
            </button>
            <button
              class="carousel-arrow carousel-arrow-next"
              type="button"
              :aria-label="t('activityPages.next')"
              :disabled="currentIndex === maxIndex"
              @click="goTo(currentIndex + 1)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>
          <RouterLink class="all-activities-link" :to="{ name: 'activity-list' }">
            {{ t('activityPages.allActivities') }}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3.5 10h12m-5-5 5 5-5 5" />
            </svg>
          </RouterLink>
        </div>
      </header>

      <div class="activity-carousel-viewport">
        <div ref="track" class="activity-carousel-track" :style="trackStyle">
          <article
            v-for="activity in featuredActivities"
            :key="activity.slug"
            class="activity-card"
            v-scroll-reveal
          >
            <RouterLink
              class="activity-card-image-link"
              :to="{ name: 'activity-detail', params: { slug: activity.slug } }"
              :aria-label="`${t('activityPages.exploreActivity')}: ${activity.title}`"
            >
              <img
                class="activity-card-image"
                :src="activity.image"
                :alt="activity.title"
                loading="lazy"
                decoding="async"
              />
            </RouterLink>
            <div class="activity-card-content">
              <h3>{{ activity.title }}</h3>
              <p>{{ activity.description }}</p>
              <RouterLink
                class="activity-explore-link"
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

      <div class="activity-carousel-dots" :aria-label="t('activityPages.carouselNavigation')">
        <button
          v-for="dot in dots"
          :key="dot"
          type="button"
          class="carousel-dot"
          :class="{ 'carousel-dot-active': currentIndex === dot }"
          :aria-label="`${t('activityPages.slide')} ${dot + 1}`"
          :aria-current="currentIndex === dot ? 'true' : undefined"
          @click="goTo(dot)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.activity-showcase {
  background: #f5faf6;
  color: #14283f;
  padding: 88px 36px 72px;
}

.activity-showcase-inner {
  width: min(100%, 1380px);
  margin: 0 auto;
}

.activity-showcase-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  margin-bottom: 48px;
}

.activity-showcase-copy {
  max-width: 760px;
}

.activity-showcase-copy h2 {
  font-size: clamp(2rem, 3.2vw, 2.8rem);
  letter-spacing: -0.04em;
  line-height: 1.15;
}

.activity-showcase-copy p {
  margin-top: 16px;
  color: #566575;
  font-size: 1.1rem;
  line-height: 1.65;
}

.activity-showcase-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 14px;
}

.activity-carousel-controls {
  display: flex;
  gap: 10px;
}

.carousel-arrow {
  display: grid;
  width: 52px;
  height: 52px;
  place-items: center;
  border: 1px solid #d5e0dc;
  border-radius: 50%;
  background: #fff;
  color: #718094;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    color 160ms ease,
    background-color 160ms ease;
}

.carousel-arrow:hover:not(:disabled),
.carousel-arrow-next {
  border-color: #07843b;
  color: #07843b;
}

.carousel-arrow-next:hover:not(:disabled) {
  background: #e9f6ed;
}

.carousel-arrow:disabled {
  cursor: default;
  opacity: 0.55;
}

.carousel-arrow svg,
.all-activities-link svg,
.activity-explore-link svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.all-activities-link {
  display: inline-flex;
  min-height: 52px;
  align-items: center;
  gap: 10px;
  border: 1px solid #07843b;
  border-radius: 12px;
  color: #087c38;
  font-weight: 700;
  padding: 0 20px;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 160ms ease,
    color 160ms ease;
}

.all-activities-link:hover,
.all-activities-link:focus-visible {
  background: #07843b;
  color: #fff;
}

.activity-carousel-viewport {
  overflow: hidden;
}

.activity-carousel-track {
  display: flex;
  gap: 24px;
  transition: transform 320ms ease;
}

.activity-card {
  display: flex;
  min-width: 0;
  flex: 0 0 calc((100% - 48px) / 3);
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e1e9e5;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 8px 22px rgb(23 75 40 / 5%);
}

.activity-card-image-link {
  display: block;
  overflow: hidden;
}

.activity-card-image {
  display: block;
  width: 100%;
  aspect-ratio: 1.58 / 1;
  object-fit: cover;
  transition: transform 240ms ease;
}

.activity-card-image-link:hover .activity-card-image {
  transform: scale(1.035);
}

.activity-card-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 22px 24px 24px;
}

.activity-card-content h3 {
  color: #14283f;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.activity-card-content p {
  margin-top: 10px;
  color: #566575;
  line-height: 1.6;
}

.activity-explore-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 20px;
  color: #087c38;
  font-weight: 700;
  text-decoration: none;
}

.activity-explore-link:hover,
.activity-explore-link:focus-visible {
  color: #055f2a;
}

.activity-carousel-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 34px;
}

.carousel-dot {
  width: 10px;
  height: 10px;
  border: 0;
  border-radius: 99px;
  background: #d3ddd7;
  cursor: pointer;
  padding: 0;
  transition:
    width 180ms ease,
    background-color 180ms ease;
}

.carousel-dot-active {
  width: 30px;
  background: #07843b;
}

@media (max-width: 980px) {
  .activity-showcase-header {
    flex-direction: column;
  }

  .activity-showcase-actions {
    width: 100%;
    justify-content: space-between;
  }

  .activity-card {
    flex-basis: calc((100% - 24px) / 2);
  }
}

@media (max-width: 640px) {
  .activity-showcase {
    padding: 68px 22px 56px;
  }

  .activity-showcase-header {
    gap: 22px;
    margin-bottom: 30px;
  }

  .activity-showcase-copy p {
    font-size: 1rem;
  }

  .activity-showcase-actions {
    flex-wrap: wrap;
    gap: 12px;
  }

  .activity-carousel-controls {
    gap: 8px;
  }

  .carousel-arrow {
    width: 46px;
    height: 46px;
  }

  .all-activities-link {
    min-height: 46px;
    gap: 7px;
    padding: 0 13px;
    font-size: 14px;
  }

  .activity-carousel-track {
    gap: 16px;
  }

  .activity-card {
    flex-basis: 100%;
  }

  .activity-card-content {
    padding: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .activity-carousel-track,
  .activity-card-image,
  .carousel-dot {
    transition-duration: 0.01ms;
  }
}
</style>
