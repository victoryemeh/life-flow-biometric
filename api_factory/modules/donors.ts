import { GATEWAY_ENDPOINT } from '../axios.config'

export interface Donor {
    id: string
    firstName: string
    lastName: string
    email: string
    phone: string
    dateOfBirth: string
    bloodType: string
    gender: string
    address: string
    credentialId: string
    registrationDate: string
    lastDonationDate: string | null
    donationHistory: string[]
    medicalNotes?: string
}

export interface RegisterDonorPayload {
    firstName: string
    lastName: string
    email: string
    phone: string
    dateOfBirth: string
    bloodType: string
    gender: string
    address: string
    credentialId: string
    publicKey: string
    medicalNotes?: string
}

export interface RegisterDonorResponse {
    success: boolean
    message: string
    donor?: Donor
}

export const donors_api = {
    // Register new donor
    $_register_donor: (payload: RegisterDonorPayload) => {
        return GATEWAY_ENDPOINT.post('/api/donors/register', payload)
    },

    // Get all donors
    $_get_all_donors: () => {
        return GATEWAY_ENDPOINT.get('/api/donors')
    },

    // Get donor by ID
    $_get_donor_by_id: (id: string) => {
        return GATEWAY_ENDPOINT.get(`/api/donors/${id}`)
    },
}