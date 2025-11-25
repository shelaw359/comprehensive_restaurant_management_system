import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { RespondReviewDto } from './dto/respond-review.dto'; 

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new review' })
  create(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewService.create(createReviewDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all reviews' })
  @ApiQuery({ name: 'restaurantId', required: false })
  @ApiQuery({ name: 'userId', required: false })
  findAll(
    @Query('restaurantId') restaurantId?: string,
    @Query('userId') userId?: string,
  ) {
    if (restaurantId) {
      return this.reviewService.findByRestaurant(restaurantId);
    }
    if (userId) {
      return this.reviewService.findByUser(userId);
    }
    return this.reviewService.findAll();
  }

  @Get('restaurant/:restaurantId/average')
  @ApiOperation({ summary: 'Get average rating for a restaurant' })
  getAverageRating(@Param('restaurantId') restaurantId: string) {
    return this.reviewService.getAverageRating(restaurantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a review by ID' })
  findOne(@Param('id') id: string) {
    return this.reviewService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a review' })
  update(@Param('id') id: string, @Body() updateReviewDto: UpdateReviewDto) {
    return this.reviewService.update(id, updateReviewDto);
  }

  @Patch(':id/respond')
  @ApiOperation({ summary: 'Restaurant staff responds to review' })
  respond(@Param('id') id: string, @Body() respondReviewDto: RespondReviewDto) {
    return this.reviewService.respond(id, respondReviewDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a review' })
  remove(@Param('id') id: string) {
    return this.reviewService.remove(id);
  }
}