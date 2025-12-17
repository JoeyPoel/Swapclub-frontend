import { IGrade } from './productDetail';

export interface IProduct {
  licensePlate: string;
  name: string;
  brand: string | { name: string;[key: string]: any };
  gender: string;
  size: string;
  pictures: string[];
  category: string;
  color: string;
  points: number;
  grade?: IGrade | null;
  price?: number;
  isLiked?: boolean;
}
