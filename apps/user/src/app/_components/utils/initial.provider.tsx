"use client";

interface InitialProviderProps {
    user: string,
}

export default function InitialProvider({
    user,
}: InitialProviderProps){
    const getInitials = (name: string) => name?.charAt(0).toUpperCase();

    return(
       getInitials(user)
    );
}