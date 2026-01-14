<template>
  <div class="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="mx-auto h-20 w-20 bg-red-600 rounded-full flex items-center justify-center mb-4">
          <svg class="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h1 class="text-4xl font-extrabold text-gray-900 mb-2">Blood Bank Management</h1>
        <p class="text-lg text-gray-600">Biometric Donor Registration & Authentication</p>
      </div>

      <!-- Tab Selection -->
      <div class="bg-white shadow rounded-lg mb-6">
        <div class="border-b border-gray-200">
          <nav class="flex -mb-px">
            <button @click="activeTab = 'donor'" :class="[
              'w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm',
              activeTab === 'donor'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]">
              Blood Donor
            </button>
            <button @click="activeTab = 'staff'" :class="[
              'w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm',
              activeTab === 'staff'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]">
              Hospital Staff
            </button>
          </nav>
        </div>
      </div>

      <!-- Donor Section -->
      <div v-if="activeTab === 'donor'" class="space-y-6">
        <!-- Checking Sensor Status -->
        <div v-if="checkingSensor" class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <div class="flex items-center">
            <svg class="animate-spin h-5 w-5 text-blue-400 mr-3" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
            <p class="text-sm text-blue-700">Checking biometric capabilities...</p>
          </div>
        </div>

        <!-- Biometric Not Supported -->
        <div v-else-if="!biometricSupported" class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
          <div class="flex">
            <svg class="h-5 w-5 text-red-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800">WebAuthn Not Supported</h3>
              <p class="text-sm text-red-700 mt-1">
                Your browser doesn't support WebAuthn. Please use Chrome, Edge, Safari, or Firefox.
              </p>
            </div>
          </div>
        </div>

        <!-- Sensor Available or Will Prompt for Setup -->
        <div v-else class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <div class="flex">
            <svg class="h-5 w-5 text-blue-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-blue-800">Biometric Authentication Ready</h3>
              <div class="text-sm text-blue-700 mt-1">
                <p v-if="sensorAvailable" class="font-semibold">✓ Fingerprint sensor detected and configured</p>
                <p v-else>
                  System will prompt you to set up fingerprint/biometric during registration.
                  <span class="block mt-1 text-xs">
                    Note: You'll need to enroll your fingerprint in your device settings if prompted.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Mode Toggle -->
        <div class="bg-white shadow rounded-lg p-6">
          <div class="flex justify-center gap-4 mb-6">
            <button @click="donorMode = 'register'" :class="[
              'px-6 py-3 rounded-lg font-medium',
              donorMode === 'register'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]">
              New Donor Registration
            </button>
            <button @click="donorMode = 'authenticate'" :class="[
              'px-6 py-3 rounded-lg font-medium',
              donorMode === 'authenticate'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]">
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
                  <input v-model="donorForm.firstName" type="text" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input v-model="donorForm.lastName" type="text" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input v-model="donorForm.email" type="email" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input v-model="donorForm.phone" type="tel" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input v-model="donorForm.dateOfBirth" type="date" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
                  <select v-model="donorForm.bloodType" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500">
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
                  <select v-model="donorForm.gender" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500">
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea v-model="donorForm.address" required rows="2"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"></textarea>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Medical Notes (Optional)</label>
                <textarea v-model="donorForm.medicalNotes" rows="2"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"></textarea>
              </div>

              <div v-if="isRegistering" class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <div class="flex items-center">
                  <svg class="animate-spin h-5 w-5 text-blue-400 mr-3" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                    </path>
                  </svg>
                  <div>
                    <p class="text-sm font-medium text-blue-700">{{ registrationStep }}</p>
                  </div>
                </div>
              </div>

              <button type="submit" :disabled="isRegistering || !biometricSupported"
                class="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                {{ isRegistering ? registrationStep : 'Register with Fingerprint' }}
              </button>
            </form>
          </div>

          <!-- Authentication -->
          <div v-else>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Returning Donor</h3>

            <div v-if="scanningFingerprint" class="text-center py-8">
              <div class="mb-6">
                <div
                  class="mx-auto h-32 w-32 rounded-full flex items-center justify-center mb-4 bg-gradient-to-br from-red-500 to-pink-600 animate-pulse shadow-lg">
                  <svg class="h-20 w-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28z" />
                  </svg>
                </div>
                <p class="text-xl font-bold text-red-600">{{ authStep }}</p>
              </div>
            </div>

            <div v-else class="text-center py-8">
              <button @click="handleDonorAuthentication"
                :disabled="scanningFingerprint || !biometricSupported"
                class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed">
                <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                <span>Scan Fingerprint</span>
              </button>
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
            <input v-model="staffForm.email" type="email" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input v-model="staffForm.password" type="password" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <button type="submit" :disabled="staffLoginLoading"
            class="w-full py-3 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50">
            {{ staffLoginLoading ? 'Logging in...' : 'Login' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRegistrationChallenge } from '@/composables/modules/biometric/useRegistrationChallenge'
import { useVerifyRegistration } from '@/composables/modules/biometric/useVerifyRegistration'
import { useVerifyAuthentication } from '@/composables/modules/biometric/useVerifyAuthentication'
import { useAllCredentials } from '@/composables/modules/biometric/useAllCredentials'
import { useRegisterDonor } from '@/composables/modules/donors/useRegisterDonor'
import { useStaffLogin } from '@/composables/modules/staff/useStaffLogin'

const router = useRouter()

const { getRegistrationChallenge } = useRegistrationChallenge()
const { verifyRegistration } = useVerifyRegistration()
const { verifyAuthentication } = useVerifyAuthentication()
const { getAllCredentials } = useAllCredentials()
const { registerDonor } = useRegisterDonor()
const { loading: staffLoginLoading, staffLogin } = useStaffLogin()

const activeTab = ref<'donor' | 'staff'>('donor')
const donorMode = ref<'register' | 'authenticate'>('register')
const biometricSupported = ref(false)
const checkingSensor = ref(true)
const sensorAvailable = ref(false)
const scanningFingerprint = ref(false)
const isRegistering = ref(false)
const registrationStep = ref('')
const authStep = ref('')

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

const isSupported = (): boolean => {
  if (typeof window === 'undefined') return false
  return !!(navigator.credentials && window.PublicKeyCredential)
}

const checkPlatformAuthenticator = async (): Promise<boolean> => {
  if (typeof window === 'undefined' || !isSupported()) return false
  try {
    const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
    return available
  } catch (error) {
    console.error('Error checking platform authenticator:', error)
    return false
  }
}

const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes.buffer
}

