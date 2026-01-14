<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-3xl font-extrabold text-gray-900 mb-2">📱 Phone Fingerprint Test</h1>
          <p class="text-sm text-gray-600">Test your phone's fingerprint sensor with WebAuthn</p>
        </div>

        <!-- Status Box -->
        <div v-if="statusMessage" class="mb-6">
          <div 
            :class="[
              'p-5 rounded-xl border-l-4 flex items-start gap-4',
              statusMessage.type === 'checking' && 'bg-blue-50 border-blue-400',
              statusMessage.type === 'success' && 'bg-green-50 border-green-400',
              statusMessage.type === 'error' && 'bg-red-50 border-red-400'
            ]"
          >
            <!-- Icon -->
            <div v-if="statusMessage.type === 'checking'" class="flex-shrink-0">
              <div class="animate-spin h-6 w-6 border-3 border-blue-400 border-t-transparent rounded-full"></div>
            </div>
            <div v-else-if="statusMessage.type === 'success'" class="flex-shrink-0">
              <svg class="h-6 w-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div v-else-if="statusMessage.type === 'error'" class="flex-shrink-0">
              <svg class="h-6 w-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
              </svg>
            </div>

            <div class="flex-1">
              <div 
                :class="[
                  'font-semibold mb-1',
                  statusMessage.type === 'checking' && 'text-blue-800',
                  statusMessage.type === 'success' && 'text-green-800',
                  statusMessage.type === 'error' && 'text-red-800'
                ]"
              >
                {{ statusMessage.title }}
              </div>
              <div 
                :class="[
                  'text-sm',
                  statusMessage.type === 'checking' && 'text-blue-700',
                  statusMessage.type === 'success' && 'text-green-700',
                  statusMessage.type === 'error' && 'text-red-700'
                ]"
              >
                {{ statusMessage.description }}
              </div>
            </div>
          </div>
        </div>

        <!-- Fingerprint Icon -->
        <div class="mb-8">
          <div 
            :class="[
              'mx-auto h-24 w-24 rounded-full flex items-center justify-center transition-all duration-300',
              isScanning ? 'animate-pulse bg-gradient-to-br from-purple-500 to-indigo-600' : 'bg-gradient-to-br from-purple-600 to-indigo-700'
            ]"
          >
            <svg class="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"/>
            </svg>
          </div>
        </div>

        <!-- Test Button -->
        <button
          @click="runFullTest"
          :disabled="testing"
          class="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
        >
          <svg v-if="!testing" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/>
          </svg>
          <span>{{ testing ? 'Testing...' : testCompleted ? 'Test Again' : 'Test Fingerprint Sensor' }}</span>
        </button>

        <!-- Info Box -->
        <div class="mt-8 bg-gray-50 rounded-xl p-6">
          <h3 class="text-sm font-semibold text-gray-900 mb-3">What This Test Does:</h3>
          <ul class="space-y-2">
            <li class="flex items-start gap-2 text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span>Checks if WebAuthn API is supported</span>
            </li>
            <li class="flex items-start gap-2 text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span>Verifies platform authenticator availability</span>
            </li>
            <li class="flex items-start gap-2 text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span>Triggers your phone's fingerprint prompt</span>
            </li>
            <li class="flex items-start gap-2 text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span>Creates a test biometric credential</span>
            </li>
            <li class="flex items-start gap-2 text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span>Authenticates using your physical fingerprint sensor</span>
            </li>
          </ul>
        </div>

        <!-- Console Log Box -->
        <div class="mt-6 bg-gray-900 rounded-xl p-4 max-h-64 overflow-y-auto">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-xs font-semibold text-green-400 font-mono">CONSOLE LOG</h3>
            <button 
              @click="clearLogs" 
              class="text-xs text-gray-400 hover:text-white transition-colors"
            >
              Clear
            </button>
          </div>
          <div class="space-y-1">
            <div 
              v-for="(log, index) in logs" 
              :key="index" 
              :class="[
                'text-xs font-mono',
                log.type === 'error' && 'text-red-400',
                log.type === 'success' && 'text-green-400',
                log.type === 'info' && 'text-blue-400',
                log.type === 'default' && 'text-gray-300'
              ]"
            >
              <span class="text-gray-500">[{{ log.timestamp }}]</span>
              <span class="ml-2">{{ log.prefix }}</span>
              <span class="ml-1">{{ log.message }}</span>
            </div>
          </div>
          <div v-if="logs.length === 0" class="text-xs text-gray-500 font-mono text-center py-4">
            No logs yet. Click "Test Fingerprint Sensor" to start.
          </div>
        </div>

        <!-- Back Button -->
        <div class="mt-6 text-center">
          <NuxtLink 
            to="/" 
            class="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Back to Blood Bank
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
    import { useBiometric } from '@/composables/useBiometric'
