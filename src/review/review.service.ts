import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { RespondReviewDto } from './dto/respond-review.dto'; 
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
  ) {}

  async create(createReviewDto: CreateReviewDto) {
    // Check if user already reviewed this restaurant
    const existing = await this.reviewRepository.findOne({
      where: {
        userId: createReviewDto.userId,
        restaurantId: createReviewDto.restaurantId,
        isActive: true,
      },
    });

    if (existing) {
      throw new BadRequestException('You have already reviewed this restaurant');
    }

    const review = this.reviewRepository.create(createReviewDto);
    return await this.reviewRepository.save(review);
  }

  async findAll() {
    return await this.reviewRepository.find({
      where: { isActive: true },
      relations: ['user', 'restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['user', 'restaurant'],
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    return review;
  }

  async findByRestaurant(restaurantId: string) {
    return await this.reviewRepository.find({
      where: { restaurantId, isActive: true },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByUser(userId: string) {
    return await this.reviewRepository.find({
      where: { userId, isActive: true },
      relations: ['restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updateReviewDto: UpdateReviewDto) {
    const review = await this.findOne(id);
    Object.assign(review, updateReviewDto);
    return await this.reviewRepository.save(review);
  }

  async respond(id: string, respondReviewDto: RespondReviewDto) {
    const review = await this.findOne(id);
    
    review.staffResponse = respondReviewDto.staffResponse;
    review.respondedBy = respondReviewDto.respondedBy;
    review.respondedAt = new Date();

    return await this.reviewRepository.save(review);
  }

  async remove(id: string) {
    const review = await this.findOne(id);
    review.isActive = false;
    return await this.reviewRepository.save(review);
  }

  async getAverageRating(restaurantId: string): Promise<number> {
    const result = await this.reviewRepository
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'average')
      .where('review.restaurantId = :restaurantId', { restaurantId })
      .andWhere('review.isActive = 1')
      .getRawOne();

    return parseFloat(result.average) || 0;
  }
}