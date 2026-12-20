import { useAppSelector } from "../../../app/store/hooks";

import type { Role } from "../types/auth.types";


export function useAuth(role: Role) {

    return useAppSelector(
        state => state.auth[role]
    );

}