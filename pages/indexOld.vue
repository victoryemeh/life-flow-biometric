<template>
  <div class="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="mx-auto h-20 w-20 bg-red-600 rounded-full flex items-center justify-center mb-4">
          <svg class="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h1 class="text-2xl font-extrabold text-gray-900 mb-2">Blood Bank Management</h1>
        <p class="text-lg text-gray-600">Biometric Donor Registration & Authentication</p>
      </div>

      <!-- Tab Selection -->
      <div class="bg-white shadow rounded-lg mb-6">
        <div class="border-b border-gray-200">
          <nav class="flex -mb-px">
            <button
              @click="activeTab = 'donor'"
              :class="[
                'w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm',
                activeTab === 'donor'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              Blood Donor
            </button>
            <button
              @click="activeTab = 'staff'"
              :class="[
                'w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm',
                activeTab === 'staff'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              Hospital Staff
            </button>
          </nav>
        </div>
      </div>

      <!-- Donor Section -->
      <div v-if="activeTab === 'donor'" class="space-y-6">
        <!-- Browser Support Warning -->
        <div v-if="!biometricSupported" class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
          <div class="flex">
            <svg class="h-5 w-5 text-red-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <p class="text-sm text-red-700">
                Biometric authentication is not supported. Please use a device with fingerprint/biometric capabilities.
              </p>
            </div>
          </div>
        </div>

        <!-- Mode Toggle -->
        <div class="bg-white shadow rounded-lg p-6">
          <div class="flex justify-center gap-4 mb-6">
            <button
              @click="donorMode = 'register'"
              :class="[
                'px-6 py-3 rounded-lg font-medium',
                donorMode === 'register'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              ]"
            >
              New Donor Registration
            </button>
            <button
              @click="donorMode = 'authenticate'"
              :class="[
                'px-6 py-3 rounded-lg font-medium',
                donorMode === 'authenticate'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              ]"
            >
              Returning Donor
            </button>
          </div>

          <!-- Registration Form -->
          <div v-if="donorMode === 'register'">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Register New Blood Donor</h3>
            <form @submit.prevent="handleDonorRegistration" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    v-model="donorForm.firstName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    v-model="donorForm.lastName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    v-model="donorForm.email"
                    type="email"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    v-model="donorForm.phone"
                    type="tel"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input
                    v-model="donorForm.dateOfBirth"
                    type="date"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
                  <select
                    v-model="donorForm.bloodType"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    v-model="donorForm.gender"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  v-model="donorForm.address"
                  required
                  rows="2"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                ></textarea>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Medical Notes (Optional)</label>
                <textarea
                  v-model="donorForm.medicalNotes"
                  rows="2"
                  placeholder="Any allergies, medical conditions, or medications..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                ></textarea>
              </div>

              <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-4">
                <p class="text-sm text-red-700">{{ errorMessage }}</p>
              </div>

              <div v-if="successMessage" class="bg-green-50 border-l-4 border-green-400 p-4">
                <p class="text-sm text-green-700">{{ successMessage }}</p>
              </div>

              <button
                type="submit"
                :disabled="loading || !biometricSupported"
                class="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                {{ loading ? 'Processing...' : 'Register with Fingerprint' }}
              </button>
            </form>
          </div>

          <!-- Authentication -->
          <div v-else>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Authenticate Returning Donor</h3>
            <div class="text-center py-8">
              <p class="text-gray-600 mb-6">Place your finger on the scanner to authenticate and check donation eligibility</p>
              
              <button
                @click="handleDonorAuthentication"
                :disabled="loading || !biometricSupported"
                class="inline-flex items-center gap-3 px-8 py-4 border-2 border-red-600 rounded-lg text-lg font-medium text-red-600 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
              >
                <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                {{ loading ? 'Scanning...' : 'Scan Fingerprint' }}
              </button>

              <div v-if="errorMessage" class="mt-6 bg-red-50 border-l-4 border-red-400 p-4">
                <p class="text-sm text-red-700">{{ errorMessage }}</p>
              </div>

              <div v-if="successMessage" class="mt-6 bg-green-50 border-l-4 border-green-400 p-4">
                <p class="text-sm text-green-700">{{ successMessage }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Staff Section -->
      <div v-else class="bg-white shadow rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Hospital Staff Login</h3>
        <form @submit.prevent="handleStaffLogin" class="space-y-4 max-w-md mx-auto">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              v-model="staffForm.email"
              type="email"
              required
              placeholder="staff@hospital.com"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              v-model="staffForm.password"
              type="password"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-4">
            <p class="text-sm text-red-700">{{ errorMessage }}</p>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
          >
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>

          <p class="text-xs text-gray-500 text-center mt-4">
            Demo: nurse@hospital.com / nurse123 or doctor@hospital.com / doctor123
          </p>
        </form>
      </div>

      <!-- Info Box -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 class="text-sm font-medium text-blue-800 mb-2">Important Information:</h3>
        <ul class="text-xs text-blue-700 space-y-1 list-disc list-inside">
          <li>Blood donation must be at least 90 days (3 months) apart</li>
          <li>Fingerprint authentication prevents donors from lying about their identity</li>
          <li>System will automatically flag donors trying to donate too soon</li>
          <li>All biometric data is stored securely and never leaves your device</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '@/composables/useAuth'
import { useBiometric } from '@/composables/useBiometric'
const { authState, registerDonor, staffLogin, authenticateDonor } = useAuth()
const { isSupported, registerBiometric, authenticateBiometric } = useBiometric()
const router = useRouter()

const activeTab = ref<'donor' | 'staff'>('donor')
const donorMode = ref<'register' | 'authenticate'>('register')
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const biometricSupported = ref(false)

const donorForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  bloodType: '',
  gender: '',
  address: '',
  medicalNotes: '',
})

