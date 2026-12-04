<template>
  <footer class="jays-footer mt-auto" role="contentinfo">
    <div class="jays-footer-inner mx-auto px-5 px-md-8 pt-10 pb-6" style="max-width: 1200px">
      <v-row class="pb-8" align="start">
        <!-- Brand Block -->
        <v-col cols="12" md="4" class="mb-6 mb-md-0 pr-md-6">
          <div class="mb-3">
            <router-link to="/" class="d-inline-flex align-center text-decoration-none footer-brand-link">
              <img
                :src="IMAGES.footerLogo"
                alt="JAYS Homestays"
                height="58"
                class="footer-logo-img"
              />
            </router-link>
          </div>
          <p class="footer-tagline mb-2">More Than a Stay. A Shared Life.</p>
          <p class="footer-desc mb-0">
            A curated network of Christian family homes across Kenya offering warm, dignified hospitality.
          </p>
        </v-col>

        <!-- 3 Columns matching reference layout: COMPANY | DISCOVER | CONNECT -->
        <v-col cols="12" md="8">
          <v-row>
            <v-col cols="6" sm="3" class="mb-5 mb-sm-0">
              <h3 class="footer-col-title mb-2">Company</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/" class="footer-link jays-underline-link">Home</router-link>
                </li>
                <li>
                  <router-link to="/our-story" class="footer-link jays-underline-link">Our story</router-link>
                </li>
                <li>
                  <router-link to="/#how-it-works" class="footer-link jays-underline-link">How it works</router-link>
                </li>
                <li>
                  <router-link to="/contact" class="footer-link jays-underline-link">Contact</router-link>
                </li>
              </ul>
            </v-col>

            <v-col cols="6" sm="3" class="mb-5 mb-sm-0">
              <h3 class="footer-col-title mb-2">Discover</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/request-access" class="footer-link jays-underline-link">Request access</router-link>
                </li>
                <li>
                  <router-link to="/login" class="footer-link jays-underline-link">Host sign in</router-link>
                </li>
                <li>
                  <router-link to="/join" class="footer-link jays-underline-link">Join with invite</router-link>
                </li>
                <li>
                  <router-link to="/privacy" class="footer-link jays-underline-link">Privacy policy</router-link>
                </li>
                <li>
                  <router-link to="/terms" class="footer-link jays-underline-link">Terms of use</router-link>
                </li>
              </ul>
            </v-col>

            <v-col cols="12" sm="6">
              <h3 class="footer-col-title mb-3">Connect</h3>
              <div class="d-flex flex-column ga-2">
                <div class="d-flex align-center ga-2 footer-connect-row">
                  <v-icon icon="mdi-map-marker" size="18" color="#f28c28" class="flex-shrink-0" />
                  <span>Nairobi, Kenya</span>
                </div>
                <div class="d-flex align-center ga-2 footer-connect-row">
                  <v-icon icon="mdi-phone" size="18" color="#f28c28" class="flex-shrink-0" />
                  <a href="tel:+254780671223" class="footer-connect-link jays-underline-link">
                    +254 780 671 223
                  </a>
                </div>
                <p class="footer-connect-note mb-0 mt-1">
                  For host &amp; partnership inquiries, please email us at<br />
                  <a href="mailto:info@jayshomely.com" class="footer-connect-email">
                    info@jayshomely.com
                  </a>
                </p>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>

      <!-- Bottom Bar -->
      <div class="footer-bottom pt-5 d-flex flex-wrap align-center justify-space-between ga-3">
        <div class="d-flex flex-wrap align-center ga-3">
          <span class="footer-copy">
            &copy; {{ currentYear }} JAYS Homestays. All rights reserved.
          </span>
          <span class="footer-legal-inline d-none d-sm-inline" aria-hidden="true">&middot;</span>
          <div class="d-inline-flex align-center ga-2 footer-brand-managers">
            <span class="footer-brand-managers-label">Brand managers</span>
            <span class="footer-partner-badge-sm d-inline-flex align-center">
              <img
                :src="IMAGES.brandingPartnerLogo"
                alt="BIG OUTSOURCING"
                height="16"
                style="object-fit: contain; display: block;"
              />
            </span>
          </div>
        </div>

        <div class="d-flex align-center ga-4 flex-wrap">
          <div class="d-flex align-center ga-2 footer-legal-inline">
            <router-link to="/privacy" class="footer-bottom-link">Privacy</router-link>
            <span aria-hidden="true">&middot;</span>
            <router-link to="/terms" class="footer-bottom-link">Terms</router-link>
          </div>

          <button
            type="button"
            class="back-to-top-btn d-inline-flex align-center justify-center"
            aria-label="Back to top"
            title="Back to top"
            @click="scrollToTop"
          >
            <v-icon icon="mdi-chevron-up" size="22" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { IMAGES } from '../config/images'

