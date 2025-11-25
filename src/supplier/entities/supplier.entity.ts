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
import { Address } from '../../address/entities/address.entity';
import { InventoryItem } from '../../inventory-item/entities/inventory-item.entity';
import { SupplierStatus } from '../../common/enums/supplier-status.enum';

@Entity('suppliers')
export class Supplier {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'supplier_name' })
  supplierName: string;

  @Column({ name: 'contact_person', nullable: true })
  contactPerson: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'phone_number' })
  phoneNumber: string;

  @Column({ name: 'address_id', nullable: true })
  addressId: string;

  @ManyToOne(() => Address, { nullable: true })
  @JoinColumn({ name: 'address_id' })
  address: Address;

  @Column({ name: 'tax_id', nullable: true })
  taxId: string;

  @Column({ name: 'payment_terms', nullable: true })
  paymentTerms: string;

  @Column({ name: 'credit_limit', type: 'decimal', precision: 10, scale: 2, default: 0 })
  creditLimit: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: SupplierStatus.ACTIVE,
  })
  status: SupplierStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ name: 'rating', type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating: number;

  @OneToMany(() => InventoryItem, (item) => item.supplier)
  inventoryItems: InventoryItem[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}