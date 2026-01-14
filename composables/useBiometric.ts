

// export const useBiometric = () => {
//   // Check if WebAuthn is supported
//   const isSupported = (): boolean => {
//     if (!process.client) return false
//     return !!(navigator.credentials && window.PublicKeyCredential)
//   }

//   // Check if platform authenticator (fingerprint/biometric) is available
//   const checkPlatformAuthenticator = async (): Promise<boolean> => {
//     if (!process.client || !isSupported()) return false
    
//     try {
//       const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
//       return available
//     } catch (error) {
//       console.error('Error checking platform authenticator:', error)
//       return false
//     }
//   }

//   // Convert ArrayBuffer to Base64
//   const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
//     const bytes = new Uint8Array(buffer)
//     let binary = ''
//     for (let i = 0; i < bytes.byteLength; i++) {
//       binary += String.fromCharCode(bytes[i])
//     }
//     return btoa(binary)
//   }

//   // Convert Base64 to ArrayBuffer
//   const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
//     const binary = atob(base64)
//     const bytes = new Uint8Array(binary.length)
//     for (let i = 0; i < binary.length; i++) {
//       bytes[i] = binary.charCodeAt(i)
//     }
//     return bytes.buffer
//   }

//   // Generate random challenge
//   const generateChallenge = (): Uint8Array => {
//     const challenge = new Uint8Array(32)
//     crypto.getRandomValues(challenge)
//     return challenge
//   }

//   // Register biometric credential (for signup)
//   const registerBiometric = async (
//     userId: string,
//     userName: string,
//     userEmail: string
//   ): Promise<{ success: boolean; credentialId?: string; publicKey?: string; error?: string }> => {
//     try {
//       if (!isSupported()) {
//         return { 
//           success: false, 
//           error: 'Biometric authentication is not supported on this device/browser' 
//         }
//       }

//       const challenge = generateChallenge()

//       const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
//         challenge,
//         rp: {
//           name: 'Blood Bank Fingerprint Auth',
//           id: window.location.hostname,
//         },
//         user: {
//           id: new TextEncoder().encode(userId),
//           name: userEmail,
//           displayName: userName,
//         },
//         pubKeyCredParams: [
//           { alg: -7, type: 'public-key' },  // ES256
//           { alg: -257, type: 'public-key' }, // RS256
//         ],
//         authenticatorSelection: {
//           // Allow both platform and cross-platform authenticators
//           // This enables multiple users to register different fingerprints
//           userVerification: 'required',
//           requireResidentKey: false,
//           residentKey: 'discouraged', // Don't store credentials on the authenticator
//         },
//         timeout: 60000,
//         attestation: 'none',
//         // Exclude already registered credentials to prevent duplicate registrations
//         excludeCredentials: [],
//       }

//       const credential = await navigator.credentials.create({
//         publicKey: publicKeyCredentialCreationOptions,
//       }) as PublicKeyCredential

//       if (!credential) {
//         return { success: false, error: 'Failed to create credential' }
//       }

//       const response = credential.response as AuthenticatorAttestationResponse
//       const credentialId = arrayBufferToBase64(credential.rawId)
//       const publicKey = arrayBufferToBase64(response.getPublicKey()!)

//       return {
//         success: true,
//         credentialId,
//         publicKey,
//       }
//     } catch (error: any) {
//       console.error('Biometric registration error:', error)
//       return {
//         success: false,
//         error: error.message || 'Failed to register biometric',
//       }
//     }
//   }

//   // Authenticate with biometric (for login)
//   const authenticateBiometric = async (
//     credentialId: string
//   ): Promise<{ success: boolean; credentialId?: string; error?: string }> => {
//     try {
//       if (!isSupported()) {
//         return {
//           success: false,
//           error: 'Biometric authentication is not supported on this device/browser',
//         }
//       }

//       const challenge = generateChallenge()
//       const credentialIdBuffer = base64ToArrayBuffer(credentialId)

//       const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
//         challenge,
//         allowCredentials: [
//           {
//             id: credentialIdBuffer,
//             type: 'public-key',
//             // Remove transports restriction to allow any authenticator
//           },
//         ],
//         timeout: 60000,
//         userVerification: 'required',
//       }

//       const assertion = await navigator.credentials.get({
//         publicKey: publicKeyCredentialRequestOptions,
//       }) as PublicKeyCredential

//       if (!assertion) {
//         return { success: false, error: 'Authentication failed' }
//       }

//       const authenticatedCredentialId = arrayBufferToBase64(assertion.rawId)

