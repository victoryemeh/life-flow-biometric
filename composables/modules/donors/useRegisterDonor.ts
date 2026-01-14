import { ref } from 'vue'
import { donors_api, type RegisterDonorPayload, type Donor } from '@/api_factory/modules/donors'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useRegisterDonor = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const registerDonor = async (payload: RegisterDonorPayload): Promise<Donor | null> => {
        loading.value = true
        try {
            const res = (await donors_api.$_register_donor(payload)) as any
            if (res.type !== 'ERROR') {
                showToast({
                    title: 'Success',
                    message: 'Donor registered successfully',
                    toastType: 'success',
                    duration: 3000,
                })
                return res.data.donor
            } else {
                const errorMsg = res?.data?.message || 'Failed to register donor'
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
        registerDonor,
    }
}