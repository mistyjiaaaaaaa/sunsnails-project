<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-container">

        <!-- Left -->
        <div class="hero-content">

          <p class="hero-eyebrow">
            SUN'S NAILS STUDIO — EST. 2026
          </p>

          <h1 class="hero-en-title">
            Redefine<br />
            Elegance
          </h1>

          <p class="hero-cn-title">
            指尖之间 · 遇见极致的美
          </p>

          <p class="hero-subtitle">
            Japanese-inspired nail artistry, crafted for the modern woman.
          </p>

          <!-- Brand Stats -->
          <div class="hero-stats">
            <div class="stat-item">
              <h3>350+</h3>
              <span>Happy Clients</span>
            </div>

            <div class="stat-item">
              <h3>1200+</h3>
              <span>Designs Created</span>
            </div>

            <div class="stat-item">
              <h3>100%</h3>
              <span>Handcrafted</span>
            </div>
          </div>

          <!-- Buttons -->
          <div class="hero-actions">
            <el-button
              class="hero-btn"
              @click="goBooking"
            >
              RESERVE NOW
            </el-button>

            <el-button
              class="hero-btn hero-btn-outline"
            >
              VIEW COLLECTION
            </el-button>
          </div>

        </div>

        <!-- Right -->
        <div class="hero-image">

          <div class="image-panel"></div>

          <img
            class="image-main"
            :src="featuredWorks[0]?.image"
            alt="Sun's Nails"
          />

          
          <p class="image-caption">
            SUN'S NAILS · EST. 2026
          </p>

        </div>

      </div>
    </section>

    <!-- Works -->
    <section class="services">

      <p class="section-eyebrow">
        SIGNATURE COLLECTION
      </p>

      <h2>
        精选作品
      </h2>

      <p class="section-slogan">
        Minimal. Elegant. Timeless.
      </p>

      <p class="section-desc">
        Every design is handcrafted to balance elegance,
        personality and everyday beauty.
      </p>

      <!-- Category -->
      <div class="category-nav">
        <span class="active">All</span>
        <span>Minimal</span>
        <span>French</span>
        <span>Wedding</span>
        <span>Seasonal</span>
      </div>

      <div class="service-list">
        <WorkCard
          v-for="item in featuredWorks"
          :key="item.id"
          :work="item"
        />
      </div>

      <p class="section-note">
        {{ featuredWorks.length }} Signature Designs · Updated Regularly
      </p>

    </section>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import WorkCard from "@/components/public/WorkCard.vue";
import worksData from "@/api/mock/worksData";

const router = useRouter();

const featuredWorks = worksData;

function goBooking() {
  router.push("/booking");
}
</script>

<style scoped>
.home {
  background: var(--color-bg);
}

/* =========================
            HERO
========================= */

.hero {
  position: relative;
  overflow: hidden;
  height: calc(100vh - 76px);
  min-height: 640px;
  display: flex;
  align-items: center;
  padding: 0 60px;
  background: linear-gradient(
    120deg,
    #faf6f1 0%,
    #f3e8dd 45%,
    #e9d9c8 75%,
    #ddc4a8 100%
  );
}

