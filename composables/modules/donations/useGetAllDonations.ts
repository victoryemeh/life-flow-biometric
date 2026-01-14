import { ref } from 'vue'
import { donations_api, type Donation } from '@/api_factory/modules/donations'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useGetAllDonations = () => {
    const loading = ref(false)
    const donations = ref<Donation[]>([])
    const { showToast } = useCustomToast()

    const getAllDonations = async (): Promise<Donation[]> => {
        loading.value = true
        try {
            const res = (await donations_api.$_get_all_donations()) as any
            if (res.type !== 'ERROR') {
                donations.value = res.data
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to fetch donations'
                showToast({
                    title: 'Error',
                    message: errorMsg,
                    toastType: 'error',
                    duration: 3000,
                })
                return []
            }
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.message || 'Something went wrong',
                toastType: 'error',
                duration: 3000,
            })
            return []
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        donations,
        getAllDonations,
    }
}