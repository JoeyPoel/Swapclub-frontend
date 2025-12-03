import { CategoryItem } from '../types/category';
import { Category } from '../types/enums';

export const dummyCategories: CategoryItem[] = [
  { id: 'all', name: 'All', image: require('@/assets/images/allCategory.png') },
  { id: Category.JACKETS, name: 'Jackets', image: require('@/assets/images/jacketsCategory.png') },
  { id: Category.JEANS, name: 'Jeans', image: require('@/assets/images/jeansCategory.png') },
  { id: Category.SHIRTS, name: 'Shirts', image: require('@/assets/images/shirtsCategory.png') },
  { id: Category.SNEAKERS, name: 'Sneakers', image: require('@/assets/images/sneakersCategory.png') },
  { id: Category.DRESSES, name: 'Dresses', image: require('@/assets/images/dressesCategory.png') },
];
