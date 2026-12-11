<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { vScrollReveal } from "../directives/scrollReveal";

const { t } = useI18n();

const accounts = [
  { name: "BCA", number: "6871761695", logo: "/images/bank/logo-bcapng-32694.png" },
  { name: "Mandiri", number: "1670000623040", logo: "/images/bank/mandiri.png" },
  { name: "BRI", number: "092901014690538", logo: "/images/bank/BRI_2025.png" },
  { name: "BNI", number: "1222202000", logo: "/images/bank/logo-bnipng-32738.png" },
  { name: "BJB", number: "0111948895100", logo: "/images/bank/bjb.png" },
  { name: "BSI", number: "7097980556", logo: "/images/bank/bsi.png" },
  { name: "Bank Jateng", number: "70000000000", logo: "/images/bank/bank-jateng.png" },
];
</script>

<template>
  <section id="rekening-donasi" class="donation-accounts" aria-labelledby="donation-accounts-title">
    <div class="donation-inner">
      <header class="donation-heading" v-scroll-reveal>
        <p class="donation-eyebrow">YAMESTA INDONESIA PEDULI</p>
        <h2 id="donation-accounts-title">{{ t("donationAccounts.title") }}</h2>
        <p>{{ t("donationAccounts.description") }}</p>
      </header>

      <ul class="account-grid">
        <li v-for="account in accounts" :key="account.name" class="account-card" v-scroll-reveal>
          <div class="account-logo">
            <img
              :src="account.logo"
              :alt="t('donationAccounts.logoAlt', { bank: account.name })"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3>{{ account.name }}</h3>
          <p class="account-label">{{ t("donationAccounts.accountLabel") }}</p>
          <p class="account-number">{{ account.number }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.donation-accounts {
  padding: 96px 36px;
  background: #f5faf6;
  color: #292521;
}

.donation-inner {
  width: min(100%, 1280px);
  margin: 0 auto;
}

.donation-heading {
  max-width: 720px;
  margin: 0 auto 42px;
  text-align: center;
}

.donation-eyebrow {
  color: #07843b;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.donation-heading h2 {
  margin-top: 12px;
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.donation-heading > p:last-child {
  margin-top: 14px;
  color: #5b5b5b;
  font-size: 1.05rem;
  line-height: 1.7;
}

.account-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.account-card {
  min-width: 0;
  border: 1px solid #e3eee6;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 12px 32px rgb(23 75 40 / 5%);
  padding: 22px;
}

.account-logo {
  display: grid;
  height: 64px;
  place-items: center start;
  margin-bottom: 16px;
}

.account-logo img {
  display: block;
  width: min(100%, 170px);
  height: 56px;
  object-fit: contain;
  object-position: left center;
}

.account-card h3 {
  font-size: 1.2rem;
}

.account-label {
  margin-top: 14px;
  color: #626b64;
  font-size: 0.88rem;
}

.account-number {
  margin-top: 4px;
  color: #075b32;
  font-size: clamp(1.05rem, 2vw, 1.2rem);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  letter-spacing: 0.025em;
  overflow-wrap: anywhere;
}

@media (max-width: 900px) {
  .account-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .donation-accounts {
    padding: 72px 22px;
  }

  .account-grid {
    grid-template-columns: 1fr;
  }
}
</style>
