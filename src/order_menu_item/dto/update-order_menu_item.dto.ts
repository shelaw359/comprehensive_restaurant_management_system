import { PartialType } from '@nestjs/swagger';
import { CreateOrderMenuItemDto } from './create-order_menu_item.dto';

export class UpdateOrderMenuItemDto extends PartialType(CreateOrderMenuItemDto) {}
