import { ref } from 'vue'
import { donors_api, type Donor } from '@/api_factory/modules/donors'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useGetAllDonors = () => {
    const loading = ref(false)
    const donors = ref<Donor[]>([])
    const { showToast } = useCustomToast()

    const getAllDonors = async (): Promise<Donor[]> => {
        loading.value = true
        try {
            const res = (await donors_api.$_get_all_donors()) as any
            if (res.type !== 'ERROR') {
                donors.value = res.data
                return res.data
            } else {
                const errorMsg = res?.data?.message || 'Failed to fetch donors'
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
        donors,
        getAllDonors,
    }
}