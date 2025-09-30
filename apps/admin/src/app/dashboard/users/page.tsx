import UsersPage from "../../_components/users/user.page";
import { api } from "../../../trpc/server.trpc";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { access } from "fs";

export const revalidate = 0; // Disable caching, always fetch fresh data

export default async function UserManagement() {
    //get user id from cookies
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("access_token")?.value || "";
    if (!accessToken) {
      redirect("/"); // Redirect to login if no refresh token
    }

    //api calls
    // const [allUsers, addUser, updateUser, deleteUser, inviteUser] = await Promise.all([
    //     api.user.fetchUserWithPagination(),
    //     api.user.create(), // Default role_id for new users
    //     api.user.update({id: userId}),
    //     api.user.delete({id: userId}),
    //     api.user.inviteUser()
    // ]);
    return (
        <div className="px-6 py-4">
            <UsersPage />
        </div>
    )
}