const staffForm = reactive({
  email: '',
  password: '',
})

onMounted(() => {
  biometricSupported.value = isSupported()
})

const handleDonorRegistration = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    const biometricResult = await registerBiometric(
      `donor_temp_${Date.now()}`,
      `${donorForm.firstName} ${donorForm.lastName}`,
      donorForm.email
    )

    if (!biometricResult.success) {
      errorMessage.value = biometricResult.error || 'Failed to register fingerprint'
      loading.value = false
      return
    }

    const result = registerDonor(
      donorForm.firstName,
      donorForm.lastName,
      donorForm.email,
      donorForm.phone,
      donorForm.dateOfBirth,
      donorForm.bloodType,
      donorForm.gender,
      donorForm.address,
      biometricResult.credentialId!,
      biometricResult.publicKey!,
      donorForm.medicalNotes || undefined
    )

    if (result.success) {
      successMessage.value = 'Donor registered successfully! Redirecting to dashboard...'
      setTimeout(() => router.push('/donor-dashboard'), 2000)
    } else {
      errorMessage.value = result.message
    }
  } catch (err: any) {
    errorMessage.value = err.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}

const handleDonorAuthentication = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    const donors = JSON.parse(localStorage.getItem('donors') || '[]')
    
    if (donors.length === 0) {
      errorMessage.value = 'No registered donors found. Please register first.'
      loading.value = false
      return
    }

    let authenticated = false
    let authenticatedDonor = null

    for (const donor of donors) {
      const authResult = await authenticateBiometric(donor.credentialId)
      
      if (authResult.success) {
        authenticated = true
        authenticatedDonor = donor
        break
      }
    }

    if (authenticated && authenticatedDonor) {
      const result = authenticateDonor(authenticatedDonor.credentialId)
      
      if (result.success) {
        successMessage.value = 'Authentication successful!'
        setTimeout(() => router.push('/donor-dashboard'), 1500)
      } else {
        errorMessage.value = result.message
      }
    } else {
      errorMessage.value = 'Fingerprint not recognized. Please register as a new donor.'
    }
  } catch (err: any) {
    errorMessage.value = err.message || 'Authentication failed'
  } finally {
    loading.value = false
  }
}

const handleStaffLogin = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    const result = staffLogin(staffForm.email, staffForm.password)
    
    if (result.success) {
      successMessage.value = 'Login successful!'
      setTimeout(() => router.push('/staff-dashboard'), 1500)
    } else {
      errorMessage.value = result.message
    }
  } catch (err: any) {
    errorMessage.value = err.message || 'Login failed'
  } finally {
    loading.value = false
  }
}

watchEffect(() => {
  if (authState.value.isAuthenticated) {
    router.push('/donor-dashboard')
  } else if (authState.value.isStaff) {
    router.push('/staff-dashboard')
  }
})
</script>