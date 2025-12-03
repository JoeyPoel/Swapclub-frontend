import { Category as CategoryEnum } from './enums';

export interface CategoryItem {
  id: CategoryEnum | 'all';
  name: string;
  image: any; // require('path/to/image') or URI
}
