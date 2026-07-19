import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class Anime {
  @PrimaryColumn()
  malId!: number;

  @Column()
  title!: string;

  @Column({ nullable: true })
  koreanTitle!: string;

  @Column()
  imageUrl!: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  synopsis!: string;
}