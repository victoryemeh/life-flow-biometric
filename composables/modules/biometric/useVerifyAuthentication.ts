import { ref } from 'vue'
import { biometric_api, type VerifyAuthenticationPayload, type VerifyAuthenticationResponse } from '@/api_factory/modules/biometric'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useVerifyAuthentication = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const verifyAuthentication = async (payload: VerifyAuthenticationPayload): Promise<VerifyAuthenticationResponse | null> => {
        loading.value = true
        try {
            const res = (await biometric_api.$_verify_authentication(payload)) as any
            if (res.type !== 'ERROR') {
                showToast({
                    title: 'Success',
                    message: 'Authentication successful',
                    toastType: 'success',
                    duration: 3000,
                })
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Authentication failed'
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
        verifyAuthentication,
    }
}