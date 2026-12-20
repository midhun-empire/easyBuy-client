import type {
    AccountStatus
} from "../types/adminAccount.types";


const statusConfig: Record<
    AccountStatus,
    {
        label: string;
        style: string;
    }
> = {

    PENDING_VERIFICATION: {

        label: "Pending Verification",

        style: "bg-blue-100 text-blue-700"

    },

    PENDING_APPROVAL: {

        label: "Pending Approval",

        style: "bg-amber-100 text-amber-700"

    },

    ACTIVE: {

        label: "Active",

        style: "bg-green-100 text-green-700"

    },

    REJECTED: {

        label: "Rejected",

        style: "bg-red-100 text-red-700"

    },

    BLOCKED: {

        label: "Blocked",

        style: "bg-red-100 text-red-700"

    },

    DEACTIVATED: {

        label: "Deactivated",

        style: "bg-gray-100 text-gray-700"

    }

};


export default function AccountStatusBadge({

    status

}: {

    status: AccountStatus;

}) {

    const config = statusConfig[status];

    return (

        <span className={`
            inline-flex
            rounded-full
            px-3
            py-1
            text-xs
            font-semibold
            ${config.style}
        `}>

            {config.label}

        </span>

    );

}