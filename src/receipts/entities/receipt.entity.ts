import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'receipts' })
export class Receipt {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  receiptId: string;

  @Column({ type: 'timestamptz' })
  issuedAt: Date;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'numeric' })
  price: number;
}
