import { ref } from 'vue'
import { donations_api, type RecordDonationPayload } from '@/api_factory/modules/donations'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useRecordDonation = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const recordDonation = async (payload: RecordDonationPayload): Promise<boolean> => {
        loading.value = true
        try {
            const res = (await donations_api.$_record_donation(payload)) as any
            if (res.type !== 'ERROR') {
                showToast({
                    title: 'Success',
                    message: 'Donation recorded successfully',
                    toastType: 'success',
                    duration: 3000,
                })
                return true
            } else {
                const errorMsg = res?.data?.message || 'Failed to record donation'
                showToast({
                    title: 'Error',
                    message: errorMsg,
                    toastType: 'error',
                    duration: 3000,
                })
                return false
            }
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.message || 'Something went wrong',
                toastType: 'error',
                duration: 3000,
            })
            return false
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        recordDonation,
    }
}