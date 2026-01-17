import { IsNotEmpty, IsString } from 'class-validator';
import { IsUniqueCategory } from '../decorator/is-uniqu-category-name.decorator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @IsUniqueCategory()
  name: string;
}
