import { CategoryItem } from '../types/category';
import { Category } from '../types/enums';

export const dummyCategories: CategoryItem[] = [
  { id: 'all', name: 'All', image: require('@/assets/images/allCategories.png') },
  { id: Category.CLOTHING, name: 'Clothing', image: require('@/assets/images/clothing.png') },
  { id: Category.SHOES, name: 'Shoes', image: require('@/assets/images/sneakersCategory.png') },
  { id: Category.ACCESSORIES, name: 'Accessories', image: require('@/assets/images/accessories.png') },
  { id: Category.BOOKS_AND_GAMES, name: 'Books & Games', image: require('@/assets/images/books.png') },
  { id: Category.COSMETICS, name: 'Cosmetics', image: require('@/assets/images/cosmetics.png') },
  { id: Category.HOUSE_ITEMS, name: 'House Items', image: require('@/assets/images/houseItems.png') },
  { id: Category.KIDS, name: 'Kids', image: require('@/assets/images/kidsClothing.png') },
];
