export interface IGrade {
  gradeId: string;
  productLicensePlate: string;
  gradedByUserId: string;
  gradeDate: string;
  condition: string;
  defectLevel: string;
  fabricTier: string;
  brandTier: string;
  productState: string;
  basePoints: number;
  totalMultiplier: number;
  finalScore: number;
  formula: string;
  // answers and selections are Json in Prisma, mapped to any or specific types here if known.
  // Keeping simple for now as they aren't used in UI yet based on analysis.
  answers?: any;
  selections?: any;
}

export interface ICustomer {
  customerId: string;
  customerName: string;
  userName: string;
  email: string;
  walletNumber: string;
}

export interface IWallet {
  walletNumber: string;
  points: number;
  customer?: ICustomer;
}

export interface IBrand {
  id: string;
  name: string;
  brandTier: string;
}

export interface IProductDetail {
  licensePlate: string;
  name: string;
  description: string;
  brand: string | IBrand;
  gender: string;
  size: string;
  price: number;
  pictures: string[];
  category: string;
  color: string;
  status: string;
  address: string;

  // Relations/Foreign Keys
  walletNumber: string;
  wallet?: IWallet;

  gradedBy?: string; // userId of grader
  // If we had a grader relation:
  // grader?: IUser;

  // The nested grade object
  grade: IGrade | null;

  // Flattened properties that might be computed or part of the product itself?
  // Based on "product.points" usage in UI, keeping points.
  // flattened points for UI compatibility if backend doesn't return it directly at top level:
  // We prefer using 'price' as points, but keep this optional/mapped if needed.
  points?: number;

  // Fields that seem to be duplications or old flat mappings of grade.
  // Removing these as they are now in `grade` object:
  // gradeDate, grader, state, buildQuality, condition, defectLevel, fabricTier, brandTier, productState, gradedOn

  // "broughtBy" was in the UI code (ItemInformation), assuming it corresponds to a relation or extra field.
  // Prisma "User" has userName, maybe mapped?
  // Let's keep "broughtBy" if the backend maps it, otherwise we might need to adjust.
  // Ideally, this type comes from a backend DTO.
  // Deprecated/Mapped fields
  // broughtBy: string; // Now we use wallet.customer.userName

  // "gradedOn" in UI seems to be `grade.gradeDate`.
}
