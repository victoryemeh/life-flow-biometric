import { GATEWAY_ENDPOINT } from '../axios.config'

export interface Donation {
    id: string
    donorId: string
    donationDate: string
    bloodType: string
    quantity: string
    location: string
    staffId: string
    notes?: string
}

export interface RecordDonationPayload {
    donorId: string
    quantity: string
    location: string
    staffId: string
    notes?: string
}

export interface RecordDonationResponse {
    success: boolean
    message: string
    donor?: any
}

export const donations_api = {
    // Record donation
    $_record_donation: (payload: RecordDonationPayload) => {
        return GATEWAY_ENDPOINT.post('/api/donations/record', payload)
    },

    // Get all donations
    $_get_all_donations: () => {
        return GATEWAY_ENDPOINT.get('/api/donations')
    },
}