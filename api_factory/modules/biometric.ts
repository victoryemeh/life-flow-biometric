import { GATEWAY_ENDPOINT } from '../axios.config'

export interface RegistrationChallengePayload {
    userId: string
    userName: string
    userEmail: string
}

export interface RegistrationChallengeResponse {
    challenge: string
    userId: string
    rpId: string
    excludeCredentials: Array<{
        id: string
        type: string
    }>
}

export interface VerifyRegistrationPayload {
    userId: string
    credentialId: string
    publicKey: string
    attestationObject: string
    clientDataJSON: string
    challenge: string
}

export interface VerifyRegistrationResponse {
    success: boolean
    message?: string
}

export interface AuthenticationChallengeResponse {
    challenge: string
    challengeId: string
    rpId: string
}

export interface VerifyAuthenticationPayload {
    credentialId: string
    authenticatorData: string
    clientDataJSON: string
    signature: string
    challenge: string
}

export interface VerifyAuthenticationResponse {
    success: boolean
    message?: string
    donor?: any
}

export interface AllCredentialsResponse {
    credentials: Array<{ credentialId: string }>
    challenge: string
    challengeId: string
    rpId: string
}

export const biometric_api = {
    // Get registration challenge
    $_get_registration_challenge: (payload: RegistrationChallengePayload) => {
        return GATEWAY_ENDPOINT.post('/api/biometric/registration-challenge', payload)
    },

    // Verify registration
    $_verify_registration: (payload: VerifyRegistrationPayload) => {
        return GATEWAY_ENDPOINT.post('/api/biometric/verify-registration', payload)
    },

    // Get authentication challenge
    $_get_authentication_challenge: () => {
        return GATEWAY_ENDPOINT.post('/api/biometric/authentication-challenge')
    },

    // Verify authentication
    $_verify_authentication: (payload: VerifyAuthenticationPayload) => {
        return GATEWAY_ENDPOINT.post('/biometric/verify-authentication', payload)
    },

    // Get all credentials
    $_get_all_credentials: () => {
        return GATEWAY_ENDPOINT.get('/biometric/get-all-credentials')
    },
}