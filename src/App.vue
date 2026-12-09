<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { RouterView, useRoute } from "vue-router";
import ActivityShowcase from "./components/ActivityShowcase.vue";
import BranchLocations from "./components/BranchLocations.vue";
import DonationAccounts from "./components/DonationAccounts.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { activities } from "./data/activities";
import { vScrollReveal } from "./directives/scrollReveal";
import { localeOptions, type LocaleCode } from "./i18n";

const { locale, t } = useI18n();
const route = useRoute();
const siteUrl = "https://www.yamestaindonesia.site";
const languageMenuOpen = ref(false);
const mobileMenuOpen = ref(false);
const heroActivityPhoto = "/images/activity-feature.jpg";
const aboutActivityPhoto = "/images/about-activity.jpg";
const whatsappUrl = "https://wa.me/6285780956636?text=Halo%20YAMESTA%20Indonesia%20Peduli";

const isHomePage = computed(() => route.name === "home");
const selectedLanguage = computed(
  () => localeOptions.find((option) => option.value === locale.value) ?? localeOptions[0],
);
const pageMetadata = computed(() => {
  const activity =
    route.name === "activity-detail"
      ? activities.find((item) => item.slug === route.params.slug)
      : undefined;

  if (activity) {
    return {
      title: `${activity.title} | YAMESTA Indonesia Peduli`,
      description: activity.description,
      url: `${siteUrl}${route.path}`,
    };
  }

  if (route.name === "activity-list") {
    return {
      title: "Daftar Kegiatan Sosial | YAMESTA Indonesia Peduli",
      description:
        "Lihat dokumentasi kegiatan sosial, pendidikan, dan kepedulian YAMESTA Indonesia Peduli.",
      url: `${siteUrl}${route.path}`,
    };
  }

  return {
    title: "YAMESTA Indonesia Peduli",
    description:
      "YAMESTA Indonesia Peduli bergerak dalam kegiatan sosial, pendidikan, dan kepedulian masyarakat. Kenali program, kegiatan, dan cara berdonasi.",
    url: `${siteUrl}${route.path}`,
  };
});

