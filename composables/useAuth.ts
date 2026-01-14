// composables/useAuth.ts
import type { AuthState, BloodDonor, DonationEligibility, StaffUser } from '~/types'

export const useAuth = () => {
  const config = useRuntimeConfig()
  const API_URL = config.public.apiBase || 'http://localhost:3001/api'

  const authState = useState<AuthState>('auth', () => ({
    donor: null,
    isAuthenticated: false,
    staffUser: null,
    isStaff: false,
  }))

  const initAuth = () => {
    if (process.client) {
      const storedDonor = localStorage.getItem('currentDonor')
      if (storedDonor) {
        authState.value.donor = JSON.parse(storedDonor)
        authState.value.isAuthenticated = true
      }

      const storedStaff = localStorage.getItem('currentStaff')
      if (storedStaff) {
        authState.value.staffUser = JSON.parse(storedStaff)
        authState.value.isStaff = true
      }
    }
  }

  const checkDonationEligibility = (donor: BloodDonor): DonationEligibility => {
    if (!donor.lastDonationDate) {
      return { eligible: true }
    }

    const lastDonation = new Date(donor.lastDonationDate)
    const today = new Date()
    const daysSinceLastDonation = Math.floor((today.getTime() - lastDonation.getTime()) / (1000 * 60 * 60 * 24))
    
    const requiredDays = 90 // 3 months
    
    if (daysSinceLastDonation >= requiredDays) {
      return { eligible: true, daysSinceLastDonation }
    } else {
      const daysRemaining = requiredDays - daysSinceLastDonation
      const nextEligibleDate = new Date(lastDonation)
      nextEligibleDate.setDate(nextEligibleDate.getDate() + requiredDays)
      
      return {
        eligible: false,
        reason: `You must wait ${daysRemaining} more days before donating again. Last donation was ${daysSinceLastDonation} days ago.`,
        daysSinceLastDonation,
        nextEligibleDate: nextEligibleDate.toISOString(),
      }
    }
  }

  const registerDonor = async (
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    dateOfBirth: string,
    bloodType: string,
    gender: string,
    address: string,
    credentialId: string,
    publicKey: string,
    medicalNotes?: string
  ): Promise<{ success: boolean; message: string; donor?: BloodDonor }> => {
    try {
      const response: any = await $fetch(`${API_URL}/donors/register`, {
        method: 'POST',
        body: {
          firstName,
          lastName,
          email,
          phone,
          dateOfBirth,
          bloodType,
          gender,
          address,
          credentialId,
          publicKey,
          medicalNotes,
        }
      })

      if (response.success) {
        return { success: true, message: 'Donor registered successfully', donor: response.donor }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.data?.message || 'Registration failed' }
    }
  }

  const staffLogin = async (email: string, password: string): Promise<{ success: boolean; message: string; staff?: StaffUser }> => {
    try {
      const response: any = await $fetch(`${API_URL}/staff/login`, {
        method: 'POST',
        body: { email, password }
      })

      if (response.success) {
        authState.value.staffUser = response.staff
        authState.value.isStaff = true
        
        if (process.client) {
          localStorage.setItem('currentStaff', JSON.stringify(response.staff))
        }

        return { success: true, message: 'Login successful', staff: response.staff }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.data?.message || 'Login failed' }
    }
  }

  const authenticateDonor = (donor: BloodDonor): { success: boolean; message: string; eligibility?: DonationEligibility } => {
    const eligibility = checkDonationEligibility(donor)

    authState.value.donor = donor
    authState.value.isAuthenticated = true
    
    if (process.client) {
      localStorage.setItem('currentDonor', JSON.stringify(donor))
    }

    return { 
      success: true, 
      message: 'Donor authenticated successfully', 
      eligibility 
    }
  }

  const recordDonation = async (
    donorId: string,
    quantity: string,
    location: string,
    staffId: string,
    notes?: string
  ): Promise<{ success: boolean; message: string }> => {
    try {
      const response: any = await $fetch(`${API_URL}/donations/record`, {
        method: 'POST',
        body: {
          donorId,
          quantity,
          location,
          staffId,
          notes,
        }
      })

      if (response.success) {
        // Update local state if current donor
        if (authState.value.donor?.id === donorId) {
          authState.value.donor = response.donor
          if (process.client) {
            localStorage.setItem('currentDonor', JSON.stringify(response.donor))
          }
        }
        return { success: true, message: 'Donation recorded successfully' }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.data?.message || 'Failed to record donation' }
    }
  }

  const logout = () => {
    authState.value.donor = null
    authState.value.isAuthenticated = false
    authState.value.staffUser = null
    authState.value.isStaff = false
    
    if (process.client) {
      localStorage.removeItem('currentDonor')
      localStorage.removeItem('currentStaff')
    }
  }

  return {
    authState,
    initAuth,
    checkDonationEligibility,
    registerDonor,
    staffLogin,
    authenticateDonor,
    recordDonation,
    logout,
  }
}