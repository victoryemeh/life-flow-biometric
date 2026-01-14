import { ref } from 'vue'
import {
  biometric_api,
  type RegistrationChallengePayload,
  type RegistrationChallengeResponse,
} from '@/api_factory/modules/biometric'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useRegistrationChallenge = () => {
  const loading = ref(false)
  const { showToast } = useCustomToast()

  const getRegistrationChallenge = async (
    payload: RegistrationChallengePayload
  ): Promise<RegistrationChallengeResponse | null> => {
    loading.value = true

    try {
      const res = await biometric_api.$_get_registration_challenge(payload)

      console.log('Registration Challenge Response:', res)

      // Persist full response if needed for debugging
      localStorage.setItem(
        'biometric_registration_challenge_response',
        JSON.stringify(res)
      )

      // ✅ Success status check
      if ([200, 201].includes(res.status)) {
        return res.data
      }

      // ❌ Non-success response
      const errorMsg =
        (res.data as any)?.message ||
        `Request failed with status ${res.status}`

      showToast({
        title: 'Error',
        message: errorMsg,
        toastType: 'error',
        duration: 3000,
      })

      return null
    } catch (error: any) {
      showToast({
        title: 'Error',
        message: error?.response?.data?.message || error?.message || 'Something went wrong',
        toastType: 'error',
        duration: 3000,
      })

      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    getRegistrationChallenge,
  }
}