onMounted(async () => {
  checkingSensor.value = true
  biometricSupported.value = isSupported()
  if (biometricSupported.value) {
    sensorAvailable.value = await checkPlatformAuthenticator()
  }
  checkingSensor.value = false
})

const handleDonorRegistration = async () => {
  if (!biometricSupported.value) {
    alert('Biometric authentication is not supported on this browser.')
    return
  }

  isRegistering.value = true
  
  try {
    const userId = `donor_temp_${Date.now()}`
    const userName = `${donorForm.firstName} ${donorForm.lastName}`

    registrationStep.value = 'Getting registration challenge...'
    const challengeData = await getRegistrationChallenge({
      userId,
      userName,
      userEmail: donorForm.email,
    })

    if (!challengeData) {
      isRegistering.value = false
      return
    }

    registrationStep.value = 'Waiting for fingerprint scan...'
    const challenge = base64ToArrayBuffer(challengeData.challenge)
    const userIdBuffer = base64ToArrayBuffer(challengeData.userId)

    const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
      challenge,
      rp: {
        name: 'Blood Bank System',
        id: challengeData.rpId,
      },
      user: {
        id: userIdBuffer,
        name: donorForm.email,
        displayName: userName,
      },
      pubKeyCredParams: [
        { alg: -7, type: 'public-key' },
        { alg: -257, type: 'public-key' },
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required',
        residentKey: 'discouraged',
        requireResidentKey: false,
      },
      timeout: 60000,
      attestation: 'none',
      excludeCredentials: challengeData.excludeCredentials || [],
    }

    const credential = await navigator.credentials.create({
      publicKey: publicKeyCredentialCreationOptions,
    }) as PublicKeyCredential

    if (!credential) {
      isRegistering.value = false
      registrationStep.value = ''
      return
    }

    const response = credential.response as AuthenticatorAttestationResponse
    const credentialId = arrayBufferToBase64(credential.rawId)
    const publicKey = arrayBufferToBase64(response.getPublicKey()!)
    const attestationObject = arrayBufferToBase64(response.attestationObject)
    const clientDataJSON = arrayBufferToBase64(response.clientDataJSON)

    registrationStep.value = 'Verifying fingerprint...'
    const verificationResult = await verifyRegistration({
      userId,
      credentialId,
      publicKey,
      attestationObject,
      clientDataJSON,
      challenge: challengeData.challenge,
    })

    if (!verificationResult) {
      isRegistering.value = false
      registrationStep.value = ''
      return
    }

    registrationStep.value = 'Saving donor information...'
    const donor = await registerDonor({
      firstName: donorForm.firstName,
      lastName: donorForm.lastName,
      email: donorForm.email,
      phone: donorForm.phone,
      dateOfBirth: donorForm.dateOfBirth,
      bloodType: donorForm.bloodType,
      gender: donorForm.gender,
      address: donorForm.address,
      credentialId,
      publicKey,
      medicalNotes: donorForm.medicalNotes || undefined,
    })

    if (donor) {
      registrationStep.value = 'Registration complete!'
      localStorage.setItem('currentDonor', JSON.stringify(donor))
      setTimeout(() => router.push('/donor-dashboard'), 2000)
    } else {
      isRegistering.value = false
      registrationStep.value = ''
    }
  } catch (err: any) {
    console.error('Registration error:', err)
    isRegistering.value = false
    registrationStep.value = ''
    
    if (err.name === 'NotAllowedError') {
      alert('Fingerprint scan was cancelled or denied.')
    } else if (err.name === 'InvalidStateError') {
      alert('This fingerprint is already registered. Please try authenticating instead.')
    } else if (err.name === 'NotSupportedError') {
      alert('Your device needs fingerprint/biometric setup. Please:\n\n1. Go to device Settings\n2. Set up fingerprint/Face ID/Windows Hello\n3. Return and try again')
    } else {
      alert('Registration failed: ' + err.message)
    }
  }
}