const currentYear = new Date().getFullYear()

function scrollToTop() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
}
</script>

<style scoped>
.jays-footer {
  background-color: #294c40;
  color: #f7f1e7;
  width: 100%;
  border-top: 3px solid rgba(242, 140, 40, 0.45);
}

.footer-tagline {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: #f7c948;
  letter-spacing: -0.01em;
}

.footer-logo-img {
  object-fit: contain;
  display: block;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

@media (hover: hover) {
  .footer-brand-link:hover .footer-logo-img {
    transform: translateY(-1px);
    opacity: 0.94;
  }
}

.footer-logo-divider {
  width: 1px;
  height: 30px;
  background-color: rgba(247, 241, 231, 0.25);
}

.footer-partner-badge {
  background-color: rgba(247, 241, 231, 0.94);
  padding: 5px 10px;
  border-radius: 8px;
}

.footer-desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(247, 241, 231, 0.84);
  max-width: 320px;
}

.footer-col-title {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #a8b6a0;
}

.footer-links li {
  margin-bottom: 0;
}

.footer-link {
  color: rgba(247, 241, 231, 0.92);
  font-size: 14px;
  font-weight: 500;
  min-height: 44px;
  padding: 6px 0;
  transition: color 0.2s ease;
}

.footer-link:hover,
.footer-link:focus-visible {
  color: #ffffff;
}

.footer-bottom {
  border-top: 1px solid rgba(247, 241, 231, 0.16);
}

.footer-copy {
  font-size: 13px;
  color: rgba(247, 241, 231, 0.78);
}

.footer-legal-inline {
  font-size: 13px;
  color: rgba(247, 241, 231, 0.78);
}

.footer-bottom-link {
  color: rgba(247, 241, 231, 0.88);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  transition: color 0.2s ease;
}

.footer-bottom-link:hover,
.footer-bottom-link:focus-visible {
  color: #f7c948;
  text-decoration: underline;
}

.footer-connect-row {
  color: rgba(247, 241, 231, 0.92);
  font-size: 14px;
  font-weight: 500;
  min-height: 28px;
}

.footer-connect-link {
  color: rgba(247, 241, 231, 0.92);
  text-decoration: none;
}

.footer-connect-note {
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(247, 241, 231, 0.86);
}

.footer-connect-email {
  color: #f7c948;
  text-decoration: underline;
  font-weight: 600;
}

.footer-connect-email:hover {
  color: #ffffff;
}

.footer-brand-managers-label {
  font-size: 12px;
  color: rgba(247, 241, 231, 0.78);
  font-weight: 500;
}

.footer-partner-badge-sm {
  background-color: rgba(247, 241, 231, 0.94);
  padding: 3px 7px;
  border-radius: 6px;
}

.back-to-top-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: #f28c28;
  color: #ffffff;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(242, 140, 40, 0.35);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

@media (hover: hover) {
  .back-to-top-btn:hover {
    background: #d97617;
    color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(242, 140, 40, 0.45);
  }
}

.back-to-top-btn:focus-visible {
  outline: 2px solid #f7c948;
  outline-offset: 2px;
}

.list-unstyled {
  list-style: none;
}
</style>
