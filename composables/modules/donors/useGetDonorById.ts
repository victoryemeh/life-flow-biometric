import { ref } from 'vue'
import { donors_api, type Donor } from '@/api_factory/modules/donors'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useGetDonorById = () => {
    const loading = ref(false)
    const donor = ref<Donor | null>(null)
    const { showToast } = useCustomToast()

    const getDonorById = async (id: string): Promise<Donor | null> => {
        loading.value = true
        try {
            const res = (await donors_api.$_get_donor_by_id(id)) as any
            if (res.type !== 'ERROR') {
                donor.value = res.data
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to fetch donor'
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
        donor,
        getDonorById,
    }
}