const { isSupported, checkPlatformAuthenticator } = useBiometric()

interface LogEntry {
  timestamp: string
  message: string
  type: 'info' | 'success' | 'error' | 'default'
  prefix: string
}

interface StatusMessage {
  type: 'checking' | 'success' | 'error'
  title: string
  description: string
}

const testing = ref(false)
const testCompleted = ref(false)
const isScanning = ref(false)
const logs = ref<LogEntry[]>([])
const statusMessage = ref<StatusMessage | null>(null)
const credentialId = ref<string | null>(null)

const log = (message: string, type: 'info' | 'success' | 'error' | 'default' = 'default') => {
  const timestamp = new Date().toLocaleTimeString()
  const prefix = type === 'error' ? '❌' : type === 'success' ? '✓' : type === 'info' ? 'ℹ' : '→'
  
  logs.value.push({
    timestamp,
    message,
    type,
    prefix
  })
  
  console.log(`[${timestamp}] ${prefix} ${message}`)
}

const clearLogs = () => {
  logs.value = []
}

const showStatus = (type: 'checking' | 'success' | 'error', title: string, description: string) => {
  statusMessage.value = { type, title, description }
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

const checkSensorAvailability = async (): Promise<boolean> => {
  log('Checking device capabilities...', 'info')
  showStatus('checking', 'Checking...', 'Testing for biometric sensor on your device')
  
  if (!isSupported()) {
    log('WebAuthn API not supported', 'error')
    showStatus('error', 'Not Supported', 'Your browser does not support WebAuthn API')
    return false
  }
  
  log('WebAuthn API: ✓ Supported', 'success')
  
  try {
    const available = await checkPlatformAuthenticator()
    
    if (available) {
      log('Platform Authenticator: ✓ Available', 'success')
      log('Your device HAS a fingerprint/biometric sensor!', 'success')
      showStatus('success', 'Sensor Detected!', 'Your phone has a biometric sensor and it\'s ready to use')
      return true
    } else {
      log('Platform Authenticator: ✗ Not Available', 'error')
      log('No biometric sensor detected on this device', 'error')
      showStatus('error', 'No Sensor', 'Your device does not have a biometric sensor or it\'s disabled')
      return false
    }
  } catch (error: any) {
    log('Error checking sensor: ' + error.message, 'error')
    showStatus('error', 'Error', 'Failed to check for biometric sensor')
    return false
  }
}

const registerFingerprint = async (): Promise<boolean> => {
  log('Starting fingerprint registration...', 'info')
  showStatus('checking', 'Registration', 'You will be prompted to scan your fingerprint...')
  
  const challenge = new Uint8Array(32)
  crypto.getRandomValues(challenge)
  
  const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
    challenge,
    rp: {
      name: 'Fingerprint Test',
      id: window.location.hostname,
    },
    user: {
      id: new TextEncoder().encode('test-user-123'),
      name: 'test@example.com',
      displayName: 'Test User',
    },
    pubKeyCredParams: [
      { alg: -7, type: 'public-key' },
      { alg: -257, type: 'public-key' },
    ],
    authenticatorSelection: {
      authenticatorAttachment: 'platform',
      userVerification: 'required',
      requireResidentKey: false,
    },
    timeout: 60000,
    attestation: 'none',
  }
  
  try {
    log('Triggering fingerprint prompt...', 'info')
    log('👆 PLACE YOUR FINGER ON THE SENSOR NOW!', 'info')
    
    isScanning.value = true
    
    const credential = await navigator.credentials.create({
      publicKey: publicKeyCredentialCreationOptions,
    }) as PublicKeyCredential
    
    isScanning.value = false
    
    if (!credential) {
      log('Failed to create credential', 'error')
      showStatus('error', 'Failed', 'Could not create fingerprint credential')
      return false
    }
    
    credentialId.value = arrayBufferToBase64(credential.rawId)
    log('✓ Fingerprint registered successfully!', 'success')
    log('Credential ID: ' + credentialId.value.substring(0, 20) + '...', 'default')
    showStatus('success', 'Registered!', 'Your fingerprint has been registered. Now testing authentication...')
    
    return true
  } catch (error: any) {
    isScanning.value = false
    log('Registration error: ' + error.message, 'error')
    
    if (error.name === 'NotAllowedError') {
      showStatus('error', 'Cancelled', 'You cancelled the fingerprint scan or it timed out')
    } else {
      showStatus('error', 'Failed', 'Fingerprint registration failed: ' + error.message)
    }
    return false
  }
}

