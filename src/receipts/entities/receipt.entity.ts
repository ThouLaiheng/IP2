import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('receipts')
export class Receipt {
  @PrimaryGeneratedColumn({ name: 'receiptId' })
  receiptId: number;

  @Column({ type: 'timestamptz' })
  issuedAt: Date;

  @Column()
  name: string;

  @Column({ type: 'numeric' })
  price: number;
}
