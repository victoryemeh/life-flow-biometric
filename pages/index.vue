<template>
  <div class="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
    <!-- Desktop Layout -->
    <div class="hidden lg:flex h-screen overflow-hidden">
      <!-- Left Side - Fixed Carousel & Testimonials -->
      <div class="w-1/2 bg-gradient-to-br from-red-600 to-red-800 relative overflow-hidden flex flex-col">
        <!-- Background Pattern -->
        <div class="absolute inset-0 opacity-10">
          <div class="absolute inset-0" style="background-image: url('https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=800&q=80'); background-size: cover; background-position: center;"></div>
        </div>

        <!-- Logo & Title -->
        <div class="relative z-10 p-8">
          <div class="flex items-center gap-3 mb-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center">
              <svg class="h-7 w-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h1 class="text-3xl font-bold text-white">LifeFlow</h1>
          </div>
          <p class="text-red-100 text-sm ml-15">Biometric Blood Bank System</p>
        </div>

        <!-- Carousel -->
        <div class="flex-1 relative z-10 px-8 pb-8">
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 h-full flex flex-col justify-center">
            <div class="relative h-64 mb-8 rounded-xl overflow-hidden shadow-2xl">
              <transition name="fade" mode="out-in">
                <img 
                  :key="currentSlide"
                  :src="carouselImages[currentSlide]" 
                  :alt="`Slide ${currentSlide + 1}`"
                  class="w-full h-full object-cover"
                />
              </transition>
              
              <!-- Carousel Dots -->
              <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <button 
                  v-for="(img, idx) in carouselImages" 
                  :key="idx"
                  @click="currentSlide = idx"
                  :class="[
                    'h-2 rounded-full transition-all',
                    currentSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/50'
                  ]"
                ></button>
              </div>
            </div>

            <div class="text-center">
              <h2 class="text-xl font-bold text-white mb-4">{{ carouselContent[currentSlide].title }}</h2>
              <p class="text-red-100 text-sm">{{ carouselContent[currentSlide].description }}</p>
            </div>
          </div>
        </div>

        <!-- Testimonials -->
        <div class="relative z-10 px-8 pb-8">
          <div class="bg-white rounded-2xl p-6 shadow-2xl">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg class="h-5 w-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              What Donors Say
            </h3>
            
            <transition name="slide" mode="out-in">
              <div :key="currentTestimonial" class="space-y-3">
                <p class="text-gray-700 italic">"{{ testimonials[currentTestimonial].text }}"</p>
                <div class="flex items-center gap-3">
                  <img 
                    :src="testimonials[currentTestimonial].avatar" 
                    alt="Avatar"
                    class="w-12 h-12 rounded-full object-cover border-2 border-red-200"
                  />
                  <div>
                    <p class="font-semibold text-gray-900">{{ testimonials[currentTestimonial].name }}</p>
                    <p class="text-sm text-gray-600">{{ testimonials[currentTestimonial].role }}</p>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Right Side - Scrollable Form -->
      <div class="w-1/2 overflow-y-auto bg-gray-50">
        <div class="p-12">
          <!-- Tab Selection -->
          <div class="bg-white shadow-lg rounded-2xl mb-8 overflow-hidden">
            <div class="flex">
              <button
                @click="activeTab = 'donor'"
                :class="[
                  'w-1/2 py-4 px-6 text-center font-semibold text-base transition-all',
                  activeTab === 'donor'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                ]"
              >
                🩸 Blood Donor
              </button>
              <button
                @click="activeTab = 'staff'"
                :class="[
                  'w-1/2 py-4 px-6 text-center font-semibold text-base transition-all',
                  activeTab === 'staff'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                ]"
              >
                👨‍⚕️ Hospital Staff
              </button>
            </div>
          </div>

          <!-- Donor Section -->
          <div v-if="activeTab === 'donor'" class="space-y-6">
            <!-- Browser Support Warning -->
            <div v-if="!biometricSupported" class="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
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
            <div class="bg-white shadow-lg rounded-2xl p-8">
              <div class="flex justify-center gap-4 mb-8">
                <button
                  @click="donorMode = 'register'"
                  :class="[
                    'px-8 py-3 text-sm rounded-xl font-semibold transition-all transform hover:scale-105',
                    donorMode === 'register'
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  ]"
                >
                  ✨ New Registration
                </button>
                <button
                  @click="donorMode = 'authenticate'"
                  :class="[
                    'px-8 py-3 text-sm rounded-xl font-semibold transition-all transform hover:scale-105',
                    donorMode === 'authenticate'
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  ]"
                >
                  🔐 Returning Donor
                </button>
              </div>

              <!-- Registration Form -->
              <div v-if="donorMode === 'register'">
                <h3 class="text-base font-bold text-gray-900 mb-6">Register as Blood Donor</h3>
                <form @submit.prevent="handleDonorRegistration" class="space-y-5">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <UiAnimatedInput
                        v-model="donorForm.firstName"
                        label="First Name"
                        type="text"
                        required
                      />
                    </div>
                    <div>
                      <UiAnimatedInput
                        v-model="donorForm.lastName"
                        type="text"
                        label="Last Name"
                        required
                      />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <UiAnimatedInput
                        v-model="donorForm.email"
                        type="email"
                        label="Email"
                        required
                        
                      />
                    </div>
                    <div>
                      <UiAnimatedInput
                        v-model="donorForm.phone"
                        type="tel"
                        required
                        label="Phone"
                        
                      />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <UiAnimatedInput
                        v-model="donorForm.dateOfBirth"
                        type="date"
                        label="Date of Birth"
                        required
                        
                      />
                    </div>
                    <div>
                      <UiSelectInput :options="['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']" v-model="donorForm.bloodType" required label="Blood Type" />
                    </div>
                    <div>
                      <UiSelectInput :options="['Male', 'Female', 'Other']" v-model="donorForm.gender" required label="Gender" />

                    </div>
                  </div>

                  <div>
                    <UiAnimatedInput
                      v-model="donorForm.address"
                      type="textarea"
                      label="Address"
                      required
                      :rows="2"
                      :cols="4"
                    />
                  </div>

                  <div>
                    <UiAnimatedInput
                      v-model="donorForm.medicalNotes"
                      type="textarea"
                      label="Medical Notes (Optional)"
                      :rows="2"
                      :cols="4"
                      
                    />
                  </div>

                  <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                    <p class="text-sm text-red-700">{{ errorMessage }}</p>
                  </div>

                  <div v-if="successMessage" class="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
                    <p class="text-sm text-green-700">{{ successMessage }}</p>
                  </div>

                  <button
                    type="submit"
                    :disabled="loading || !biometricSupported"
                    class="w-full flex justify-center items-center text-sm gap-3 py-3 px-6 border border-transparent rounded-xl shadow-lg font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition transform hover:scale-105"
                  >
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                    </svg>
                    {{ loading ? 'Processing...' : 'Register with Fingerprint' }}
                  </button>
                </form>
              </div>

              <!-- Authentication -->
              <div v-else>
                <h3 class="text-lg font-bold text-gray-900 mb-6 text-center">Authenticate Returning Donor</h3>
                <div class="text-center py-12">
                  <div class="mb-8">
                    <div class="mx-auto h-32 w-32 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mb-6 animate-pulse">
                      <svg class="h-20 w-20 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                      </svg>
                    </div>
                    <p class="text-gray-600 text-lg mb-8">Place your finger on the scanner to authenticate and check donation eligibility</p>
                  </div>
                  
                  <button
                    @click="handleDonorAuthentication"
                    :disabled="loading || !biometricSupported"
                    class="inline-flex items-center gap-4 px-10 py-5 border-2 border-red-600 rounded-xl text-lg font-semibold text-red-600 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition transform hover:scale-105 shadow-lg"
                  >
                    <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                    </svg>
                    {{ loading ? 'Scanning...' : 'Scan Fingerprint' }}
                  </button>

                  <div v-if="errorMessage" class="mt-8 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                    <p class="text-sm text-red-700">{{ errorMessage }}</p>
                  </div>

                  <div v-if="successMessage" class="mt-8 bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
                    <p class="text-sm text-green-700">{{ successMessage }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Info Box -->
            <div class="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-6">
              <h3 class="text-sm font-bold text-blue-800 mb-3 flex items-center gap-2">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                </svg>
                Important Information
              </h3>
              <ul class="text-sm text-blue-700 space-y-2">
                <li class="flex items-start gap-2">
                  <span class="text-blue-500 mt-1">•</span>
                  <span>Blood donation must be at least 90 days (3 months) apart</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-blue-500 mt-1">•</span>
                  <span>Fingerprint authentication prevents identity fraud</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-blue-500 mt-1">•</span>
                  <span>System automatically flags donors attempting premature donations</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-blue-500 mt-1">•</span>
                  <span>All biometric data is encrypted and stored securely</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Staff Section -->
          <div v-else class="bg-white shadow-lg rounded-2xl p-8">
            <div class="max-w-md mx-auto">
              <div class="text-center mb-8">
                <div class="mx-auto h-20 w-20 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mb-4">
                  <svg class="h-12 w-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">Hospital Staff Login</h3>
                <p class="text-gray-600">Access the staff dashboard</p>
              </div>

              <form @submit.prevent="handleStaffLogin" class="space-y-5">
                <div>
                  <UiAnimatedInput
                    v-model="staffForm.email"
                    type="email"
                    label="Email"
                    required
                    
                  />
                </div>
                <div>
                  <UiAnimatedInput
                    v-model="staffForm.password"
                    type="password"
                    label="Password"
                    required
                    
                  />
                </div>

                <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                  <p class="text-sm text-red-700">{{ errorMessage }}</p>
                </div>

                <button
                  type="submit"
                  :disabled="loading"
                  class="w-full py-3 px-6 text-sm border border-transparent rounded-xl shadow-lg font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition transform hover:scale-105"
                >
                  {{ loading ? 'Logging in...' : 'Login to Dashboard' }}
                </button>

                <div class="bg-gray-50 rounded-lg p-4 mt-6">
                  <p class="text-xs text-gray-600 text-center font-semibold mb-2">Demo Credentials:</p>
                  <p class="text-xs text-gray-500 text-center">nurse@hospital.com / nurse123</p>
                  <p class="text-xs text-gray-500 text-center">doctor@hospital.com / doctor123</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Layout -->
    <div class="lg:hidden min-h-screen">
      <!-- Mobile Header -->
      <div class="bg-gradient-to-r hidden lg:block from-red-600 to-red-800 p-6 text-white">
        <div class="flex items-center gap-3 mb-2">
          <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center">
            <svg class="h-7 w-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-bold">LifeFlow</h1>
            <p class="text-red-100 text-sm">Biometric Blood Bank</p>
          </div>
        </div>
      </div>

      <!-- Mobile Carousel -->
      <div class="bg-white hidden lg:block p-4">
        <div class="relative h-48 rounded-xl overflow-hidden mb-4 shadow-lg">
          <transition name="fade" mode="out-in">
            <img 
              :key="currentSlide"
              :src="carouselImages[currentSlide]" 
              :alt="`Slide ${currentSlide + 1}`"
              class="w-full h-full object-cover"
            />
          </transition>
          
          <div class="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
            <button 
              v-for="(img, idx) in carouselImages" 
              :key="idx"
              @click="currentSlide = idx"
              :class="[
                'h-2 rounded-full transition-all',
                currentSlide === idx ? 'w-6 bg-white' : 'w-2 bg-white/50'
              ]"
            ></button>
          </div>
        </div>
        <h3 class="text-lg font-bold text-gray-900 text-center mb-2">{{ carouselContent[currentSlide].title }}</h3>
        <p class="text-sm text-gray-600 text-center">{{ carouselContent[currentSlide].description }}</p>
      </div>

      <!-- Mobile Content -->
      <div class="p-4">
        <!-- Tab Selection -->
        <div class="bg-white shadow-lg rounded-2xl mb-6 overflow-hidden">
          <div class="flex">
            <button
              @click="activeTab = 'donor'"
              :class="[
                'w-1/2 py-3 px-4 text-center font-semibold text-sm transition-all',
                activeTab === 'donor'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-600'
              ]"
            >
              🩸 Donor
            </button>
            <button
              @click="activeTab = 'staff'"
              :class="[
                'w-1/2 py-3 px-4 text-center font-semibold text-sm transition-all',
                activeTab === 'staff'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-600'
              ]"
            >
              👨‍⚕️ Staff
            </button>
          </div>
        </div>

        <!-- Mobile Donor Section -->
        <div v-if="activeTab === 'donor'">
          <div v-if="!biometricSupported" class="bg-red-50 border-l-4 border-red-400 p-3 rounded-lg mb-4">
            <p class="text-xs text-red-700">Biometric authentication not supported on this device.</p>
          </div>

          <div class="bg-white shadow-lg rounded-2xl p-6 mb-4">
            <div class="flex gap-2 mb-6">
              <button
                @click="donorMode = 'register'"
                :class="[
                  'flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all',
                  donorMode === 'register'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                ]"
              >
                Register
              </button>
              <button
                @click="donorMode = 'authenticate'"
                :class="[
                  'flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all',
                  donorMode === 'authenticate'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                ]"
              >
                Authenticate
              </button>
            </div>

            <div v-if="donorMode === 'register'">
              <h3 class="text-lg font-bold text-gray-900 mb-4">New Donor Registration</h3>
              <form @submit.prevent="handleDonorRegistration" class="space-y-4">
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <UiAnimatedInput label="First Name" v-model="donorForm.firstName" type="text"  />
                  </div>
                  <div>
                    <UiAnimatedInput label="Last Name" v-model="donorForm.lastName" type="text"  />
                  </div>
                </div>

                <div>
                  <UiAnimatedInput label="Email" v-model="donorForm.email" type="email"  />
                </div>

                <div>
                  <UiAnimatedInput label="Phone" v-model="donorForm.phone" type="tel"  />
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <UiAnimatedInput v-model="donorForm.dateOfBirth" type="date" label="Date of Birth"  />
                  </div>
                  <div>
                    <UiSelectInput :options="['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']" v-model="donorForm.bloodType" label="Blood Type" />
                  </div>
            </div>

                <div>
                  <UiSelectInput :options="['Male', 'Female', 'Other']" v-model="donorForm.gender" label="Gender" />

                </div>

                <div>
                  <UiAnimatedInput v-model="donorForm.address" type="textarea" label="Address" required :rows="2" :cols="4" />
                </div>

                <div>
                  <UiAnimatedInput v-model="donorForm.medicalNotes" type="textarea" label="Medical Notes (Optional)" :rows="2" :cols="4"  />
                </div>

                <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-3 rounded-lg">
                  <p class="text-xs text-red-700">{{ errorMessage }}</p>
                </div>

                <div v-if="successMessage" class="bg-green-50 border-l-4 border-green-400 p-3 rounded-lg">
                  <p class="text-xs text-green-700">{{ successMessage }}</p>
                </div>

                <button type="submit" :disabled="loading || !biometricSupported" class="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50">
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                  {{ loading ? 'Processing...' : 'Register' }}
                </button>
              </form>
            </div>

            <div v-else>
              <h3 class="text-lg font-bold text-gray-900 mb-6 text-center">Authenticate Donor</h3>
              <div class="text-center py-8">
                <div class="mx-auto h-24 w-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
                  <svg class="h-16 w-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                </div>
                <p class="text-gray-600 text-sm mb-6">Scan fingerprint to authenticate</p>
                <button @click="handleDonorAuthentication" :disabled="loading || !biometricSupported" class="inline-flex items-center gap-3 px-8 py-3 border-2 border-red-600 rounded-lg font-semibold text-red-600 bg-white hover:bg-red-50 disabled:opacity-50">
                  <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                  {{ loading ? 'Scanning...' : 'Scan' }}
                </button>

                <div v-if="errorMessage" class="mt-6 bg-red-50 border-l-4 border-red-400 p-3 rounded-lg">
                  <p class="text-xs text-red-700">{{ errorMessage }}</p>
                </div>

                <div v-if="successMessage" class="mt-6 bg-green-50 border-l-4 border-green-400 p-3 rounded-lg">
                  <p class="text-xs text-green-700">{{ successMessage }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-4 mb-4">
            <h3 class="text-xs font-bold text-blue-800 mb-2">Important:</h3>
            <ul class="text-xs text-blue-700 space-y-1">
              <li>• 90-day minimum between donations</li>
              <li>• Biometric authentication prevents fraud</li>
              <li>• All data is securely encrypted</li>
            </ul>
          </div>

          <div class="bg-white rounded-2xl p-4 shadow-lg">
            <h3 class="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <svg class="h-4 w-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Testimonials
            </h3>
            <transition name="slide" mode="out-in">
              <div :key="currentTestimonial" class="space-y-2">
                <p class="text-gray-700 text-xs italic">"{{ testimonials[currentTestimonial].text }}"</p>
                <div class="flex items-center gap-2">
                  <img :src="testimonials[currentTestimonial].avatar" alt="Avatar" class="w-10 h-10 rounded-full object-cover border-2 border-red-200" />
                  <div>
                    <p class="font-semibold text-gray-900 text-xs">{{ testimonials[currentTestimonial].name }}</p>
                    <p class="text-xs text-gray-600">{{ testimonials[currentTestimonial].role }}</p>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- Mobile Staff Section -->
        <div v-else class="bg-white shadow-lg rounded-2xl p-6">
          <div class="text-center mb-6">
            <div class="mx-auto h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mb-3">
              <svg class="h-10 w-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-gray-900 mb-1">Hospital Staff Login</h3>
            <p class="text-sm text-gray-600">Access staff dashboard</p>
          </div>

          <form @submit.prevent="handleStaffLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Email</label>
              <UiAnimatedInput v-model="staffForm.email" type="email" label="Email" required  />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Password</label>
              <UiAnimatedInput v-model="staffForm.password" type="password" label="" required  />
            </div>

            <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-3 rounded-lg">
              <p class="text-xs text-red-700">{{ errorMessage }}</p>
            </div>

            <button type="submit" :disabled="loading" class="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50">
              {{ loading ? 'Logging in...' : 'Login' }}
            </button>

            <div class="bg-gray-50 rounded-lg p-3 mt-4">
              <p class="text-xs text-gray-600 text-center font-semibold mb-1">Demo Credentials:</p>
              <p class="text-xs text-gray-500 text-center">nurse@hospital.com / nurse123</p>
              <p class="text-xs text-gray-500 text-center">doctor@hospital.com / doctor123</p>
            </div>
          </form>
        </div>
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
const currentSlide = ref(0)
const currentTestimonial = ref(0)

const carouselImages = [
  'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=800&q=80',
  'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80',
  'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&q=80',
  'https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?w=800&q=80'
]

const carouselContent = [
  { title: 'Save Lives Today', description: 'Every donation can save up to three lives' },
  { title: 'Secure & Fast', description: 'Biometric authentication ensures your safety' },
  { title: 'Track Your Impact', description: 'Monitor your donation history and eligibility' },
  { title: 'Join Our Community', description: 'Be part of thousands of life-saving heroes' }
]

const testimonials = [
  {
    text: 'The biometric system made registration so easy and secure. I feel confident knowing my information is protected.',
    name: 'Sarah Johnson',
    role: 'Regular Donor',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    text: 'I\'ve been donating for 5 years. This new system makes check-in seamless. No more paperwork hassle!',
    name: 'Michael Chen',
    role: 'Platinum Donor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    text: 'As a first-time donor, I was nervous, but the staff and technology made it comfortable and quick.',
    name: 'Aisha Adeyemi',
    role: 'New Donor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80'
  }
]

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

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>