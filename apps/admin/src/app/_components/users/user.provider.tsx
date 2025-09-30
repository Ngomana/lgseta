import { UserOutput } from "@athlon/types";
import { apiClient } from "../providers.tanstack";


export function UserProvider({ children }: { children: (props: { user: UserOutput }) => React.ReactNode }) {
    const {
        data: response,
        isLoading,
        isError,
    } = apiClient.user.fetchUser.useQuery();

    if (isLoading)
        return (
            <div className="">
                <div className="border bg-muted/50 rounded-md p-4 w-full"></div>
            </div>
        );
    if (isError) {
        console.error("Error fetching user:", isError);
        return <div></div>;
    }

    const safeUser = response?.data || null;

    if (!safeUser) {
        return <div></div>;
    }

    return <>{children({ user: safeUser })}</>;
}
