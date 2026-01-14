import { ref } from 'vue'
import { staff_api, type StaffLoginPayload, type Staff } from '@/api_factory/modules/staff'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useStaffLogin = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const staffLogin = async (payload: StaffLoginPayload): Promise<Staff | null> => {
        loading.value = true
        try {
            const res = (await staff_api.$_staff_login(payload)) as any
            if (res.type !== 'ERROR') {
                showToast({
                    title: 'Success',
                    message: 'Login successful',
                    toastType: 'success',
                    duration: 3000,
                })
                return res.data.staff
            } else {
                const errorMsg = res?.data?.message || 'Login failed'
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
        staffLogin,
    }
}