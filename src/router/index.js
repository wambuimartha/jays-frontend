import { createRouter, createWebHistory } from 'vue-router'
import { setupRouterGuards } from './guards'

// Public Views
import Home from '@/views/public/Home.vue'
import OurStory from '@/views/public/OurStory.vue'
import RequestAccess from '@/views/public/RequestAccess.vue'
import Contact from '@/views/public/Contact.vue'
import Login from '@/views/public/Login.vue'
import Join from '@/views/public/Join.vue'
import Legal from '@/views/public/Legal.vue'

// Host Views
import HostDashboard from '@/views/host/HostDashboard.vue'
import HostApplication from '@/views/host/HostApplication.vue'
import ApplicationStatus from '@/views/host/ApplicationStatus.vue'
import Agreements from '@/views/host/Agreements.vue'
import MyProperty from '@/views/host/MyProperty.vue'
import Availability from '@/views/host/Availability.vue'
import Documents from '@/views/host/Documents.vue'

// Admin Views
import AdminDashboard from '@/views/admin/AdminDashboard.vue'
import RequestsInvitations from '@/views/admin/RequestsInvitations.vue'
import Applications from '@/views/admin/Applications.vue'
import ApplicationReview from '@/views/admin/ApplicationReview.vue'
import Hosts from '@/views/admin/Hosts.vue'
import ChangesCalendars from '@/views/admin/ChangesCalendars.vue'
import ArchiveSettings from '@/views/admin/ArchiveSettings.vue'

const routes = [
  // Public routes
  { path: '/', name: 'Home', component: Home },
  { path: '/our-story', name: 'OurStory', component: OurStory },
  { path: '/request-access', name: 'RequestAccess', component: RequestAccess },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/login', name: 'Login', component: Login, meta: { guestOnly: true } },
  { path: '/join', name: 'Join', component: Join, meta: { guestOnly: true } },
  { path: '/privacy', name: 'Privacy', component: Legal },
  { path: '/terms', name: 'Terms', component: Legal },

  // Host portal routes
  {
    path: '/host',
    name: 'HostDashboard',
    component: HostDashboard,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true },
  },
  {
    path: '/host/application',
    name: 'HostApplication',
    component: HostApplication,
    meta: { requiresAuth: true, role: 'host' },
  },
  {
    path: '/host/application/status',
    name: 'ApplicationStatus',
    component: ApplicationStatus,
    meta: { requiresAuth: true, role: 'host' },
  },
  {
    path: '/host/agreements',
    name: 'Agreements',
    component: Agreements,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true },
  },
  {
    path: '/host/property',
    name: 'MyProperty',
    component: MyProperty,
    meta: { requiresAuth: true, role: 'host', requiresActive: true },
  },
  {
    path: '/host/availability',
    name: 'Availability',
    component: Availability,
    meta: { requiresAuth: true, role: 'host', requiresActive: true },
  },
  {
    path: '/host/documents',
    name: 'Documents',
    component: Documents,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true },
  },

  // Admin portal routes
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/requests',
    name: 'RequestsInvitations',
    component: RequestsInvitations,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/applications',
    name: 'Applications',
    component: Applications,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/applications/:id',
    name: 'ApplicationReview',
    component: ApplicationReview,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/hosts',
    name: 'Hosts',
    component: Hosts,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/hosts/:id',
    name: 'HostDetail',
    component: Hosts,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/changes',
    name: 'ChangesCalendars',
    component: ChangesCalendars,
    meta: { requiresAuth: true, role: 'staff' },
  },
  {
    path: '/admin/settings',
    name: 'ArchiveSettings',
    component: ArchiveSettings,
    meta: { requiresAuth: true, role: 'staff' },
  },

  // Fallback
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

setupRouterGuards(router)

export default router
