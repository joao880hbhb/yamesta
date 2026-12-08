<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { vScrollReveal } from '../directives/scrollReveal'

const { t } = useI18n()

const headOffice = {
  name: 'Pusat',
  address:
    'Komplek Raflesia Jln. Kelud No D1A RT 01 RW 014 Kel. Jatimakmur Kec. Pondok Gede Kota Bekasi Jawa Barat',
  isHeadOffice: true,
}

const locations = [
  headOffice,
  {
    name: 'Cab. Cimahi',
    address:
      'Jl. Daeng Moh. Ardiwinata/Cihanjuang No.55, RT.02/RW.02, Cibabat, Kec. Cimahi Utara, Kota Cimahi, Jawa Barat',
    isHeadOffice: false,
  },
  {
    name: 'Cab. Bogor',
    address: 'Kampung Gede Rt 03/01 Desa Gunung Bunder 2 Pamijahan Bogor',
    isHeadOffice: false,
  },
  {
    name: 'Cab. Cikarang',
    address:
      'Perum Villa Kencana Cikarang Jl. Salakanagara VIII Blok P11/ 12-13 Kel. karang Sentosa, Kec. Karang Bahagia, Kabupaten Bekasi, Jawa Barat 17630',
    isHeadOffice: false,
  },
  {
    name: 'Cab. Jonggol',
    address:
      'Jalan Sasak Serong, RT.03/RW.01, Balekambang, Kecamatan Jonggol, Kabupaten Bogor Timur, Tegal Panjang, 16830',
    isHeadOffice: false,
  },
]

function mapEmbedUrl(address: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
}

function mapLinkUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}
</script>

