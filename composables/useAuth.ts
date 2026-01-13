import type { AuthState } from '~/types'
import type { BloodDonor, StoredDonor, AuthState, DonationRecord, DonationEligibility, StaffUser } from '~/types'

export const useAuth = () => {
  const authState = useState<AuthState>('auth', () => ({
    donor: null,
    isAuthenticated: false,
    staffUser: null,
    isStaff: false,
  }))

  // Initialize auth state from localStorage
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

  // Get all donors from localStorage
  const getDonors = (): StoredDonor[] => {
    if (!process.client) return []
    const donors = localStorage.getItem('donors')
    return donors ? JSON.parse(donors) : []
  }

  // Save donors to localStorage
  const saveDonors = (donors: StoredDonor[]) => {
    if (process.client) {
      localStorage.setItem('donors', JSON.stringify(donors))
    }
  }

  // Get staff users
  const getStaffUsers = (): StaffUser[] => {
    if (!process.client) return []
    const staff = localStorage.getItem('staffUsers')
    if (staff) return JSON.parse(staff)
    
    // Default staff for demo
    const defaultStaff: StaffUser[] = [
      { id: 'staff_1', name: 'Nurse Jane', email: 'nurse@hospital.com', role: 'nurse', password: 'nurse123' },
      { id: 'staff_2', name: 'Dr. Smith', email: 'doctor@hospital.com', role: 'doctor', password: 'doctor123' },
    ]
    localStorage.setItem('staffUsers', JSON.stringify(defaultStaff))
    return defaultStaff
  }

  // Find donor by credential ID
  const findDonorByCredentialId = (credentialId: string): StoredDonor | undefined => {
    const donors = getDonors()
    return donors.find(d => d.credentialId === credentialId)
  }

  // Find donor by email or phone
  const findDonorByContact = (email: string, phone: string): StoredDonor | undefined => {
    const donors = getDonors()
    return donors.find(d => d.email === email || d.phone === phone)
  }

  // Check donation eligibility (3 months = 90 days)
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

  // Register new donor
  const registerDonor = (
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
  ): { success: boolean; message: string; donor?: BloodDonor } => {
    const donors = getDonors()
    
    // Check if email or phone already exists
    const existingDonor = findDonorByContact(email, phone)
    if (existingDonor) {
      return { success: false, message: 'Email or phone number already registered' }
    }

    // Check if credential ID already exists
    if (donors.some(d => d.credentialId === credentialId)) {
      return { success: false, message: 'This fingerprint is already registered' }
    }

    const newDonor: StoredDonor = {
      id: `donor_${Date.now()}`,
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
      registrationDate: new Date().toISOString(),
      lastDonationDate: null,
      donationHistory: [],
      medicalNotes,
    }

    donors.push(newDonor)
    saveDonors(donors)

    return { success: true, message: 'Donor registered successfully', donor: newDonor }
  }

  // Staff login
  const staffLogin = (email: string, password: string): { success: boolean; message: string; staff?: StaffUser } => {
    const staff = getStaffUsers()
    const user = staff.find(s => s.email === email && s.password === password)
    
    if (!user) {
      return { success: false, message: 'Invalid credentials' }
    }

    authState.value.staffUser = user
    authState.value.isStaff = true
    
    if (process.client) {
      localStorage.setItem('currentStaff', JSON.stringify(user))
    }

    return { success: true, message: 'Login successful', staff: user }
  }

  // Authenticate donor with biometric
  const authenticateDonor = (credentialId: string): { success: boolean; message: string; donor?: BloodDonor; eligibility?: DonationEligibility } => {
    const donor = findDonorByCredentialId(credentialId)
    
    if (!donor) {
      return { success: false, message: 'Fingerprint not registered. Please register as a new donor.' }
    }

    // Check eligibility
    const eligibility = checkDonationEligibility(donor)

    authState.value.donor = donor
    authState.value.isAuthenticated = true
    
    if (process.client) {
      localStorage.setItem('currentDonor', JSON.stringify(donor))
    }

    return { 
      success: true, 
      message: 'Donor authenticated successfully', 
      donor, 
      eligibility 
    }
  }

  // Record donation
  const recordDonation = (
    donorId: string,
    quantity: string,
    location: string,
    staffId: string,
    notes?: string
  ): { success: boolean; message: string } => {
    const donors = getDonors()
    const donorIndex = donors.findIndex(d => d.id === donorId)
    
    if (donorIndex === -1) {
      return { success: false, message: 'Donor not found' }
    }

    const donor = donors[donorIndex]
    
    // Check eligibility
    const eligibility = checkDonationEligibility(donor)
    if (!eligibility.eligible) {
      return { success: false, message: eligibility.reason || 'Donor not eligible' }
    }

    const donationRecord: DonationRecord = {
      id: `donation_${Date.now()}`,
      donationDate: new Date().toISOString(),
      bloodType: donor.bloodType,
      quantity,
      location,
      staffId,
      notes,
    }

    donor.donationHistory.push(donationRecord)
    donor.lastDonationDate = donationRecord.donationDate

    donors[donorIndex] = donor
    saveDonors(donors)

    // Update current donor in state
    if (authState.value.donor?.id === donorId) {
      authState.value.donor = donor
      if (process.client) {
        localStorage.setItem('currentDonor', JSON.stringify(donor))
      }
    }

    return { success: true, message: 'Donation recorded successfully' }
  }

  // Logout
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
    findDonorByCredentialId,
    findDonorByContact,
    checkDonationEligibility,
    registerDonor,
    staffLogin,
    authenticateDonor,
    recordDonation,
    logout,
  }
}