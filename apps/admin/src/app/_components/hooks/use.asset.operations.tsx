import { apiClient } from '../providers.tanstack';
import { useToast } from '@athlon/ui';
import { useQueryClient } from '@tanstack/react-query';

export function useAssetOperations() {
    const queryClient = useQueryClient();
    const { success, error } = useToast();

    const createAsset = apiClient.asset.createAsset.useMutation({
        onSuccess: (data) => {
            if (data.success) {
                success(data.message);
                queryClient.invalidateQueries({ queryKey: ['asset'] });
            } else {
                error(data.message);
            }
        },
        onError: (e) => {
            error('Failed to create asset');
        }
    });

    // const updateAsset = apiClient.asset.updateAsset.useMutation({
    //     onSuccess: (data) => {
    //         if (data.success) {
    //             success(data.message);
    //             queryClient.invalidateQueries({ queryKey: ['asset'] });
    //         } else {
    //             error(data.message);
    //         }
    //     },
    //     onError: (error) => {
    //         error('Failed to update asset');
    //     }
    // });

    // const assignAsset = apiClient.asset.assignAsset.useMutation({
    //     onSuccess: (data) => {
    //         if (data.success) {
    //             success(data.message);
    //             queryClient.invalidateQueries({ queryKey: ['asset'] });
    //         } else {
    //             error(data.message);
    //         }
    //     },
    //     onError: (error) => {
    //         error('Failed to assign asset');
    //     }
    // });

    // const deleteAsset = apiClient.asset.deleteAsset.useMutation({
    //     onSuccess: (data) => {
    //         if (data.success) {
    //             success(data.message);
    //             queryClient.invalidateQueries({ queryKey: ['asset'] });
    //         } else {
    //             error(data.message);
    //         }
    //     },
    //     onError: (error) => {
    //         error('Failed to delete asset');
    //     }
    // });

    return {
        createAsset,
    };
}