.hero-container {
  max-width: 1180px;
  width: 100%;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.hero-content {
  z-index: 2;
}

.hero-eyebrow {
  color: var(--color-primary-dark);
  font-size: 13px;
  letter-spacing: 0.42em;
  margin-bottom: 22px;
}

.hero-en-title {
  font-family: "Cormorant Garamond", serif;
  font-size: clamp(56px, 6vw, 86px);
  line-height: 1.02;
  font-weight: 500;
  letter-spacing: .02em;
  color: var(--color-text);
  margin-bottom: 18px;
}

.hero-cn-title {
  font-family: "Source Han Serif SC", "Songti SC", serif;
  font-size: 20px;
  letter-spacing: .32em;
  color: var(--color-primary-dark);
  margin-bottom: 20px;
}

.hero-subtitle {
  max-width: 420px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 21px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 18px;
}

.hero-description {
  max-width: 470px;
  font-size: 14px;
  line-height: 1.9;
  color: rgba(73, 61, 51, .78);
  margin-bottom: 42px;
}

/* ===== Stats ===== */

.hero-stats {
  display: flex;
  gap: 44px;
  margin-bottom: 42px;
}

.stat-item h3 {
  font-family: "Cormorant Garamond", serif;
  font-size: 34px;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: 8px;
}

.stat-item span {
  display: block;
  font-size: 11px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

/* ===== Buttons ===== */

.hero-actions {
  display: flex;
  gap: 18px;
  align-items: center;
}

.hero-btn {
  background: transparent !important;
  color: var(--color-text) !important;
  border: 1px solid var(--color-text) !important;
  border-radius: 999px !important;
  padding: 18px 38px !important;
  font-size: 12px !important;
  letter-spacing: .22em;
  transition: .35s;
}

.hero-btn:hover {
  background: var(--color-text) !important;
  color: #fff !important;
  transform: translateY(-3px);
}

.hero-btn-outline {
  background: rgba(255,255,255,.25) !important;
}

.hero-btn-outline:hover {
  background: rgba(255,255,255,.7) !important;
  color: var(--color-text) !important;
}

/* =========================
        Hero Image
========================= */

.hero-image {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 600px;
}

.image-panel {
  position: absolute;
  width: 80%;
  height: 78%;
  right: 3%;
  top: 7%;
  background: #ddc4a8;
  opacity: .92;
  border-radius: var(--radius-lg);
  z-index: 1;
}

.image-main {
  position: relative;
  z-index: 2;
  width: 75%;
  max-width: 390px;
  height: 76%;
  max-height: 460px;
  object-fit: cover;
  border-radius: var(--radius-lg);
  transform: translate(-18px,18px);
  box-shadow: 0 30px 60px rgba(60,45,30,.22);
}

.hero-image::before,
.hero-image::after {
  content: "";
  position: absolute;
  z-index: 4;
  width: 36px;
  height: 36px;
}

.hero-image::before {
  left: calc(12% - 18px);
  top: calc(8% - 18px);
  border-top: 1.5px solid var(--color-primary);
  border-left: 1.5px solid var(--color-primary);
}

.hero-image::after {
  right: calc(12% - 18px);
  bottom: calc(10% - 18px);
  border-bottom: 1.5px solid var(--color-primary);
  border-right: 1.5px solid var(--color-primary);
}


/* =========================
        Services
========================= */

.services {
  max-width: 1380px;
  margin: auto;
  padding: 110px 40px 120px;
  text-align: center;
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: 0.45em;
  color: var(--color-primary);
  margin-bottom: 18px;
}

.section-eyebrow::after {
  content: "";
  display: block;
  width: 60px;
  height: 1px;
  margin: 18px auto 0;
  background: var(--color-primary);
}

.services h2 {
  margin-bottom: 16px;
  font-family: "Cormorant Garamond", "Source Han Serif SC", serif;
  font-size: 50px;
  font-weight: 500;
  letter-spacing: .08em;
  color: var(--color-text);
}

.section-slogan {
  margin-bottom: 20px;
  font-family: "Cormorant Garamond", serif;
  font-size: 26px;
  font-style: italic;
  color: var(--color-primary-dark);
  letter-spacing: .08em;
}

.section-desc {
  max-width: 620px;
  margin: 0 auto 48px;
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 2;
}

/* =========================
      Category Nav
========================= */

.category-nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 58px;
}

.category-nav span {
  padding: 10px 22px;
  border: 1px solid rgba(170, 145, 115, .25);
  border-radius: 999px;
  background: rgba(255,255,255,.65);
  font-size: 12px;
  letter-spacing: .15em;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: .3s;
}

.category-nav span:hover {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.category-nav .active {
  background: var(--color-text);
  color: white;
  border-color: var(--color-text);
}

/* =========================
        Work List
========================= */

.service-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 34px;
  align-items: start;
}

.section-note {
  margin-top: 52px;
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

/* =========================
        Responsive
========================= */

@media (max-width: 1024px) {

  .hero {
    height: auto;
    padding: 90px 36px;
  }

  .hero-container {
    gap: 60px;
  }

  .hero-stats {
    gap: 30px;
  }

  .image-card {
    left: 2%;
    bottom: 10%;
    width: 170px;
    padding: 18px;
  }

}

@media (max-width: 900px) {

  .hero {
    min-height: auto;
    padding: 80px 24px;
  }

  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 60px;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero-description,
  .hero-subtitle {
    max-width: 520px;
  }

  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
  }

  .hero-stats {
    justify-content: center;
    flex-wrap: wrap;
  }

  .hero-image {
    order: -1;
    min-height: 420px;
  }

  .image-main {
    max-width: 320px;
    height: 380px;
  }

  .image-card {
    left: 10%;
    bottom: 6%;
  }

  .image-caption,
  .hero-image::before,
  .hero-image::after {
    display: none;
  }

}

@media (max-width: 640px) {

  .hero-en-title {
    font-size: 42px;
  }

  .hero-cn-title {
    font-size: 18px;
    letter-spacing: .22em;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-stats {
    gap: 20px;
  }

  .stat-item {
    min-width: 90px;
  }

  .stat-item h3 {
    font-size: 28px;
  }

  .hero-actions {
    width: 100%;
    flex-direction: column;
  }

  .hero-btn {
    width: 100%;
  }

  .services {
    padding: 90px 24px;
  }

  .services h2 {
    font-size: 38px;
  }

  .section-slogan {
    font-size: 22px;
  }

  .category-nav {
    gap: 10px;
    margin-bottom: 42px;
  }

  .category-nav span {
    padding: 8px 16px;
    font-size: 11px;
  }

  .service-list {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .section-note {
    margin-top: 40px;
    letter-spacing: .12em;
  }

}
</style>