<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { featuredActivities } from '../data/activities'
import { vScrollReveal } from '../directives/scrollReveal'

const { t } = useI18n()
const currentYear = new Date().getFullYear()
const programNumbers = [1, 2, 3, 4, 5, 6, 7, 8]

function homeSectionTarget(id: string) {
  return { name: 'home', hash: `#${id}` }
}
</script>

<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-columns" v-scroll-reveal>
        <div class="footer-about">
          <RouterLink class="footer-brand" :to="homeSectionTarget('beranda')" :aria-label="t('nav.home')">
            <img class="footer-brand-logo" src="/logo.jpg" alt="" />
          </RouterLink>
          <p class="footer-org-name">YAMESTA INDONESIA PEDULI</p>
          <p class="footer-description">{{ t('about.description') }}</p>
        </div>

        <nav class="footer-column" :aria-label="t('footer.navigation')">
          <h2>{{ t('footer.navigation') }}</h2>
          <ul>
            <li>
              <RouterLink :to="homeSectionTarget('tentang-kami')">{{ t('nav.about') }}</RouterLink>
            </li>
            <li>
              <RouterLink :to="homeSectionTarget('visi-misi')">{{ t('nav.vision') }}</RouterLink>
            </li>
            <li>
              <RouterLink :to="homeSectionTarget('program')">{{ t('footer.programs') }}</RouterLink>
            </li>
            <li>
              <RouterLink :to="homeSectionTarget('rekening-donasi')">{{ t('donationAccounts.title') }}</RouterLink>
            </li>
            <li>
              <RouterLink :to="homeSectionTarget('lokasi')">{{ t('locations.title') }}</RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="footer-column" :aria-label="t('footer.activities')">
          <h2>{{ t('footer.activities') }}</h2>
          <ul>
            <li v-for="activity in featuredActivities" :key="activity.slug">
              <RouterLink :to="{ name: 'activity-detail', params: { slug: activity.slug } }">
                {{ activity.title }}
              </RouterLink>
            </li>
            <li>
              <RouterLink class="footer-all-link" :to="{ name: 'activity-list' }">
                {{ t('activityPages.allActivities') }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="footer-column" :aria-label="t('footer.programs')">
          <h2>{{ t('footer.programs') }}</h2>
          <ul>
            <li v-for="number in programNumbers" :key="number">
              <RouterLink :to="homeSectionTarget(`program-${number}`)">
                {{ t(`programs.item${number}`) }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="footer-column footer-contact" aria-label="Kontak">
          <h2>Kontak</h2>
          <ul>
            <li>
              <a class="contact-link" href="mailto:yamestaindonesiaa9@gmail.com">
                <img
                  class="contact-icon"
                  src="/images/social%20media/gmail.png"
                  alt=""
                  aria-hidden="true"
                />
                <span>yamestaindonesiaa9@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                class="contact-link"
                href="https://wa.me/6285780956636"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  class="contact-icon"
                  src="/images/social%20media/wa.png"
                  alt=""
                  aria-hidden="true"
                />
                <span>085780956636</span>
              </a>
            </li>
            <li>
              <a
                class="contact-link"
                href="https://www.instagram.com/yamestaindonesia/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  class="contact-icon"
                  src="/images/social%20media/ig.png"
                  alt=""
                  aria-hidden="true"
                />
                <span>Instagram: @yamestaindonesia</span>
              </a>
            </li>
            <li>
              <a
                class="contact-link"
                href="https://www.youtube.com/@yamestaindonesiaofficial978"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  class="contact-icon"
                  src="/images/social%20media/youtube.png"
                  alt=""
                  aria-hidden="true"
                />
                <span>YouTube: Yamesta Indonesia Official</span>
              </a>
            </li>
            <li>
              <a
                class="contact-link"
                href="https://www.facebook.com/yamesta.peduli/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  class="contact-icon"
                  src="/images/social%20media/facebook.png"
                  alt=""
                  aria-hidden="true"
                />
                <span>Facebook: yamesta peduli</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="footer-cta" v-scroll-reveal>
        <div class="footer-cta-copy">
          <h2>{{ t('footer.ctaTitle') }}</h2>
          <p>{{ t('footer.ctaDescription') }}</p>
        </div>
        <RouterLink class="footer-cta-link" :to="{ name: 'activity-list' }">
          {{ t('activityPages.allActivities') }}
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.5 10h12m-5-5 5 5-5 5" />
          </svg>
        </RouterLink>
      </div>

      <div class="footer-bottom" v-scroll-reveal>
        <p>© {{ currentYear }} YAMESTA INDONESIA PEDULI. {{ t('footer.rights') }}</p>
        <RouterLink :to="homeSectionTarget('beranda')">{{ t('nav.home') }}</RouterLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #06442f;
  color: #eef7f1;
}

.site-footer::before,
.site-footer::after {
  position: absolute;
  z-index: -1;
  border: 34px solid rgb(139 199 160 / 7%);
  border-radius: 50%;
  content: '';
  pointer-events: none;
}

.site-footer::before {
  top: -350px;
  right: -120px;
  width: 580px;
  height: 760px;
  transform: rotate(28deg);
}

.site-footer::after {
  right: 12%;
  bottom: -450px;
  width: 460px;
  height: 590px;
  transform: rotate(-24deg);
}

.footer-inner {
  position: relative;
  width: min(100%, 1440px);
  margin: 0 auto;
  padding: 66px 36px 0;
}

.footer-columns {
  display: grid;
  grid-template-columns: minmax(240px, 1.65fr) repeat(4, minmax(0, 1fr));
  gap: clamp(28px, 4vw, 62px);
  padding-bottom: 56px;
}

.footer-contact a {
  overflow-wrap: anywhere;
}

.footer-contact .contact-link {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  gap: 9px;
}

.contact-icon {
  width: 21px;
  height: 21px;
  flex: 0 0 21px;
  object-fit: contain;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}

.footer-brand-logo {
  display: block;
  width: 150px;
  height: 58px;
  border-radius: 6px;
  object-fit: cover;
  object-position: center;
}

.footer-org-name {
  margin-top: 20px;
  color: #b7d6c3;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.footer-description {
  max-width: 390px;
  margin-top: 12px;
  color: #d3e6da;
  font-size: 0.92rem;
  line-height: 1.75;
}

.footer-column h2 {
  margin: 9px 0 18px;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
}

.footer-column ul {
  display: grid;
  gap: 11px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-column a,
.footer-bottom a {
  color: #d3e6da;
  font-size: 0.9rem;
  line-height: 1.55;
  text-decoration: none;
  transition: color 160ms ease;
}

.footer-column a:hover,
.footer-column a:focus-visible,
.footer-bottom a:hover,
.footer-bottom a:focus-visible {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-column .footer-all-link {
  color: #a9e3bc;
  font-weight: 700;
}

.footer-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  border-top: 1px solid rgb(255 255 255 / 15%);
  border-bottom: 1px solid rgb(255 255 255 / 15%);
  padding: 26px 0;
}

.footer-cta-copy h2 {
  color: #fff;
  font-size: 1.08rem;
}

.footer-cta-copy p {
  margin-top: 6px;
  color: #c5dfcf;
  font-size: 0.92rem;
  line-height: 1.6;
}

.footer-cta-link {
  display: inline-flex;
  flex: 0 0 auto;
  min-height: 48px;
  align-items: center;
  gap: 10px;
  border: 1px solid #07944d;
  border-radius: 10px;
  background: #07843b;
  color: #fff;
  font-weight: 700;
  padding: 0 18px;
  text-decoration: none;
  transition:
    transform 160ms ease,
    background-color 160ms ease;
}

.footer-cta-link:hover,
.footer-cta-link:focus-visible {
  transform: translateY(-2px);
  background: #07944d;
}

.footer-cta-link svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.footer-bottom {
  display: flex;
  min-height: 64px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: #b7d6c3;
  font-size: 0.82rem;
}

@media (max-width: 1000px) {
  .footer-columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 38px 28px;
  }

  .footer-about {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .footer-inner {
    padding: 52px 22px 0;
  }

  .footer-columns {
    grid-template-columns: 1fr;
    gap: 30px;
    padding-bottom: 40px;
  }

  .footer-about {
    grid-column: auto;
  }

  .footer-column h2 {
    margin-bottom: 13px;
  }

  .footer-cta {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    gap: 7px;
    padding: 18px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-column a,
  .footer-bottom a,
  .footer-cta-link {
    transition-duration: 0.01ms;
  }
}
</style>
