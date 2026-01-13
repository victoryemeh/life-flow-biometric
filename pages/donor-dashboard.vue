<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 bg-red-600 rounded-full flex items-center justify-center">
              <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h1 class="text-lg font-bold text-gray-900">Donor Dashboard</h1>
              <p class="text-xs text-gray-500">{{ authState.donor?.firstName }} {{ authState.donor?.lastName }}</p>
            </div>
          </div>
          <div class="flex items-center">
            <button
              @click="handleLogout"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Eligibility Status Banner -->
        <div v-if="eligibility" class="mb-6">
          <div v-if="eligibility.eligible" class="bg-green-50 border-l-4 border-green-400 p-4 rounded">
            <div class="flex">
              <svg class="h-6 w-6 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-green-800">✓ Eligible to Donate Blood</h3>
                <p class="mt-1 text-sm text-green-700">
                  You are eligible to donate blood today!
                  <span v-if="eligibility.daysSinceLastDonation">
                    ({{ eligibility.daysSinceLastDonation }} days since last donation)
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div v-else class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
            <div class="flex">
              <svg class="h-6 w-6 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-red-800">⚠ Not Eligible to Donate Yet</h3>
                <p class="mt-1 text-sm text-red-700">{{ eligibility.reason }}</p>
                <p v-if="eligibility.nextEligibleDate" class="mt-1 text-sm font-medium text-red-800">
                  Next eligible date: {{ formatDate(eligibility.nextEligibleDate) }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <!-- Personal Information -->
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <svg class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Personal Information
              </h3>
              <dl class="space-y-3">
                <div>
                  <dt class="text-sm font-medium text-gray-500">Full Name</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.firstName }} {{ authState.donor?.lastName }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Email</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.email }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Phone</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.phone }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Date of Birth</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ formatDate(authState.donor?.dateOfBirth) }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Gender</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.gender }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Address</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.address }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Blood Information -->
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <svg class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Blood Donation Information
              </h3>
              <dl class="space-y-3">
                <div>
                  <dt class="text-sm font-medium text-gray-500">Blood Type</dt>
                  <dd class="mt-1">
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-lg font-bold bg-red-100 text-red-800">
                      {{ authState.donor?.bloodType }}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Donor ID</dt>
                  <dd class="mt-1 text-xs text-gray-900 font-mono bg-gray-50 p-2 rounded">{{ authState.donor?.id }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Registration Date</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ formatDate(authState.donor?.registrationDate) }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Last Donation Date</dt>
                  <dd class="mt-1 text-sm text-gray-900">
                    {{ authState.donor?.lastDonationDate ? formatDate(authState.donor.lastDonationDate) : 'Never donated' }}
                  </dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Total Donations</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ authState.donor?.donationHistory.length || 0 }} donations</dd>
                </div>
                <div v-if="authState.donor?.medicalNotes">
                  <dt class="text-sm font-medium text-gray-500">Medical Notes</dt>
                  <dd class="mt-1 text-sm text-gray-900 bg-yellow-50 p-2 rounded">{{ authState.donor.medicalNotes }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Donation History -->
          <div class="bg-white overflow-hidden shadow rounded-lg lg:col-span-2">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <svg class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Donation History
              </h3>

              <div v-if="authState.donor?.donationHistory && authState.donor.donationHistory.length > 0" class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Blood Type</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="donation in authState.donor.donationHistory" :key="donation.id">
                      <td class="px-4 py-3 text-sm text-gray-900">{{ formatDate(donation.donationDate) }}</td>
                      <td class="px-4 py-3 text-sm">
                        <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                          {{ donation.bloodType }}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-sm text-gray-900">{{ donation.quantity }}</td>
                      <td class="px-4 py-3 text-sm text-gray-900">{{ donation.location }}</td>
                      <td class="px-4 py-3 text-sm text-gray-500">{{ donation.notes || '-' }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-else class="text-center py-8 text-gray-500">
                <svg class="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p class="text-sm">No donation history yet. Visit a blood bank to make your first donation!</p>
              </div>
            </div>
          </div>

          <!-- Biometric Info -->
          <div class="bg-white overflow-hidden shadow rounded-lg lg:col-span-2">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <svg class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                Biometric Security
              </h3>
              <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <p class="text-sm text-green-800 mb-2">
                  ✓ Your fingerprint has been securely registered. This prevents identity fraud and ensures donation safety limits are maintained.
                </p>
                <p class="text-xs text-green-700">
                  Your biometric data is stored securely on your device and never transmitted to our servers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { DonationEligibility } from '~/types'

definePageMeta({
  middleware: 'auth'
})

const { authState, logout, checkDonationEligibility } = useAuth()
const router = useRouter()

const eligibility = ref<DonationEligibility | null>(null)

onMounted(() => {
  if (authState.value.donor) {
    eligibility.value = checkDonationEligibility(authState.value.donor)
  }
})

const handleLogout = () => {
  logout()
  router.push('/')
}

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

watchEffect(() => {
  if (!authState.value.isAuthenticated) {
    router.push('/')
  }
})
</script>