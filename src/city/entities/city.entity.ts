import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { County } from '../../county/entities/county.entity';
import { Address } from '../../address/entities/address.entity'; // ← Make sure this import exists

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 100 })
  name: string;

  @Column({ type: 'uniqueidentifier' })
  countyId: string;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => County, (county) => county.cities)
  @JoinColumn({ name: 'countyId' })
  county: County;

  @OneToMany(() => Address, (address: Address) => address.city) // ← Explicitly type the parameter
  addresses: Address[];
}