<template>
  <section id="lokasi" class="locations-section" aria-labelledby="locations-title">
    <div class="locations-shell">
      <aside class="locations-intro" v-scroll-reveal>
        <div class="location-illustration" aria-hidden="true" />
        <div class="locations-intro-copy">
          <p class="locations-intro-eyebrow">{{ t('locations.reachEyebrow') }}</p>
          <h3>{{ t('locations.reachTitle') }}</h3>
          <p class="locations-intro-description">{{ t('locations.reachDescription') }}</p>

          <ul class="location-benefits">
            <li>
              <span class="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m12 3 7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span>{{ t('locations.benefitProfessional') }}</span>
            </li>
            <li>
              <span class="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
                  <circle cx="12" cy="9" r="2.2" />
                </svg>
              </span>
              <span>{{ t('locations.benefitClose') }}</span>
            </li>
            <li>
              <span class="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span>{{ t('locations.benefitAccessible') }}</span>
            </li>
          </ul>

          <a
            class="locations-primary-link"
            :href="mapLinkUrl(headOffice.address)"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m2 9 16-7-7 16-2.5-6.5L2 9Z" />
              <path d="m8.5 11.5 4-4" />
            </svg>
            <span>{{ t('locations.viewMap') }}</span>
            <svg class="primary-link-external" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M11 3h6v6m0-6-8 8" />
              <path d="M15 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
            </svg>
          </a>
        </div>
      </aside>

      <div class="locations-main">
        <header class="locations-heading" v-scroll-reveal>
          <p class="locations-eyebrow">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16 8.3c0 4.1-6 9.2-6 9.2S4 12.4 4 8.3a6 6 0 1 1 12 0Z" />
              <circle cx="10" cy="8" r="1.8" />
            </svg>
            <span>YAMESTA INDONESIA PEDULI</span>
          </p>
          <h2 id="locations-title">{{ t('locations.title') }}</h2>
          <p class="locations-description">{{ t('locations.description') }}</p>
        </header>

        <ul class="locations-grid">
          <li
            v-for="location in locations"
            :key="location.name"
            class="location-card"
            v-scroll-reveal
          >
            <div class="location-map">
              <iframe
                :src="mapEmbedUrl(location.address)"
                :title="t('locations.mapTitle', { location: location.name })"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              />
              <a
                class="location-map-open"
                :href="mapLinkUrl(location.address)"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t('locations.openMaps') }}
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 15 15 5M6 5h9v9" />
                </svg>
              </a>
              <a
                class="location-map-route"
                :href="mapLinkUrl(location.address)"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${t('locations.viewMap')}: ${location.name}`"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 13.5 20 4l-6.5 16-2.2-6.3L4 13.5Z" />
                  <path d="m11.3 13.7 4.2-4.2" />
                </svg>
              </a>
            </div>
            <div class="location-content">
              <p class="location-type">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M16 8.3c0 4.1-6 9.2-6 9.2S4 12.4 4 8.3a6 6 0 1 1 12 0Z" />
                  <circle cx="10" cy="8" r="1.8" />
                </svg>
                <span>{{
                  location.isHeadOffice ? t('locations.headOffice') : t('locations.branchOffice')
                }}</span>
              </p>
              <h3>{{ location.name }}</h3>
              <p class="location-address">{{ location.address }}</p>
              <a
                class="location-link"
                :href="mapLinkUrl(location.address)"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M16 8.3c0 4.1-6 9.2-6 9.2S4 12.4 4 8.3a6 6 0 1 1 12 0Z" />
                  <circle cx="10" cy="8" r="1.8" />
                </svg>
                <span>{{ t('locations.viewMap') }}</span>
                <svg class="location-link-external" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M11 3h6v6m0-6-8 8" />
                  <path d="M15 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
                </svg>
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.locations-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(56px, 5vw, 78px) clamp(22px, 4vw, 56px);
  background:
    radial-gradient(ellipse at 4% 12%, rgb(204 243 223 / 55%), transparent 25%),
    linear-gradient(115deg, #f8fcf9 0%, #fff 48%, #f7fbff 100%);
  color: #24354e;
}

.locations-section::after {
  position: absolute;
  z-index: -1;
  right: 0;
  bottom: -6px;
  width: min(35vw, 470px);
  height: 255px;
  background-image: url("/images/asset%20alamat/Yamesta%20Indonesia%20Icon%20Collection.png");
  background-repeat: no-repeat;
  background-position: right bottom;
  background-size: 220% auto;
  content: "";
  opacity: 0.18;
  pointer-events: none;
}

.locations-shell {
  position: relative;
  z-index: 1;
  display: grid;
  width: min(100%, 1420px);
  grid-template-columns: minmax(250px, 0.78fr) minmax(0, 2.55fr);
  align-items: start;
  gap: clamp(28px, 3.5vw, 52px);
  margin: 0 auto;
}

.locations-intro {
  min-width: 0;
}

.location-illustration {
  height: 265px;
  margin: -4px -12px 0;
  background-image: url("/images/asset%20alamat/Yamesta%20Indonesia%20Icon%20Collection.png");
  background-repeat: no-repeat;
  background-position: left top;
  background-size: 310% auto;
}

.locations-intro-copy {
  padding: 0 4px;
}

.locations-intro-eyebrow {
  color: #07843b;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.locations-intro-copy h3 {
  max-width: 12ch;
  margin-top: 10px;
  color: #203653;
  font-size: clamp(1.8rem, 2.5vw, 2.3rem);
  letter-spacing: -0.045em;
  line-height: 1.13;
}

.locations-intro-copy h3::first-line {
  color: #203653;
}

.locations-intro-description {
  margin-top: 14px;
  color: #59677a;
  font-size: 0.94rem;
  line-height: 1.65;
}

.location-benefits {
  display: grid;
  gap: 7px;
  margin: 18px 0 20px;
  padding: 0;
  list-style: none;
}

.location-benefits li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #506078;
  font-size: 0.88rem;
  line-height: 1.4;
}

.benefit-icon {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  place-items: center;
  border-radius: 50%;
  background: #e3f7ed;
  color: #0a9b5b;
}

.benefit-icon svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.locations-primary-link {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  gap: 9px;
  border: 1px solid #0ca466;
  border-radius: 999px;
  background: #fff;
  color: #087c50;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0 15px;
  text-decoration: none;
  transition:
    transform 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease;
}

.locations-primary-link:hover,
.locations-primary-link:focus-visible {
  transform: translateY(-2px);
  background: #f0fbf5;
  box-shadow: 0 7px 18px rgb(23 75 40 / 10%);
}

.locations-primary-link:focus-visible,
.location-map-open:focus-visible,
.location-map-route:focus-visible,
.location-link:focus-visible {
  outline: 3px solid #8ad1aa;
  outline-offset: 3px;
}

.locations-primary-link > svg:first-child {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.primary-link-external,
.location-link-external {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.locations-main {
  min-width: 0;
}

.locations-heading {
  margin: 0 auto 22px;
  text-align: center;
}

.locations-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 1px solid #e3efea;
  border-radius: 999px;
  background: rgb(255 255 255 / 84%);
  color: #087c50;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.055em;
  padding: 5px 11px;
}

.locations-eyebrow svg {
  width: 15px;
  height: 15px;
  fill: #078f58;
  stroke: #078f58;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.4;
}

.locations-eyebrow svg circle {
  fill: #fff;
}

.locations-heading h2 {
  margin-top: 6px;
  color: #263852;
  font-size: clamp(2.25rem, 3.5vw, 3.2rem);
  letter-spacing: -0.055em;
  line-height: 1.05;
}

.locations-description {
  margin-top: 8px;
  color: #59677a;
  font-size: 0.91rem;
  line-height: 1.5;
}

.locations-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.location-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e4ebef;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 8px 20px rgb(36 57 77 / 7%);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.location-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 28px rgb(36 57 77 / 12%);
}

.location-map {
  position: relative;
  height: 122px;
  flex: 0 0 122px;
  overflow: hidden;
  margin: 6px 6px 0;
  border-radius: 10px;
  background: #eaf2ef;
}

.location-map iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.location-map-open {
  position: absolute;
  top: 8px;
  left: 8px;
  display: inline-flex;
  min-height: 26px;
  align-items: center;
  gap: 4px;
  border: 1px solid rgb(226 244 234 / 85%);
  border-radius: 999px;
  background: rgb(255 255 255 / 94%);
  box-shadow: 0 2px 8px rgb(23 75 40 / 9%);
  color: #07843b;
  font-size: 0.66rem;
  font-weight: 700;
  padding: 0 9px;
  text-decoration: none;
}

.location-map-open svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.location-map-route {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border: 1px solid #d5f2e0;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgb(23 75 40 / 12%);
  color: #079653;
  transition:
    transform 150ms ease,
    background-color 150ms ease;
}

.location-map-route:hover {
  transform: scale(1.08);
  background: #e9f8ef;
}

.location-map-route svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.location-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 10px 13px 12px;
}

.location-type {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #087c50;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  text-transform: uppercase;
}

.location-type svg {
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  fill: #0aa765;
  stroke: #0aa765;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.4;
}

.location-type svg circle {
  fill: #fff;
}

.location-content h3 {
  margin-top: 3px;
  color: #1d2736;
  font-size: 0.98rem;
  letter-spacing: -0.025em;
}

.location-address {
  flex: 1;
  margin-top: 6px;
  color: #536073;
  font-size: 0.7rem;
  line-height: 1.42;
}

.location-link {
  display: inline-flex;
  min-height: 31px;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  border-top: 1px solid #edf1f3;
  color: #078448;
  font-size: 0.69rem;
  font-weight: 700;
  text-decoration: none;
  padding-top: 7px;
}

.location-link:hover {
  color: #045f36;
}

.location-link svg {
  width: 15px;
  height: 15px;
  flex: 0 0 15px;
  fill: #0caa61;
  stroke: #0caa61;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.4;
}

.location-link svg circle {
  fill: #fff;
}

.location-link .location-link-external {
  width: 12px;
  height: 12px;
  margin-left: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

@media (max-width: 1100px) {
  .locations-shell {
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .locations-intro {
    display: grid;
    grid-template-columns: minmax(220px, 0.8fr) minmax(0, 1.2fr);
    align-items: center;
    gap: 24px;
  }

  .location-illustration {
    height: 230px;
    margin: 0;
    background-size: 300% auto;
  }

  .locations-intro-copy h3 {
    max-width: 18ch;
  }
}

@media (max-width: 900px) {
  .locations-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .location-map {
    height: 150px;
    flex-basis: 150px;
  }

  .location-content {
    padding: 12px 15px 14px;
  }

  .location-type {
    font-size: 0.68rem;
  }

  .location-content h3 {
    font-size: 1.08rem;
  }

  .location-address {
    font-size: 0.78rem;
  }

  .location-link {
    font-size: 0.76rem;
  }
}

@media (max-width: 600px) {
  .locations-section {
    padding: 56px 18px;
  }

  .locations-section::after {
    width: 78vw;
    height: 190px;
    opacity: 0.1;
  }

  .locations-shell {
    gap: 24px;
  }

  .locations-intro {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .location-illustration {
    width: min(100%, 360px);
    height: 230px;
    justify-self: center;
    background-size: 300% auto;
  }

  .locations-intro-copy {
    padding: 0 2px;
  }

  .locations-intro-copy h3 {
    max-width: 16ch;
    font-size: 2rem;
  }

  .location-benefits {
    margin: 15px 0 17px;
  }

  .locations-heading {
    margin-bottom: 18px;
  }

  .locations-heading h2 {
    font-size: 2.55rem;
  }

  .locations-description {
    max-width: 35ch;
    margin-right: auto;
    margin-left: auto;
    font-size: 0.84rem;
  }

  .locations-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .location-map {
    height: 175px;
    flex-basis: 175px;
  }

  .location-content {
    padding: 12px 14px 14px;
  }

  .location-type {
    font-size: 0.7rem;
  }

  .location-content h3 {
    font-size: 1.12rem;
  }

  .location-address {
    font-size: 0.82rem;
  }

  .location-link {
    font-size: 0.78rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .location-card,
  .location-map-route,
  .locations-primary-link {
    transition-duration: 0.01ms;
  }
}
</style>