const handleDonorAuthentication = async () => {
  if (!biometricSupported.value) {
    alert('Biometric authentication is not supported on this browser.')
    return
  }

  scanningFingerprint.value = true
  authStep.value = 'Fetching credentials...'
  
  try {
    const credentialsData = await getAllCredentials()
    
    if (!credentialsData || !credentialsData.credentials.length) {
      scanningFingerprint.value = false
      authStep.value = ''
      alert('No registered donors found. Please register first.')
      return
    }

    authStep.value = 'Waiting for fingerprint scan...'
    const challenge = base64ToArrayBuffer(credentialsData.challenge)
    const allowCredentials = credentialsData.credentials.map((cred: any) => ({
      id: base64ToArrayBuffer(cred.credentialId),
      type: 'public-key' as const,
    }))

    const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
      challenge,
      allowCredentials,
      timeout: 60000,
      userVerification: 'required',
      rpId: credentialsData.rpId,
    }

    const assertion = await navigator.credentials.get({
      publicKey: publicKeyCredentialRequestOptions,
    }) as PublicKeyCredential

    if (!assertion) {
      scanningFingerprint.value = false
      authStep.value = ''
      return
    }

    authStep.value = 'Verifying identity...'
    const assertionResponse = assertion.response as AuthenticatorAssertionResponse
    const authenticatedCredentialId = arrayBufferToBase64(assertion.rawId)
    const authenticatorData = arrayBufferToBase64(assertionResponse.authenticatorData)
    const clientDataJSON = arrayBufferToBase64(assertionResponse.clientDataJSON)
    const signature = arrayBufferToBase64(assertionResponse.signature)

    const result = await verifyAuthentication({
      credentialId: authenticatedCredentialId,
      authenticatorData,
      clientDataJSON,
      signature,
      challenge: credentialsData.challenge,
    })

    if (result && result.donor) {
      authStep.value = 'Authentication complete!'
      localStorage.setItem('currentDonor', JSON.stringify(result.donor))
      setTimeout(() => router.push('/donor-dashboard'), 2000)
    } else {
      scanningFingerprint.value = false
      authStep.value = ''
    }
  } catch (err: any) {
    console.error('Authentication error:', err)
    scanningFingerprint.value = false
    authStep.value = ''
    
    if (err.name === 'NotAllowedError') {
      alert('Fingerprint scan was cancelled or denied.')
    } else if (err.name === 'NotSupportedError') {
      alert('No enrolled fingerprints found. Please register as a new donor.')
    } else {
      alert('Authentication failed: ' + err.message)
    }
  }
}

const handleStaffLogin = async () => {
  const staff = await staffLogin({
    email: staffForm.email,
    password: staffForm.password,
  })
  
  if (staff) {
    localStorage.setItem('currentStaff', JSON.stringify(staff))
    setTimeout(() => router.push('/staff-dashboard'), 1500)
  }
}
</script>