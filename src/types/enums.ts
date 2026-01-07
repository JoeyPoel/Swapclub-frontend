export enum PointActivityType {
    CONTRIBUTION = 'CONTRIBUTION',
    CLAIM = 'CLAIM',
    BONUS = 'BONUS',
}

export enum Condition {
    LIKE_NEW = 'LIKE_NEW',
    WORN = 'WORN',
    NEW = 'NEW',
    USED = 'USED',
}

export enum Status {
    IN_STOCK = 'IN_STOCK',
    SOLD = 'SOLD',
}

export enum DefectLevel {
    NONE = 'NONE',
    MINOR = 'MINOR',
    MAJOR = 'MAJOR',
}

export enum BuildQuality {
    EXCELLENT = 'EXCELLENT',
    GOOD = 'GOOD',
    FAIR = 'FAIR',
}

export enum FabricTier {
    TIER_1 = 'TIER_1',
    TIER_2 = 'TIER_2',
    TIER_3 = 'TIER_3',
}

export enum BrandTier {
    A = 'A',
    B = 'B',
    C = 'C',
}

export enum ProductState {
    UNGRADED = 'UNGRADED',
    GRADED = 'GRADED',
    SWAPPED = 'SWAPPED',
    INSTORAGE = 'INSTORAGE',
    LISTEDFORSALE = 'LISTEDFORSALE',
}

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
    UNISEX = 'UNISEX',
}

export enum Category {
    CLOTHING = 'CLOTHING',
    SHOES = 'SHOES',
    ACCESSORIES = 'ACCESSORIES',
    BOOKS_AND_GAMES = 'BOOKS_AND_GAMES',
    COSMETICS = 'COSMETICS',
    HOUSE_ITEMS = 'HOUSE_ITEMS',
    KIDS = 'KIDS',
}

export enum Size {
    XS = 'XS',
    S = 'S',
    M = 'M',
    L = 'L',
    XL = 'XL',
    XXL = 'XXL',
}

export interface User {
    userId: string;
    userName: string;
    email: string;
    passwordHash: string;
    permissionLevel: number;
    products?: Product[];
    likes?: Like[];
}

export interface Customer {
    customerId: string;
    customerName: string;
    passwordHash: string;
    email: string;
    walletNumber: string;
    wallet?: Wallet;
    swaps?: Swap[];
}

export interface Wallet {
    walletNumber: string;
    points: number;
    customer?: Customer;
    pointActivities?: PointActivity[];
}

export interface PointActivity {
    id: string;
    wallet?: Wallet;
    walletNumber: string;
    points: number;
    title: string;
    type: PointActivityType;
    timestamp: Date;
}

export interface Product {
    licensePlate: string;
    name: string;
    description: string;
    brand: string;
    gender: Gender;
    size: Size;
    gradeDate: Date;
    grader?: User;
    gradedBy: string;
    price: number;
    swaps?: Swap[];
    pictures: string[];
    category: Category;
    color: string;
    points: number;
    grade: string;
    address: string;
    broughtBy: string;
    gradedOn: string;
    status: Status;
    condition: Condition;
    defectLevel: DefectLevel;
    buildQuality: BuildQuality;
    fabricTier: FabricTier;
    brandTier: BrandTier;
    productState: ProductState;
    likes?: Like[];
}

export interface Swap {
    swapId: number;
    productLicensePlate: string;
    product?: Product;
    buyer?: Customer;
    buyerId: string;
    swapTime: Date;
}

export interface Like {
    user?: User;
    userId: string;
    product?: Product;
    productLicensePlate: string;
    createdAt: Date;
}
