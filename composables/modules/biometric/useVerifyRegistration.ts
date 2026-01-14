import { ref } from 'vue'
import { biometric_api, type VerifyRegistrationPayload, type VerifyRegistrationResponse } from '@/api_factory/modules/biometric'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useVerifyRegistration = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const verifyRegistration = async (payload: VerifyRegistrationPayload): Promise<VerifyRegistrationResponse | null> => {
        loading.value = true
        try {
            const res = (await biometric_api.$_verify_registration(payload)) as any
            if (res.type !== 'ERROR') {
                showToast({
                    title: 'Success',
                    message: 'Fingerprint registered successfully',
                    toastType: 'success',
                    duration: 3000,
                })
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to verify registration'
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
        verifyRegistration,
    }
}