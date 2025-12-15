export interface Customer {
    customerId: string;
    customerName: string;
    email: string;
    phoneNumber: string;
    dateCreated: string;
    walletNumber: string;
}

export interface Me {
    id: string;
    type: "customer";
    email: string;
}