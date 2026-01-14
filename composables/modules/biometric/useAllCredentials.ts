import { ref } from 'vue'
import { biometric_api, type AllCredentialsResponse } from '@/api_factory/modules/biometric'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useAllCredentials = () => {
    const loading = ref(false)
    const credentials = ref<AllCredentialsResponse | null>(null)
    const { showToast } = useCustomToast()

    const getAllCredentials = async (): Promise<AllCredentialsResponse | null> => {
        loading.value = true
        try {
            const res = (await biometric_api.$_get_all_credentials()) as any
            if (res.type !== 'ERROR') {
                credentials.value = res.data
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to fetch credentials'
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
        credentials,
        getAllCredentials,
    }
}