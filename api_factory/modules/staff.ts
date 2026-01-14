import { GATEWAY_ENDPOINT } from '../axios.config'

export interface Staff {
    id: string
    name: string
    email: string
    role: string
}

export interface StaffLoginPayload {
    email: string
    password: string
}

export interface StaffLoginResponse {
    success: boolean
    message: string
    staff?: Staff
}

export const staff_api = {
    // Staff login
    $_staff_login: (payload: StaffLoginPayload) => {
        return GATEWAY_ENDPOINT.post('/staff/login', payload)
    },
}