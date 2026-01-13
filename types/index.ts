export interface BloodDonor {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  bloodType: string
  gender: string
  address: string
  credentialId: string // Biometric credential ID
  publicKey: string // Public key for verification
  registrationDate: string
  lastDonationDate: string | null
  donationHistory: DonationRecord[]
  medicalNotes?: string
}

export interface DonationRecord {
  id: string
  donationDate: string
  bloodType: string
  quantity: string // in ml
  location: string
  staffId: string
  notes?: string
}

export interface StoredDonor extends BloodDonor {
  // No password needed for donors - biometric only
}

export interface AuthState {
  donor: BloodDonor | null
  isAuthenticated: boolean
  staffUser: StaffUser | null
  isStaff: boolean
}

export interface StaffUser {
  id: string
  name: string
  email: string
  role: 'nurse' | 'doctor' | 'admin'
  password: string
}

export interface DonationEligibility {
  eligible: boolean
  reason?: string
  daysSinceLastDonation?: number
  nextEligibleDate?: string
}

export interface BiometricCredential {
  id: string
  rawId: ArrayBuffer
  response: {
    clientDataJSON: ArrayBuffer
    attestationObject: ArrayBuffer
  }
  type: string
}