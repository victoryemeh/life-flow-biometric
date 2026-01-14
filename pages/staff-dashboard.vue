<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 bg-red-600 rounded-full flex items-center justify-center">
              <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 class="text-lg font-bold text-gray-900">Staff Dashboard</h1>
              <p class="text-xs text-gray-500">{{ authState.staffUser?.name }} ({{ authState.staffUser?.role }})</p>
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
        <!-- Stats Overview -->
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-6">
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Total Donors</dt>
                    <dd class="text-3xl font-semibold text-gray-900">{{ allDonors.length }}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Eligible Now</dt>
                    <dd class="text-3xl font-semibold text-gray-900">{{ eligibleDonors }}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Total Donations</dt>
                    <dd class="text-3xl font-semibold text-gray-900">{{ totalDonations }}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Donor Authentication Section -->
        <div class="bg-white shadow rounded-lg mb-6">
          <div class="px-4 py-5 sm:p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Authenticate Donor with Fingerprint</h3>
            
            <!-- Sensor Check Status -->
            <div v-if="checkingSensor" class="mb-4 bg-blue-50 border-l-4 border-blue-400 p-4">
              <div class="flex items-center">
                <svg class="animate-spin h-5 w-5 text-blue-400 mr-3" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p class="text-sm text-blue-700">Checking for fingerprint sensor...</p>
              </div>
            </div>

            <div v-else-if="!sensorAvailable" class="mb-4 bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div class="flex">
                <svg class="h-5 w-5 text-yellow-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                <div class="ml-3">
                  <p class="text-sm text-yellow-700">No fingerprint sensor detected on this device.</p>
                </div>
              </div>
            </div>

            <div v-else class="mb-4 bg-green-50 border-l-4 border-green-400 p-4">
              <div class="flex">
                <svg class="h-5 w-5 text-green-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <div class="ml-3">
                  <p class="text-sm text-green-700">✓ Fingerprint sensor detected and ready</p>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <!-- Scanning Animation -->
              <div v-if="scanningFingerprint" class="flex-1">
                <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded flex items-center gap-4">
                  <div class="animate-spin h-6 w-6 border-3 border-blue-400 border-t-transparent rounded-full flex-shrink-0"></div>
                  <div class="flex-1">
                    <p class="text-sm font-medium text-blue-800">Scanning fingerprint...</p>
                    <p class="text-xs text-blue-700 mt-1">👆 Ask donor to place finger on sensor</p>
                  </div>
                </div>
              </div>

              <!-- Scan Button -->
              <button
                v-else
                @click="authenticateDonorFingerprint"
                :disabled="loading || !sensorAvailable"
                class="inline-flex items-center gap-2 px-6 py-3 border-2 border-red-600 rounded-lg font-medium text-red-600 bg-white hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-md"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                Scan Donor Fingerprint
              </button>

              <div v-if="authMessage" :class="[
                'flex-1 p-4 rounded-lg',
                authMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              ]">
                {{ authMessage.text }}
              </div>
            </div>
          </div>
        </div>

        <!-- Authenticated Donor Info -->
        <div v-if="currentDonor" class="bg-white shadow rounded-lg mb-6">
          <div class="px-4 py-5 sm:p-6">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-medium text-gray-900">Current Donor</h3>
              <button
                @click="clearCurrentDonor"
                class="text-sm text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p class="text-sm text-gray-500">Name</p>
                <p class="text-base font-medium">{{ currentDonor.firstName }} {{ currentDonor.lastName }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Blood Type</p>
                <p class="text-base font-medium">
                  <span class="inline-flex items-center px-2 py-1 rounded text-sm font-bold bg-red-100 text-red-800">
                    {{ currentDonor.bloodType }}
                  </span>
                </p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Last Donation</p>
                <p class="text-base">{{ currentDonor.lastDonationDate ? formatDate(currentDonor.lastDonationDate) : 'Never' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Total Donations</p>
                <p class="text-base">{{ currentDonor.donationHistory.length }}</p>
              </div>
            </div>

            <!-- Eligibility Status -->
            <div v-if="donorEligibility" class="mb-4">
              <div v-if="donorEligibility.eligible" class="bg-green-50 border-l-4 border-green-400 p-4">
                <p class="text-sm font-medium text-green-800">✓ ELIGIBLE TO DONATE</p>
                <p v-if="donorEligibility.daysSinceLastDonation" class="text-xs text-green-700 mt-1">
                  {{ donorEligibility.daysSinceLastDonation }} days since last donation
                </p>
              </div>
              <div v-else class="bg-red-50 border-l-4 border-red-400 p-4">
                <p class="text-sm font-medium text-red-800">⚠ NOT ELIGIBLE - DONATION TOO SOON</p>
                <p class="text-xs text-red-700 mt-1">{{ donorEligibility.reason }}</p>
              </div>
            </div>

            <!-- Record Donation Form -->
            <div v-if="donorEligibility?.eligible" class="border-t pt-4">
              <h4 class="text-md font-medium text-gray-900 mb-3">Record Donation</h4>
              <form @submit.prevent="handleRecordDonation" class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Quantity (ml)</label>
                  <select
                    v-model="donationForm.quantity"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="350ml">350ml</option>
                    <option value="450ml">450ml (Standard)</option>
                    <option value="500ml">500ml</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    v-model="donationForm.location"
                    type="text"
                    required
                    placeholder="e.g., Main Hospital Wing A"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                  <input
                    v-model="donationForm.notes"
                    type="text"
                    placeholder="Any observations..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <div class="md:col-span-3">
                  <button
                    type="submit"
                    :disabled="recordingDonation"
                    class="w-full px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50"
                  >
                    {{ recordingDonation ? 'Recording...' : 'Record Donation' }}
                  </button>
                </div>
              </form>

              <div v-if="donationMessage" :class="[
                'mt-4 p-4 rounded-lg',
                donationMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              ]">
                {{ donationMessage.text }}
              </div>
            </div>
          </div>
        </div>

        <!-- All Donors List -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">All Registered Donors</h3>
            
            <div v-if="allDonors.length > 0" class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Blood Type</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Donation</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Donations</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="donor in allDonors" :key="donor.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3 text-sm font-medium text-gray-900">
                      {{ donor.firstName }} {{ donor.lastName }}
                    </td>
                    <td class="px-4 py-3 text-sm">
                      <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                        {{ donor.bloodType }}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500">
                      <div>{{ donor.email }}</div>
                      <div class="text-xs">{{ donor.phone }}</div>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-900">
                      {{ donor.lastDonationDate ? formatDate(donor.lastDonationDate) : 'Never' }}
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-900">{{ donor.donationHistory.length }}</td>
                    <td class="px-4 py-3 text-sm">
                      <span v-if="checkDonationEligibility(donor).eligible" class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Eligible
                      </span>
                      <span v-else class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Not Yet
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-else class="text-center py-8 text-gray-500">
              <p>No donors registered yet</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
  import { useBiometric } from '~/composables/useBiometric'
import { useAuth } from '~/composables/useAuth'
import type { BloodDonor, DonationEligibility } from '~/types'

definePageMeta({
  middleware: 'auth'
})

const { authState, logout, checkDonationEligibility, recordDonation } = useAuth()
const { authenticateBiometric, checkPlatformAuthenticator, isSupported } = useBiometric()
const router = useRouter()

const loading = ref(false)
const recordingDonation = ref(false)
const currentDonor = ref<BloodDonor | null>(null)
const donorEligibility = ref<DonationEligibility | null>(null)
const authMessage = ref<{ type: 'success' | 'error'; text: string } | null>(null)
const donationMessage = ref<{ type: 'success' | 'error'; text: string } | null>(null)
const sensorAvailable = ref(false)
const checkingSensor = ref(true)
const scanningFingerprint = ref(false)

const allDonors = ref<BloodDonor[]>([])
const eligibleDonors = ref(0)
const totalDonations = ref(0)

const donationForm = reactive({
  quantity: '450ml',
  location: '',
  notes: '',
})

onMounted(async () => {
  checkingSensor.value = true
  
  // Check for fingerprint sensor
  if (isSupported()) {
    sensorAvailable.value = await checkPlatformAuthenticator()
    console.log('Fingerprint sensor available:', sensorAvailable.value)
  }
  
  checkingSensor.value = false
  loadDonors()
})

const loadDonors = () => {
  if (process.client) {
    const donors = JSON.parse(localStorage.getItem('donors') || '[]')
    allDonors.value = donors
    
    eligibleDonors.value = donors.filter((d: BloodDonor) => 
      checkDonationEligibility(d).eligible
    ).length
    
    totalDonations.value = donors.reduce((sum: number, d: BloodDonor) => 
      sum + d.donationHistory.length, 0
    )
  }
}

const authenticateDonorFingerprint = async () => {
  loading.value = true
  scanningFingerprint.value = true
  authMessage.value = null
  currentDonor.value = null
  donorEligibility.value = null

  try {
    if (!sensorAvailable.value) {
      authMessage.value = { type: 'error', text: 'No fingerprint sensor available' }
      loading.value = false
      scanningFingerprint.value = false
      return
    }

    const donors = allDonors.value
    
    if (donors.length === 0) {
      authMessage.value = { type: 'error', text: 'No donors registered in system' }
      loading.value = false
      scanningFingerprint.value = false
      return
    }

    console.log('🔍 Staff Dashboard: Initiating donor fingerprint scan...')
    console.log(`📊 Database contains ${donors.length} registered donor(s)`)
    console.log('👆 ASK DONOR TO PLACE FINGER ON THE SENSOR NOW!')

    let authenticated = false
    let authenticatedDonor = null

    for (let i = 0; i < donors.length; i++) {
      const donor = donors[i]
      console.log(`🔄 Checking donor ${i + 1}/${donors.length}...`)
      
      try {
        const authResult = await authenticateBiometric(donor.credentialId)
        
        if (authResult.success) {
          authenticated = true
          authenticatedDonor = donor
          console.log('✅ DONOR IDENTIFIED!')
          console.log('=' .repeat(60))
          console.log('📋 DONOR DETAILS RETRIEVED:')
          console.log('=' .repeat(60))
          console.log(`👤 Name: ${donor.firstName} ${donor.lastName}`)
          console.log(`🩸 Blood Type: ${donor.bloodType}`)
          console.log(`📧 Email: ${donor.email}`)
          console.log(`📱 Phone: ${donor.phone}`)
          console.log(`📅 Date of Birth: ${donor.dateOfBirth}`)
          console.log(`🏥 Registration Date: ${new Date(donor.registrationDate).toLocaleDateString()}`)
          console.log(`💉 Last Donation: ${donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString() : 'Never'}`)
          console.log(`📊 Total Donations: ${donor.donationHistory.length}`)
          console.log(`🏠 Address: ${donor.address}`)
          if (donor.medicalNotes) {
            console.log(`⚕️ Medical Notes: ${donor.medicalNotes}`)
          }
          console.log('=' .repeat(60))
          break
        }
      } catch (err) {
        console.log(`❌ Not a match for donor ${i + 1}`)
      }
    }

    scanningFingerprint.value = false

    if (authenticated && authenticatedDonor) {
      currentDonor.value = authenticatedDonor
      donorEligibility.value = checkDonationEligibility(authenticatedDonor)
      
      authMessage.value = { 
        type: 'success', 
        text: `✓ Donor authenticated: ${authenticatedDonor.firstName} ${authenticatedDonor.lastName} - All details retrieved successfully` 
      }
      
      console.log('✅ Checking donation eligibility...')
      if (donorEligibility.value.eligible) {
        console.log('✅ STATUS: ELIGIBLE TO DONATE')
        if (donorEligibility.value.daysSinceLastDonation) {
          console.log(`📅 Days since last donation: ${donorEligibility.value.daysSinceLastDonation}`)
        }
      } else {
        console.log('⚠️ STATUS: NOT ELIGIBLE TO DONATE')
        console.log(`❌ Reason: ${donorEligibility.value.reason}`)
        if (donorEligibility.value.nextEligibleDate) {
          console.log(`📅 Next eligible date: ${new Date(donorEligibility.value.nextEligibleDate).toLocaleDateString()}`)
        }
      }
      console.log('=' .repeat(60))
    } else {
      console.log('❌ No matching fingerprint found in database')
      authMessage.value = { 
        type: 'error', 
        text: '❌ Fingerprint not recognized. This donor is not registered in the system.' 
      }
    }
  } catch (err: any) {
    scanningFingerprint.value = false
    authMessage.value = { type: 'error', text: err.message || 'Authentication failed. Please try again.' }
    console.error('❌ Authentication error:', err)
    
    // Handle specific error cases
    if (err.name === 'NotAllowedError') {
      authMessage.value = { 
        type: 'error', 
        text: 'Fingerprint scan was cancelled or timed out. Please ask donor to try again.' 
      }
    }
  } finally {
    loading.value = false
    scanningFingerprint.value = false
  }
}

const handleRecordDonation = async () => {
  if (!currentDonor.value || !authState.value.staffUser) return

  recordingDonation.value = true
  donationMessage.value = null

  try {
    const result = recordDonation(
      currentDonor.value.id,
      donationForm.quantity,
      donationForm.location,
      authState.value.staffUser.id,
      donationForm.notes || undefined
    )

    if (result.success) {
      donationMessage.value = { type: 'success', text: 'Donation recorded successfully!' }
      
      // Reset form
      donationForm.quantity = '450ml'
      donationForm.location = ''
      donationForm.notes = ''
      
      // Reload donors to update stats
      loadDonors()
      
      // Update current donor
      const updatedDonor = allDonors.value.find(d => d.id === currentDonor.value!.id)
      if (updatedDonor) {
        currentDonor.value = updatedDonor
        donorEligibility.value = checkDonationEligibility(updatedDonor)
      }
      
      setTimeout(() => {
        clearCurrentDonor()
      }, 3000)
    } else {
      donationMessage.value = { type: 'error', text: result.message }
    }
  } catch (err: any) {
    donationMessage.value = { type: 'error', text: err.message || 'Failed to record donation' }
  } finally {
    recordingDonation.value = false
  }
}

const clearCurrentDonor = () => {
  currentDonor.value = null
  donorEligibility.value = null
  authMessage.value = null
  donationMessage.value = null
  donationForm.quantity = '450ml'
  donationForm.location = ''
  donationForm.notes = ''
}

const handleLogout = () => {
  logout()
  router.push('/')
}

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

watchEffect(() => {
  if (!authState.value.isStaff) {
    router.push('/')
  }
})
</script>