const authenticateFingerprint = async (): Promise<boolean> => {
  log('Starting fingerprint authentication...', 'info')
  showStatus('checking', 'Authentication', 'You will be prompted to scan your fingerprint again...')
  
  if (!credentialId.value) {
    log('No credential ID found', 'error')
    showStatus('error', 'Error', 'No registered fingerprint found')
    return false
  }
  
  const challenge = new Uint8Array(32)
  crypto.getRandomValues(challenge)
  
  const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
    challenge,
    allowCredentials: [
      {
        id: base64ToArrayBuffer(credentialId.value),
        type: 'public-key',
        transports: ['internal'],
      },
    ],
    timeout: 60000,
    userVerification: 'required',
  }
  
  try {
    log('Triggering fingerprint prompt...', 'info')
    log('👆 PLACE YOUR FINGER ON THE SENSOR NOW!', 'info')
    
    isScanning.value = true
    
    const assertion = await navigator.credentials.get({
      publicKey: publicKeyCredentialRequestOptions,
    })
    
    isScanning.value = false
    
    if (!assertion) {
      log('Authentication failed', 'error')
      showStatus('error', 'Failed', 'Fingerprint authentication failed')
      return false
    }
    
    log('✓✓✓ FINGERPRINT AUTHENTICATED SUCCESSFULLY! ✓✓✓', 'success')
    log('Your phone\'s fingerprint sensor is working perfectly!', 'success')
    showStatus('success', 'Success! 🎉', 'Your fingerprint was successfully authenticated. The sensor is working!')
    
    return true
  } catch (error: any) {
    isScanning.value = false
    log('Authentication error: ' + error.message, 'error')
    
    if (error.name === 'NotAllowedError') {
      showStatus('error', 'Cancelled', 'You cancelled the fingerprint scan or it timed out')
    } else {
      showStatus('error', 'Failed', 'Fingerprint authentication failed: ' + error.message)
    }
    return false
  }
}

const runFullTest = async () => {
  testing.value = true
  testCompleted.value = false
  clearLogs()
  
  // Step 1: Check sensor availability
  const sensorAvailable = await checkSensorAvailability()
  
  if (!sensorAvailable) {
    testing.value = false
    return
  }
  
  // Wait a moment
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Step 2: Register fingerprint
  log('--- STEP 1: REGISTRATION ---', 'info')
  const registered = await registerFingerprint()
  
  if (!registered) {
    testing.value = false
    return
  }
  
  // Wait a moment
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Step 3: Authenticate fingerprint
  log('--- STEP 2: AUTHENTICATION ---', 'info')
  const authenticated = await authenticateFingerprint()
  
  if (authenticated) {
    log('=== TEST COMPLETED SUCCESSFULLY ===', 'success')
    testCompleted.value = true
  }
  
  testing.value = false
}

// Auto-check on mount
onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, 500))
  await checkSensorAvailability()
})
</script>