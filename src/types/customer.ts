export interface Customer {
    customerId: string;
    customerName: string;
    email: string;
    phoneNumber: string;
    dateCreated: string;
    wallet: {
        walletNumber: string;
        points: number;
    }
}

export interface Me {
    id: string;
    type: "customer";
    email: string;
}