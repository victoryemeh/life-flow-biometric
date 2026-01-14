// // Composable for handling biometric fingerprint authentication using WebAuthn API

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
//           name: 'Fingerprint Auth App',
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
//           authenticatorAttachment: 'platform', // Use platform authenticator (built-in)
//           userVerification: 'required',
//           requireResidentKey: false,
//         },
//         timeout: 60000,
//         attestation: 'none',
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
//             transports: ['internal'],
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
// Composable for handling biometric fingerprint authentication using WebAuthn API

export const useBiometric = () => {
  // Check if WebAuthn is supported
  const isSupported = (): boolean => {
    if (!process.client) return false
    return !!(navigator.credentials && window.PublicKeyCredential)
  }

  // Check if platform authenticator (fingerprint/biometric) is available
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

  // Convert ArrayBuffer to Base64
  const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
    const bytes = new Uint8Array(buffer)
    let binary = ''
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    return btoa(binary)
  }

  // Convert Base64 to ArrayBuffer
  const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return bytes.buffer
  }

  // Generate random challenge
  const generateChallenge = (): Uint8Array => {
    const challenge = new Uint8Array(32)
    crypto.getRandomValues(challenge)
    return challenge
  }

  // Register biometric credential (for signup)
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

      const challenge = generateChallenge()

      const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
        challenge,
        rp: {
          name: 'Blood Bank Fingerprint Auth',
          id: window.location.hostname,
        },
        user: {
          id: new TextEncoder().encode(userId),
          name: userEmail,
          displayName: userName,
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },  // ES256
          { alg: -257, type: 'public-key' }, // RS256
        ],
        authenticatorSelection: {
          // Allow both platform and cross-platform authenticators
          // This enables multiple users to register different fingerprints
          userVerification: 'required',
          requireResidentKey: false,
          residentKey: 'discouraged', // Don't store credentials on the authenticator
        },
        timeout: 60000,
        attestation: 'none',
        // Exclude already registered credentials to prevent duplicate registrations
        excludeCredentials: [],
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

      return {
        success: true,
        credentialId,
        publicKey,
      }
    } catch (error: any) {
      console.error('Biometric registration error:', error)
      return {
        success: false,
        error: error.message || 'Failed to register biometric',
      }
    }
  }

  // Authenticate with biometric (for login)
  const authenticateBiometric = async (
    credentialId: string
  ): Promise<{ success: boolean; credentialId?: string; error?: string }> => {
    try {
      if (!isSupported()) {
        return {
          success: false,
          error: 'Biometric authentication is not supported on this device/browser',
        }
      }

      const challenge = generateChallenge()
      const credentialIdBuffer = base64ToArrayBuffer(credentialId)

      const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
        challenge,
        allowCredentials: [
          {
            id: credentialIdBuffer,
            type: 'public-key',
            // Remove transports restriction to allow any authenticator
          },
        ],
        timeout: 60000,
        userVerification: 'required',
      }

      const assertion = await navigator.credentials.get({
        publicKey: publicKeyCredentialRequestOptions,
      }) as PublicKeyCredential

      if (!assertion) {
        return { success: false, error: 'Authentication failed' }
      }

      const authenticatedCredentialId = arrayBufferToBase64(assertion.rawId)

      return {
        success: true,
        credentialId: authenticatedCredentialId,
      }
    } catch (error: any) {
      console.error('Biometric authentication error:', error)
      return {
        success: false,
        error: error.message || 'Failed to authenticate with biometric',
      }
    }
  }

  // Check for existing credentials (helps detect if user should login instead of signup)
  const checkExistingCredentials = async (): Promise<boolean> => {
    try {
      if (!isSupported()) return false
      
      // This is a simple check - in production, you'd query your backend
      // to see if there are any credentials associated with this device
      return false
    } catch (error) {
      return false
    }
  }

  return {
    isSupported,
    checkPlatformAuthenticator,
    registerBiometric,
    authenticateBiometric,
    checkExistingCredentials,
  }
}