function updateMetadata(selector: string, attribute: "content" | "href", value: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

watch(
  pageMetadata,
  ({ title, description, url }) => {
    document.title = title;
    updateMetadata('meta[name="description"]', "content", description);
    updateMetadata('meta[property="og:title"]', "content", title);
    updateMetadata('meta[property="og:description"]', "content", description);
    updateMetadata('meta[property="og:url"]', "content", url);
    updateMetadata('link[rel="canonical"]', "href", url);
    updateMetadata('meta[name="twitter:title"]', "content", title);
    updateMetadata('meta[name="twitter:description"]', "content", description);
  },
  { immediate: true },
);

function homeSectionTarget(id: string) {
  return { name: "home", hash: `#${id}` };
}

function selectLanguage(value: LocaleCode) {
  locale.value = value;
  languageMenuOpen.value = false;
  mobileMenuOpen.value = false;
}

function closeMenusOnEscape(event: KeyboardEvent) {
  if (event.key === "Escape") {
    languageMenuOpen.value = false;
    mobileMenuOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener("keydown", closeMenusOnEscape);
});

onBeforeUnmount(() => window.removeEventListener("keydown", closeMenusOnEscape));
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" :to="homeSectionTarget('beranda')" :aria-label="t('nav.home')">
        <img class="brand-logo" src="/logo.jpg" alt="" />
      </RouterLink>

      <button
        class="mobile-menu-toggle"
        type="button"
        :aria-label="mobileMenuOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')"
        :aria-expanded="mobileMenuOpen"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <nav
        class="main-nav"
        :class="{ 'main-nav-open': mobileMenuOpen }"
        :aria-label="t('nav.label')"
      >
        <RouterLink :to="homeSectionTarget('beranda')" @click="mobileMenuOpen = false">
          {{ t("nav.home") }}
        </RouterLink>
        <RouterLink :to="homeSectionTarget('tentang-kami')" @click="mobileMenuOpen = false">
          {{ t("nav.about") }}
        </RouterLink>
        <RouterLink :to="homeSectionTarget('visi-misi')" @click="mobileMenuOpen = false">
          {{ t("nav.vision") }}
        </RouterLink>
        <RouterLink :to="homeSectionTarget('kegiatan')" @click="mobileMenuOpen = false">
          {{ t("nav.activities") }}
        </RouterLink>
        <RouterLink :to="homeSectionTarget('program')" @click="mobileMenuOpen = false">
          {{ t("nav.programs") }}
        </RouterLink>
      </nav>

      <div class="language-picker">
        <button
          class="language-trigger"
          type="button"
          aria-haspopup="listbox"
          :aria-expanded="languageMenuOpen"
          :aria-label="t('accessibility.chooseLanguage')"
          @click="languageMenuOpen = !languageMenuOpen"
        >
          <img class="flag-icon" :src="selectedLanguage.flag" alt="" aria-hidden="true" />
          <span>{{ selectedLanguage.code }}</span>
          <svg class="chevron" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 6 4.5 4 4.5-4" />
          </svg>
        </button>

        <ul
          v-if="languageMenuOpen"
          class="language-menu"
          role="listbox"
          :aria-label="t('accessibility.chooseLanguage')"
        >
          <li v-for="option in localeOptions" :key="option.value" role="presentation">
            <button
              class="language-option"
              :class="{ 'language-option-selected': locale === option.value }"
              type="button"
              role="option"
              :aria-selected="locale === option.value"
              @click="selectLanguage(option.value)"
            >
              <img class="flag-icon" :src="option.flag" alt="" aria-hidden="true" />
              <span class="language-code">{{ option.code }}</span>
              <span class="language-name">{{ t(`languages.${option.value}`) }}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </header>

  <main v-if="isHomePage">
    <section
      id="beranda"
      class="home-hero"
      aria-labelledby="home-hero-title"
      :style="{ '--hero-image': 'url(' + heroActivityPhoto + ')' }"
    >
      <div class="hero-content">
        <h1 id="home-hero-title">{{ t("hero.title") }}</h1>
        <p>{{ t("hero.subtitle") }}</p>
        <div class="hero-actions">
          <a class="hero-donation" href="#rekening-donasi">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M10 16.5S3.8 12.7 3.8 8.4a3.2 3.2 0 0 1 6.2-1.2 3.2 3.2 0 0 1 6.2 1.2c0 4.3-6.2 8.1-6.2 8.1Z"
              />
            </svg>
            <span>{{ t("visionMission.donate") }}</span>
          </a>
          <a class="hero-about" href="#tentang-kami">
            <span>{{ t("nav.about") }}</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3.5 10h12m-5-5 5 5-5 5" />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <section id="tentang-kami" class="about-section" aria-labelledby="about-title">
      <div class="about-inner" v-scroll-reveal>
        <img
          class="about-image"
          :src="aboutActivityPhoto"
          :alt="t('about.imageAlt')"
          loading="lazy"
          decoding="async"
        />

        <div class="about-copy">
          <p class="about-eyebrow">{{ t("about.eyebrow") }}</p>
          <h2 id="about-title">{{ t("about.title") }}</h2>
          <p class="about-description">{{ t("about.description") }}</p>
          <p class="about-support">{{ t("about.support") }}</p>
        </div>
      </div>
    </section>

    <section id="visi-misi" class="vision-section" aria-labelledby="vision-title">
      <div class="vision-inner">
        <header class="vision-heading" v-scroll-reveal>
          <p class="vision-eyebrow">{{ t("visionMission.eyebrow") }}</p>
          <h2 id="vision-title">{{ t("visionMission.title") }}</h2>
        </header>

        <div class="vision-grid">
          <article class="vision-card" v-scroll-reveal>
            <span class="vision-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4.25" />
                <path
                  d="M12 2.5v3m0 13v3m9.5-9.5h-3m-13 0h-3m16.22-6.72-2.12 2.12m-9.2 9.2-2.12 2.12m13.44 0-2.12-2.12m-9.2-9.2L4.28 4.28"
                />
              </svg>
            </span>
            <p class="vision-card-label">{{ t("visionMission.visionLabel") }}</p>
            <p class="vision-statement">{{ t("visionMission.visionText") }}</p>
            <div class="vision-actions">
              <a class="vision-cta vision-cta-about" href="#tentang-kami">
                <span>{{ t("nav.about") }}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3.5 10h12m-5-5 5 5-5 5" />
                </svg>
              </a>
            </div>
          </article>

          <article class="mission-card" aria-labelledby="mission-title" v-scroll-reveal>
            <h3 id="mission-title">{{ t("visionMission.missionLabel") }}</h3>
            <ol class="mission-list">
              <li>{{ t("visionMission.mission1") }}</li>
              <li>{{ t("visionMission.mission2") }}</li>
              <li>{{ t("visionMission.mission3") }}</li>
              <li>{{ t("visionMission.mission4") }}</li>
              <li>{{ t("visionMission.mission5") }}</li>
              <li>{{ t("visionMission.mission6") }}</li>
            </ol>
          </article>
        </div>
      </div>
    </section>

    <section
      id="kegiatan-program"
      class="activities-section"
      aria-labelledby="activities-programs-title"
    >
      <div class="activities-inner">
        <header class="activities-heading" v-scroll-reveal>
          <p class="activities-eyebrow">{{ t("activities.eyebrow") }}</p>
          <h2 id="activities-programs-title">{{ t("activitiesPrograms.title") }}</h2>
          <p>{{ t("activitiesPrograms.description") }}</p>
        </header>

        <div class="activities-programs-grid">
          <section class="activity-group" aria-labelledby="activities-title" v-scroll-reveal>
            <h3 id="activities-title">{{ t("activities.title") }}</h3>
            <ol class="activities-list">
              <li>{{ t("activities.item1") }}</li>
              <li>{{ t("activities.item2") }}</li>
              <li>{{ t("activities.item3") }}</li>
              <li>{{ t("activities.item4") }}</li>
              <li>{{ t("activities.item5") }}</li>
              <li>{{ t("activities.item6") }}</li>
              <li>{{ t("activities.item7") }}</li>
              <li>{{ t("activities.item8") }}</li>
              <li>{{ t("activities.item9") }}</li>
            </ol>
          </section>

          <section
            id="program"
            class="activity-group"
            aria-labelledby="programs-title"
            v-scroll-reveal
          >
            <h3 id="programs-title">{{ t("programs.title") }}</h3>
            <ol class="activities-list">
              <li id="program-1">{{ t("programs.item1") }}</li>
              <li id="program-2">{{ t("programs.item2") }}</li>
              <li id="program-3">{{ t("programs.item3") }}</li>
              <li id="program-4">{{ t("programs.item4") }}</li>
              <li id="program-5">{{ t("programs.item5") }}</li>
              <li id="program-6">{{ t("programs.item6") }}</li>
              <li id="program-7">{{ t("programs.item7") }}</li>
              <li id="program-8">{{ t("programs.item8") }}</li>
            </ol>
          </section>
        </div>
      </div>
    </section>

    <ActivityShowcase />
    <DonationAccounts />
    <BranchLocations />
  </main>
  <RouterView v-else />
  <SiteFooter />
  <a
    class="whatsapp-float"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Hubungi YAMESTA Indonesia Peduli melalui WhatsApp"
  >
    <img src="/images/social%20media/wa.png" alt="" aria-hidden="true" />
  </a>
</template>

<style scoped>
.whatsapp-float {
  position: fixed;
  z-index: 20;
  right: 24px;
  bottom: 24px;
  display: grid;
  width: 60px;
  height: 60px;
  place-items: center;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #25d366;
  box-shadow: 0 4px 16px rgb(0 0 0 / 22%);
  color: #fff;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.whatsapp-float:hover,
.whatsapp-float:focus-visible {
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgb(0 0 0 / 28%);
}

.whatsapp-float:focus-visible {
  outline: 3px solid #06442f;
  outline-offset: 3px;
}

.whatsapp-float img {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.activities-section {
  padding: 100px 36px;
  background: #f5faf6;
  color: #292521;
}

.activities-inner {
  width: min(100%, 1280px);
  margin: 0 auto;
}

.activities-heading {
  max-width: 720px;
  margin: 0 auto 44px;
  text-align: center;
}

.activities-eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #07843b;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.activities-eyebrow::before,
.activities-eyebrow::after {
  width: 42px;
  height: 1px;
  background: #0ea34a;
  content: "";
}

.activities-heading h2 {
  margin-top: 12px;
  font-size: clamp(2.4rem, 4vw, 3.4rem);
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.activities-heading > p:last-child {
  margin-top: 16px;
  color: #5b5b5b;
  font-size: 1.05rem;
  line-height: 1.7;
}

.activities-programs-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 24px;
}

.activity-group {
  border: 1px solid #e3eee6;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 32px rgb(23 75 40 / 5%);
  padding: clamp(22px, 3vw, 32px);
}

.activity-group h3 {
  margin-bottom: 20px;
  font-size: 1.55rem;
  letter-spacing: -0.025em;
}

.activities-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin: 0;
  padding: 0;
  counter-reset: activity;
  list-style: none;
}

.activities-list li {
  display: grid;
  min-height: 64px;
  grid-template-columns: 38px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  border: 1px solid #e3eee6;
  border-radius: 12px;
  background: #fbfdfb;
  color: #454b46;
  line-height: 1.6;
  padding: 12px 14px;
}

.activities-list li::before {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 50%;
  background: #e9f6ed;
  color: #087c38;
  content: counter(activity, decimal-leading-zero);
  counter-increment: activity;
  font-size: 12px;
  font-weight: 700;
}

.site-header {
  position: relative;
  z-index: 10;
  background: #0ea34a;
  color: #fff;
  box-shadow: 0 3px 14px rgb(0 0 0 / 10%);
}

.home-hero {
  display: flex;
  min-height: max(580px, calc(100vh - 84px));
  min-height: max(580px, calc(100svh - 84px));
  align-items: center;
  background-image:
    linear-gradient(90deg, rgb(5 29 22 / 70%) 0%, rgb(5 29 22 / 43%) 58%, rgb(5 29 22 / 18%) 100%),
    linear-gradient(0deg, rgb(5 29 22 / 62%), transparent 58%), var(--hero-image);
  background-position:
    center,
    center,
    center 42%;
  background-size: cover;
  color: #fff;
}

.hero-content {
  width: min(100%, 1520px);
  margin: 0 auto;
  padding: 80px 44px;
}

.hero-content h1 {
  max-width: 17ch;
  font-size: clamp(2.8rem, 4.4vw, 4.4rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1.12;
}

.hero-content p {
  max-width: 920px;
  margin-top: 24px;
  font-size: clamp(1.05rem, 1.7vw, 1.3rem);
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 30px;
}

.hero-about,
.hero-donation {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 54px;
  border-radius: 999px;
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  padding: 14px 24px;
  text-decoration: none;
  transition:
    transform 160ms ease,
    background-color 160ms ease;
}

.hero-about {
  border: 1px solid rgb(255 255 255 / 90%);
  background: rgb(5 29 22 / 18%);
  color: #fff;
}

.hero-about:hover,
.hero-about:focus-visible {
  transform: translateY(-2px);
  background: rgb(255 255 255 / 12%);
}

.hero-donation {
  border: 1px solid #07843b;
  background: #07843b;
  box-shadow: 0 8px 20px rgb(0 0 0 / 16%);
  color: #fff;
  cursor: pointer;
}

.hero-donation:hover,
.hero-donation:focus-visible {
  transform: translateY(-2px);
  background: #07944d;
}

.hero-donation svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.hero-about svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.about-section {
  padding: 104px 36px;
  background: #fff;
  color: #292521;
}

.about-inner {
  display: grid;
  width: min(100%, 1280px);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(40px, 5vw, 72px);
  margin: 0 auto;
}

.about-image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  object-fit: cover;
}

.about-copy {
  max-width: 600px;
}

.about-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
  color: #07843b;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.about-eyebrow::before,
.about-eyebrow::after {
  width: 42px;
  height: 1px;
  background: #0ea34a;
  content: "";
}

.about-copy h2 {
  margin: 0 0 24px;
  font-size: clamp(2.4rem, 4vw, 3.4rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.about-description,
.about-support {
  color: #5b5b5b;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.8;
}

.about-support {
  margin-top: 16px;
}

.vision-section {
  padding: 100px 36px;
  background: #f5faf6;
  color: #292521;
}

.vision-inner {
  width: min(100%, 1280px);
  margin: 0 auto;
}

.vision-heading {
  margin: 0 auto 44px;
  text-align: center;
}

.vision-eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #07843b;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.vision-eyebrow::before,
.vision-eyebrow::after {
  width: 42px;
  height: 1px;
  background: #0ea34a;
  content: "";
}

.vision-heading h2 {
  margin-top: 12px;
  font-size: clamp(2.4rem, 4vw, 3.4rem);
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.vision-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: stretch;
  gap: 24px;
}

.vision-card {
  position: relative;
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: center;
  isolation: isolate;
  overflow: hidden;
  border-radius: 20px;
  background: linear-gradient(145deg, #0ea34a, #087c38);
  color: #fff;
  padding: clamp(32px, 5vw, 56px);
}

.vision-card::before,
.vision-card::after {
  position: absolute;
  z-index: 0;
  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: 50%;
  content: "";
  pointer-events: none;
}

.vision-card::before {
  top: -105px;
  right: -78px;
  width: 270px;
  height: 270px;
}

.vision-card::after {
  top: 58px;
  right: 56px;
  width: 86px;
  height: 86px;
}

.vision-card > * {
  position: relative;
  z-index: 1;
}

.vision-mark {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  margin-bottom: 24px;
  border: 1px solid rgb(255 255 255 / 45%);
  border-radius: 14px;
  background: rgb(255 255 255 / 12%);
}

.vision-mark svg {
  width: 25px;
  height: 25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.vision-card-label {
  color: rgb(255 255 255 / 84%);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.vision-statement {
  margin-top: 18px;
  font-size: clamp(1.2rem, 2vw, 1.55rem);
  font-weight: 600;
  line-height: 1.65;
}

.vision-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.vision-cta {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 12px;
  border: 1px solid transparent;
  border-radius: 999px;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  padding: 12px 18px;
  text-decoration: none;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.vision-cta-about {
  border-color: rgb(255 255 255 / 55%);
  background: transparent;
  color: #fff;
}

.vision-cta-about:hover,
.vision-cta-about:focus-visible {
  transform: translateY(-2px);
  background: rgb(255 255 255 / 12%);
}

.vision-cta svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.mission-card {
  border: 1px solid #e3eee6;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 12px 32px rgb(23 75 40 / 5%);
  padding: clamp(24px, 4vw, 40px);
}

.mission-card h3 {
  font-size: 1.65rem;
  letter-spacing: -0.025em;
}

.mission-list {
  margin: 18px 0 0;
  padding: 0;
  counter-reset: mission;
  list-style: none;
}

.mission-list li {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  align-items: start;
  gap: 14px;
  border-bottom: 1px solid #edf1ed;
  padding: 15px 0;
  color: #555b56;
  font-size: 0.97rem;
  line-height: 1.65;
}

.mission-list li:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.mission-list li::before {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 50%;
  background: #e9f6ed;
  color: #087c38;
  content: counter(mission, decimal-leading-zero);
  counter-increment: mission;
  font-size: 12px;
  font-weight: 600;
}

.header-inner {
  display: flex;
  min-height: 84px;
  max-width: 1380px;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  margin: 0 auto;
  padding: 0 36px;
}

.brand {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 11px;
  color: inherit;
  text-decoration: none;
}

.brand-logo {
  display: block;
  width: 150px;
  height: 56px;
  border-radius: 6px;
  object-fit: cover;
  object-position: center;
}

.main-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 2.4vw, 38px);
  margin-left: auto;
}

.main-nav a {
  color: inherit;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
  transition: opacity 160ms ease;
}

.main-nav a:hover,
.main-nav a:focus-visible {
  opacity: 0.75;
}

.language-picker {
  position: relative;
  flex: 0 0 auto;
}

.language-trigger {
  display: flex;
  min-width: 82px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border: 2px solid rgb(255 255 255 / 92%);
  border-radius: 13px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  padding: 9px 11px;
}

.chevron {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
  transition: transform 160ms ease;
}

.language-trigger[aria-expanded="true"] .chevron {
  transform: rotate(180deg);
}

.language-menu {
  position: absolute;
  top: calc(100% + 9px);
  right: 0;
  min-width: 180px;
  margin: 0;
  padding: 6px;
  border: 1px solid #e6eee8;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 28px rgb(0 0 0 / 16%);
  color: #203328;
  list-style: none;
}

.language-option {
  display: grid;
  width: 100%;
  grid-template-columns: 25px 28px 1fr;
  align-items: center;
  gap: 9px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 9px 10px;
  text-align: left;
}

.language-option:hover,
.language-option-selected {
  background: #eaf7ef;
  color: #087c38;
}

.flag-icon {
  display: block;
  width: 20px;
  height: 14px;
  border-radius: 2px;
  box-shadow: 0 0 1px rgb(0 0 0 / 35%);
  object-fit: cover;
}

.language-code {
  font-size: 13px;
  font-weight: 600;
}

.language-name {
  font-size: 13px;
}

.mobile-menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 8px;
}

.mobile-menu-toggle svg {
  display: block;
  width: 25px;
  height: 25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 2;
}

@media (max-width: 600px) {
  .whatsapp-float {
    right: 18px;
    bottom: 18px;
    width: 54px;
    height: 54px;
  }
}

@media (max-width: 980px) {
  .header-inner {
    gap: 20px;
    padding: 0 24px;
  }

  .main-nav {
    gap: 18px;
  }

  .main-nav a {
    font-size: 13px;
  }
}

@media (max-width: 760px) {
  .home-hero {
    min-height: max(500px, calc(100vh - 72px));
    min-height: max(500px, calc(100svh - 72px));
    background-image:
      linear-gradient(90deg, rgb(5 29 22 / 68%), rgb(5 29 22 / 36%)),
      linear-gradient(0deg, rgb(5 29 22 / 58%), transparent 65%), var(--hero-image);
    background-position:
      center,
      center,
      57% center;
  }

  .hero-content {
    padding: 64px 24px;
  }

  .hero-content h1 {
    max-width: 15ch;
    font-size: clamp(2.5rem, 9vw, 3.8rem);
    line-height: 1.1;
  }

  .hero-content p {
    margin-top: 18px;
  }

  .hero-actions {
    gap: 10px;
    margin-top: 22px;
  }

  .hero-about,
  .hero-donation {
    min-height: 50px;
    padding: 12px 18px;
    font-size: 15px;
  }

  .about-section {
    padding: 72px 22px;
  }

  .about-inner {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .about-copy h2 {
    margin-bottom: 18px;
  }

  .about-description,
  .about-support {
    font-size: 1rem;
  }

  .vision-section {
    padding: 72px 22px;
  }

  .activities-section {
    padding: 72px 22px;
  }

  .activities-heading {
    margin-bottom: 32px;
  }

  .activities-heading > p:last-child {
    font-size: 1rem;
  }

  .activities-programs-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .activities-list li {
    padding: 12px;
  }

  .vision-heading {
    margin-bottom: 32px;
  }

  .vision-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .mission-list li {
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 10px;
  }

  .header-inner {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 72px auto;
    min-height: 72px;
    padding: 0 16px;
  }

  .brand {
    position: absolute;
    top: 13px;
    left: 44%;
    transform: translateX(-50%);
    gap: 8px;
  }

  .brand-logo {
    width: 124px;
    height: 46px;
  }

  .mobile-menu-toggle {
    position: absolute;
    top: 14px;
    left: 16px;
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    padding: 0;
  }

  .language-picker {
    position: absolute;
    top: 15px;
    right: 16px;
  }

  .language-trigger {
    min-width: 75px;
    min-height: 42px;
    padding: 8px;
  }

  .main-nav {
    display: none;
    grid-column: 1;
    grid-row: 2;
    width: calc(100% + 32px);
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin: 0 -16px;
    padding: 8px 16px 14px;
    background: #0ea34a;
  }

  .main-nav-open {
    display: flex;
  }

  .main-nav a {
    border-top: 1px solid rgb(255 255 255 / 18%);
    font-size: 14px;
    padding: 13px 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 360px) {
  .brand {
    top: 15px;
    gap: 6px;
  }

  .brand-logo {
    width: 112px;
    height: 42px;
  }

  .language-trigger {
    gap: 6px;
    min-width: 0;
    padding: 7px;
  }
}
</style>
