import { ref } from 'vue'
import { biometric_api, type AuthenticationChallengeResponse } from '@/api_factory/modules/biometric'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useAuthenticationChallenge = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const getAuthenticationChallenge = async (): Promise<AuthenticationChallengeResponse | null> => {
        loading.value = true
        try {
            const res = (await biometric_api.$_get_authentication_challenge()) as any
            if (res.type !== 'ERROR') {
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to get authentication challenge'
                showToast({
                    title: 'Error',
                    message: errorMsg,
                    toastType: 'error',
                    duration: 3000,
                })
                return null
            }
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.message || 'Something went wrong',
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
        getAuthenticationChallenge,
    }
}