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
        <h1 class="text-4xl font-extrabold text-gray-900 mb-2">Blood Bank Management</h1>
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
        <!-- Checking Sensor Status -->
        <div v-if="checkingSensor" class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <div class="flex items-center">
            <svg class="animate-spin h-5 w-5 text-blue-400 mr-3" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p class="text-sm text-blue-700">Checking for fingerprint sensor...</p>
          </div>
        </div>

        <!-- Sensor Detection Results -->
        <div v-else-if="!biometricSupported || !sensorAvailable" class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
          <div class="flex">
            <svg class="h-5 w-5 text-red-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800">No Fingerprint Sensor Detected</h3>
              <p class="text-sm text-red-700 mt-1">
                This device does not have a fingerprint sensor or biometric authentication is not available. 
                Please use a device with:
              </p>
              <ul class="text-xs text-red-600 mt-2 list-disc list-inside space-y-1">
                <li>Built-in fingerprint scanner (laptop/phone)</li>
                <li>Touch ID (MacBook, iPhone, iPad)</li>
                <li>Face ID (iPhone, iPad)</li>
                <li>Windows Hello (Windows PC)</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Sensor Available - Show Success Message -->
        <div v-else class="bg-green-50 border-l-4 border-green-400 p-4 rounded">
          <div class="flex">
            <svg class="h-5 w-5 text-green-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-green-800">✓ Fingerprint Sensor Detected</h3>
              <p class="text-sm text-green-700 mt-1">
                Your device has a biometric sensor. You can register or authenticate using your fingerprint.
              </p>
            </div>
          </div>
        </div>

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
                :disabled="loading || !biometricSupported || !sensorAvailable"
                class="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                {{ loading ? 'Scanning Fingerprint & Registering...' : 'Register with Fingerprint' }}
              </button>
            </form>
          </div>

          <!-- Authentication -->
          <div v-else>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Returning Donor - Scan Fingerprint</h3>
            
            <!-- Scanning Progress -->
            <div v-if="scanningFingerprint" class="text-center py-8">
              <div class="mb-6">
                <div 
                  :class="[
                    'mx-auto h-32 w-32 rounded-full flex items-center justify-center mb-4 transition-all duration-300',
                    'bg-gradient-to-br from-red-500 to-pink-600 animate-pulse shadow-lg'
                  ]"
                >
                  <svg class="h-20 w-20 text-white animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"/>
                  </svg>
                </div>
                <div class="space-y-3">
                  <p class="text-xl font-bold text-red-600 animate-pulse">Scanning Fingerprint...</p>
                  <p class="text-sm text-gray-600">👆 Place your finger on the sensor</p>
                  <div class="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <div class="animate-spin h-4 w-4 border-2 border-red-600 border-t-transparent rounded-full"></div>
                    <span>Searching database for matching fingerprint...</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Ready to Scan -->
            <div v-else class="text-center py-8">
              <div class="mb-6">
                <div 
                  :class="[
                    'mx-auto h-32 w-32 rounded-full flex items-center justify-center mb-4 transition-all duration-300',
                    'bg-gradient-to-br from-red-600 to-pink-600 shadow-lg hover:shadow-xl'
                  ]"
                >
                  <svg class="h-20 w-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"/>
                  </svg>
                </div>
                <div class="space-y-2">
                  <p class="text-gray-800 font-semibold text-lg">Ready to Scan</p>
                  <p class="text-sm text-gray-600">Place your finger on the sensor to retrieve your donor information</p>
                </div>
              </div>
              
              <button
                @click="handleDonorAuthentication"
                :disabled="loading || !biometricSupported || !sensorAvailable"
                class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
                <span>Scan Fingerprint to Retrieve Details</span>
              </button>

              <div v-if="errorMessage" class="mt-6 bg-red-50 border-l-4 border-red-400 p-4 rounded">
                <div class="flex">
                  <svg class="h-5 w-5 text-red-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                  </svg>
                  <p class="ml-3 text-sm text-red-700">{{ errorMessage }}</p>
                </div>
              </div>

              <div v-if="successMessage" class="mt-6 bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <div class="flex">
                  <svg class="h-5 w-5 text-green-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <p class="ml-3 text-sm text-green-700">{{ successMessage }}</p>
                </div>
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
const { authState, registerDonor, staffLogin, authenticateDonor } = useAuth()
const { isSupported, checkPlatformAuthenticator, registerBiometric, authenticateBiometric } = useBiometric()
const router = useRouter()

const activeTab = ref<'donor' | 'staff'>('donor')
const donorMode = ref<'register' | 'authenticate'>('register')
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const biometricSupported = ref(false)
const checkingSensor = ref(true)
const sensorAvailable = ref(false)
const scanningFingerprint = ref(false)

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

onMounted(async () => {
  checkingSensor.value = true
  biometricSupported.value = isSupported()
  
  // Check if fingerprint sensor is actually available
  if (biometricSupported.value) {
    sensorAvailable.value = await checkPlatformAuthenticator()
    
    if (sensorAvailable.value) {
      console.log('✓ Fingerprint sensor detected and available')
    } else {
      console.log('✗ No fingerprint sensor detected on this device')
    }
  }
  
  checkingSensor.value = false
})

