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
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'JAYS Homely | More than a stay. A shared life.',
      description:
        'A curated network of Christian family homes in Kenya, where guests are welcomed into real family life, with dignity, care and professional standards.',
    },
  },
  {
    path: '/our-story',
    name: 'OurStory',
    component: OurStory,
    meta: {
      title: 'Our Story | JAYS Homely',
      description:
        'Discover how JAYS Homely began and the values of Christian hospitality, fellowship, and belonging that shape every host family home across Kenya.',
    },
  },
  {
    path: '/request-access',
    name: 'RequestAccess',
    component: RequestAccess,
    meta: {
      title: 'Request Access | JAYS Homely',
      description:
        'Apply by referral to join JAYS Homely as a vetted Christian host family in Kenya and share warm, dignified hospitality with travellers from around the world.',
    },
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: {
      title: 'Contact | JAYS Homely',
      description:
        'Get in touch with the JAYS Homely coordination team in Nairobi for questions about hosting, guest stays, partnerships, or community hospitality.',
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guestOnly: true, noindex: true, title: 'Sign In | JAYS Homely' },
  },
  {
    path: '/join',
    name: 'Join',
    component: Join,
    meta: { noindex: true, title: 'Join | JAYS Homely' },
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: Legal,
    meta: {
      title: 'Privacy Policy | JAYS Homely',
      description:
        'Read the JAYS Homely privacy policy to learn how we collect, protect, and use personal information for host families, referees, and website visitors.',
    },
  },
  {
    path: '/terms',
    name: 'Terms',
    component: Legal,
    meta: {
      title: 'Terms of Use | JAYS Homely',
      description:
        'Review the JAYS Homely terms of use governing access to our website, host referral applications, and community hospitality standards across Kenya.',
    },
  },

  // Host portal routes
  {
    path: '/host',
    name: 'HostDashboard',
    component: HostDashboard,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true, noindex: true, title: 'Host Dashboard | JAYS Homely' },
  },
  {
    path: '/host/application',
    name: 'HostApplication',
    component: HostApplication,
    meta: { requiresAuth: true, role: 'host', noindex: true, title: 'Host Application | JAYS Homely' },
  },
  {
    path: '/host/application/status',
    name: 'ApplicationStatus',
    component: ApplicationStatus,
    meta: { requiresAuth: true, role: 'host', noindex: true, title: 'Application Status | JAYS Homely' },
  },
  {
    path: '/host/agreements',
    name: 'Agreements',
    component: Agreements,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true, noindex: true, title: 'Agreements | JAYS Homely' },
  },
  {
    path: '/host/property',
    name: 'MyProperty',
    component: MyProperty,
    meta: { requiresAuth: true, role: 'host', requiresActive: true, noindex: true, title: 'My Property | JAYS Homely' },
  },
  {
    path: '/host/availability',
    name: 'Availability',
    component: Availability,
    meta: { requiresAuth: true, role: 'host', requiresActive: true, noindex: true, title: 'Availability | JAYS Homely' },
  },
  {
    path: '/host/documents',
    name: 'Documents',
    component: Documents,
    meta: { requiresAuth: true, role: 'host', requiresApproved: true, noindex: true, title: 'Compliance Documents | JAYS Homely' },
  },

  // Admin portal routes
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Admin Dashboard | JAYS Homely' },
  },
  {
    path: '/admin/requests',
    name: 'RequestsInvitations',
    component: RequestsInvitations,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Requests & Invitations | JAYS Homely' },
  },
  {
    path: '/admin/applications',
    name: 'Applications',
    component: Applications,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Applications Pipeline | JAYS Homely' },
  },
  {
    path: '/admin/applications/:id',
    name: 'ApplicationReview',
    component: ApplicationReview,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Application Review | JAYS Homely' },
  },
  {
    path: '/admin/hosts',
    name: 'Hosts',
    component: Hosts,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Hosts & Compliance | JAYS Homely' },
  },
  {
    path: '/admin/hosts/:id',
    name: 'HostDetail',
    component: Hosts,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Host Detail | JAYS Homely' },
  },
  {
    path: '/admin/changes',
    name: 'ChangesCalendars',
    component: ChangesCalendars,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Changes & Calendars | JAYS Homely' },
  },
  {
    path: '/admin/settings',
    name: 'ArchiveSettings',
    component: ArchiveSettings,
    meta: { requiresAuth: true, role: 'staff', noindex: true, title: 'Archive & Settings | JAYS Homely' },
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