//       return {
//         success: true,
//         credentialId: authenticatedCredentialId,
//       }
//     } catch (error: any) {
//       console.error('Biometric authentication error:', error)
//       return {
//         success: false,
//         error: error.message || 'Failed to authenticate with biometric',
//       }
//     }
//   }

//   // Check for existing credentials (helps detect if user should login instead of signup)
//   const checkExistingCredentials = async (): Promise<boolean> => {
//     try {
//       if (!isSupported()) return false
      
//       // This is a simple check - in production, you'd query your backend
//       // to see if there are any credentials associated with this device
//       return false
//     } catch (error) {
//       return false
//     }
//   }

//   return {
//     isSupported,
//     checkPlatformAuthenticator,
//     registerBiometric,
//     authenticateBiometric,
//     checkExistingCredentials,
//   }
// }

// composables/useBiometric.ts
export const useBiometric = () => {
  const config = useRuntimeConfig()
  const API_URL = config.public.apiBase || 'http://localhost:3001/api'

  const isSupported = (): boolean => {
    if (!process.client) return false
    return !!(navigator.credentials && window.PublicKeyCredential)
  }

  const checkPlatformAuthenticator = async (): Promise<boolean> => {
    if (!process.client || !isSupported()) return false
    
    try {
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
      return available
    } catch (error) {
      console.error('Error checking platform authenticator:', error)
      return false
    }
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

  const generateChallenge = (): Uint8Array => {
    const challenge = new Uint8Array(32)
    crypto.getRandomValues(challenge)
    return challenge
  }

  // Get registration challenge from backend
  const getRegistrationChallenge = async (userId: string, userName: string, userEmail: string) => {
    try {
      const response = await $fetch(`${API_URL}/biometric/registration-challenge`, {
        method: 'POST',
        body: { userId, userName, userEmail }
      })
      return response
    } catch (error: any) {
      throw new Error(error.data?.message || 'Failed to get registration challenge')
    }
  }

  // Register biometric credential
  const registerBiometric = async (
    userId: string,
    userName: string,
    userEmail: string
  ): Promise<{ success: boolean; credentialId?: string; publicKey?: string; error?: string }> => {
    try {
      if (!isSupported()) {
        return { 
          success: false, 
          error: 'Biometric authentication is not supported on this device/browser' 
        }
      }

      // Get challenge from backend
      const challengeData: any = await getRegistrationChallenge(userId, userName, userEmail)
      const challenge = base64ToArrayBuffer(challengeData.challenge)
      const userIdBuffer = base64ToArrayBuffer(challengeData.userId)

      const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
        challenge,
        rp: {
          name: 'Blood Bank System',
          id: challengeData.rpId,
        },
        user: {
          id: userIdBuffer,
          name: userEmail,
          displayName: userName,
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },  // ES256
          { alg: -257, type: 'public-key' }, // RS256
        ],
        authenticatorSelection: {
          userVerification: 'required',
          residentKey: 'discouraged', // Don't store on device
          requireResidentKey: false,
        },
        timeout: 60000,
        attestation: 'none',
        excludeCredentials: challengeData.excludeCredentials || [],
      }

      const credential = await navigator.credentials.create({
        publicKey: publicKeyCredentialCreationOptions,
      }) as PublicKeyCredential

      if (!credential) {
        return { success: false, error: 'Failed to create credential' }
      }

      const response = credential.response as AuthenticatorAttestationResponse
      const credentialId = arrayBufferToBase64(credential.rawId)
      const publicKey = arrayBufferToBase64(response.getPublicKey()!)
      const attestationObject = arrayBufferToBase64(response.attestationObject)
      const clientDataJSON = arrayBufferToBase64(response.clientDataJSON)

      // Send to backend for verification and storage
      const verificationResult: any = await $fetch(`${API_URL}/biometric/verify-registration`, {
        method: 'POST',
        body: {
          userId,
          credentialId,
          publicKey,
          attestationObject,
          clientDataJSON,
          challenge: challengeData.challenge
        }
      })

      if (verificationResult.success) {
        return {
          success: true,
          credentialId,
          publicKey,
        }
      } else {
        return { success: false, error: verificationResult.message }
      }
    } catch (error: any) {
      console.error('Biometric registration error:', error)
      return {
        success: false,
        error: error.message || 'Failed to register biometric',
      }
    }
  }

  // Get authentication challenge from backend
  const getAuthenticationChallenge = async () => {
    try {
      const response = await $fetch(`${API_URL}/biometric/authentication-challenge`, {
        method: 'POST'
      })
      return response
    } catch (error: any) {
      throw new Error(error.data?.message || 'Failed to get authentication challenge')
    }
  }

  // Authenticate with biometric
  const authenticateBiometric = async (
    credentialId: string
  ): Promise<{ success: boolean; credentialId?: string; donorData?: any; error?: string }> => {
    try {
      if (!isSupported()) {
        return {
          success: false,
          error: 'Biometric authentication is not supported on this device/browser',
        }
      }

      // Get challenge from backend
      const challengeData: any = await getAuthenticationChallenge()
      const challenge = base64ToArrayBuffer(challengeData.challenge)
      const credentialIdBuffer = base64ToArrayBuffer(credentialId)

      const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
        challenge,
        allowCredentials: [
          {
            id: credentialIdBuffer,
            type: 'public-key',
          },
        ],
        timeout: 60000,
        userVerification: 'required',
        rpId: challengeData.rpId,
      }

      const assertion = await navigator.credentials.get({
        publicKey: publicKeyCredentialRequestOptions,
      }) as PublicKeyCredential

      if (!assertion) {
        return { success: false, error: 'Authentication failed' }
      }

      const assertionResponse = assertion.response as AuthenticatorAssertionResponse
      const authenticatedCredentialId = arrayBufferToBase64(assertion.rawId)
      const authenticatorData = arrayBufferToBase64(assertionResponse.authenticatorData)
      const clientDataJSON = arrayBufferToBase64(assertionResponse.clientDataJSON)
      const signature = arrayBufferToBase64(assertionResponse.signature)

      // Verify with backend and get donor data
      const verificationResult: any = await $fetch(`${API_URL}/biometric/verify-authentication`, {
        method: 'POST',
        body: {
          credentialId: authenticatedCredentialId,
          authenticatorData,
          clientDataJSON,
          signature,
          challenge: challengeData.challenge
        }
      })

      if (verificationResult.success) {
        return {
          success: true,
          credentialId: authenticatedCredentialId,
          donorData: verificationResult.donor
        }
      } else {
        return { success: false, error: verificationResult.message }
      }
    } catch (error: any) {
      console.error('Biometric authentication error:', error)
      return {
        success: false,
        error: error.message || 'Failed to authenticate with biometric',
      }
    }
  }

  // Search all credentials (for staff dashboard)
  const authenticateAnyDonor = async (): Promise<{ success: boolean; donor?: any; error?: string }> => {
    try {
      if (!isSupported()) {
        return {
          success: false,
          error: 'Biometric authentication is not supported',
        }
      }

      // Get all registered credential IDs from backend
      const { credentials, challenge, rpId }: any = await $fetch(`${API_URL}/biometric/get-all-credentials`, {
        method: 'GET'
      })

      if (!credentials || credentials.length === 0) {
        return { success: false, error: 'No registered donors found' }
      }

      const challengeBuffer = base64ToArrayBuffer(challenge)
      const allowCredentials = credentials.map((cred: any) => ({
        id: base64ToArrayBuffer(cred.credentialId),
        type: 'public-key' as const,
      }))

      const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
        challenge: challengeBuffer,
        allowCredentials,
        timeout: 60000,
        userVerification: 'required',
        rpId,
      }

      const assertion = await navigator.credentials.get({
        publicKey: publicKeyCredentialRequestOptions,
      }) as PublicKeyCredential

      if (!assertion) {
        return { success: false, error: 'Authentication failed' }
      }

      const assertionResponse = assertion.response as AuthenticatorAssertionResponse
      const authenticatedCredentialId = arrayBufferToBase64(assertion.rawId)
      const authenticatorData = arrayBufferToBase64(assertionResponse.authenticatorData)
      const clientDataJSON = arrayBufferToBase64(assertionResponse.clientDataJSON)
      const signature = arrayBufferToBase64(assertionResponse.signature)

      // Verify and get donor
      const result: any = await $fetch(`${API_URL}/biometric/verify-authentication`, {
        method: 'POST',
        body: {
          credentialId: authenticatedCredentialId,
          authenticatorData,
          clientDataJSON,
          signature,
          challenge
        }
      })

      return result
    } catch (error: any) {
      console.error('Donor authentication error:', error)
      return {
        success: false,
        error: error.message || 'Failed to authenticate donor',
      }
    }
  }

  return {
    isSupported,
    checkPlatformAuthenticator,
    registerBiometric,
    authenticateBiometric,
    authenticateAnyDonor,
  }
}