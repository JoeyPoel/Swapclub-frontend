import { CategoryItem } from '../types/category';
import { Category } from '../types/enums';

export const dummyCategories: CategoryItem[] = [
  { id: 'all', name: 'All', image: require('@/assets/images/allCategory.png') },
  { id: Category.CLOTHING, name: 'Clothing', image: require('@/assets/images/allCategory.png') },
  { id: Category.SHOES, name: 'Shoes', image: require('@/assets/images/sneakersCategory.png') },
  { id: Category.ACCESSORIES, name: 'Accessories', image: require('@/assets/images/allCategory.png') },
  { id: Category.BOOKS_AND_GAMES, name: 'Books & Games', image: require('@/assets/images/allCategory.png') },
  { id: Category.COSMETICS, name: 'Cosmetics', image: require('@/assets/images/allCategory.png') },
  { id: Category.HOUSE_ITEMS, name: 'House Items', image: require('@/assets/images/allCategory.png') },
  { id: Category.KIDS, name: 'Kids', image: require('@/assets/images/allCategory.png') },
];