const handleDonorRegistration = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    // Check sensor availability first
    if (!sensorAvailable.value) {
      errorMessage.value = 'No fingerprint sensor detected. Please use a device with biometric capabilities.'
      loading.value = false
      return
    }

    // Step 1: Capture fingerprint and map to user data
    console.log('Step 1: Capturing fingerprint for user:', donorForm.firstName, donorForm.lastName)
    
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

    console.log('Step 2: Fingerprint captured successfully. Credential ID:', biometricResult.credentialId?.substring(0, 20) + '...')

    // Step 2: Map fingerprint to user data and store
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
      console.log('Step 3: User data successfully mapped to fingerprint')
      successMessage.value = 'Registration successful! Your fingerprint is now linked to your account. Redirecting...'
      setTimeout(() => router.push('/donor-dashboard'), 2000)
    } else {
      errorMessage.value = result.message
    }
  } catch (err: any) {
    errorMessage.value = err.message || 'Registration failed'
    console.error('Registration error:', err)
  } finally {
    loading.value = false
  }
}

const handleDonorAuthentication = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true
  scanningFingerprint.value = true

  try {
    // Check sensor availability first
    if (!sensorAvailable.value) {
      errorMessage.value = 'No fingerprint sensor detected. Please use a device with biometric capabilities.'
      loading.value = false
      scanningFingerprint.value = false
      return
    }

    console.log('🔍 Step 1: Requesting fingerprint scan from device...')
    
    const donors = JSON.parse(localStorage.getItem('donors') || '[]')
    
    if (donors.length === 0) {
      errorMessage.value = 'No registered donors found. Please register first.'
      loading.value = false
      scanningFingerprint.value = false
      return
    }

    console.log(`📊 Step 2: Database has ${donors.length} registered donor(s)`)
    console.log('🔍 Step 3: Triggering fingerprint sensor...')
    console.log('👆 PLACE YOUR FINGER ON THE SENSOR NOW!')

    let authenticated = false
    let authenticatedDonor = null

    // Try to match fingerprint with registered donors
    for (let i = 0; i < donors.length; i++) {
      const donor = donors[i]
      console.log(`🔄 Checking donor ${i + 1}/${donors.length}: ${donor.firstName} ${donor.lastName}`)
      
      try {
        const authResult = await authenticateBiometric(donor.credentialId)
        
        if (authResult.success) {
          authenticated = true
          authenticatedDonor = donor
          console.log('✅ MATCH FOUND!')
          console.log('=' .repeat(50))
          console.log('📋 DONOR INFORMATION RETRIEVED:')
          console.log('=' .repeat(50))
          console.log(`👤 Name: ${donor.firstName} ${donor.lastName}`)
          console.log(`🩸 Blood Type: ${donor.bloodType}`)
          console.log(`📧 Email: ${donor.email}`)
          console.log(`📱 Phone: ${donor.phone}`)
          console.log(`📅 Date of Birth: ${donor.dateOfBirth}`)
          console.log(`🏥 Last Donation: ${donor.lastDonationDate || 'Never'}`)
          console.log(`📊 Total Donations: ${donor.donationHistory.length}`)
          if (donor.medicalNotes) {
            console.log(`⚕️ Medical Notes: ${donor.medicalNotes}`)
          }
          console.log('=' .repeat(50))
          break
        }
      } catch (err) {
        // Continue to next donor if this one doesn't match
        console.log(`❌ Not a match for donor ${i + 1}`)
      }
    }

    scanningFingerprint.value = false

    if (authenticated && authenticatedDonor) {
      // Fetch and display donor details
      console.log('✅ Step 4: Authenticating donor in system...')
      
      const result = authenticateDonor(authenticatedDonor.credentialId)
      
      if (result.success) {
        successMessage.value = `✓ Welcome back, ${authenticatedDonor.firstName} ${authenticatedDonor.lastName}! Your details have been retrieved successfully.`
        console.log('🎉 SUCCESS! Redirecting to dashboard...')
        setTimeout(() => router.push('/donor-dashboard'), 2000)
      } else {
        errorMessage.value = result.message
      }
    } else {
      console.log('❌ Step 4: No matching fingerprint found in database')
      errorMessage.value = '❌ Fingerprint not recognized. This fingerprint is not registered in our system. Please register as a new donor.'
    }
  } catch (err: any) {
    scanningFingerprint.value = false
    errorMessage.value = err.message || 'Authentication failed. Please try again.'
    console.error('❌ Authentication error:', err)
    
    // Handle specific error cases
    if (err.name === 'NotAllowedError') {
      errorMessage.value = 'Fingerprint scan was cancelled or timed out. Please try again.'
    } else if (err.name === 'NotSupportedError') {
      errorMessage.value = 'Fingerprint authentication is not supported on this device.'
    }
  } finally {
    loading.value = false
    scanningFingerprint.value = false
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