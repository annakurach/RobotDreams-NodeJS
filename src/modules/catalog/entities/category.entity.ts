import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'categories' })
export class Category {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Index({ unique: true })
    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Index({ unique: true })
    @Column({ type: 'varchar', length: 100 })
    slug: string;

    @Index()
    @Column({ name: 'parent_id', type: 'uuid', nullable: true })
    parentId?: string;

    @ManyToOne((): typeof Category => Category, (category) => category.children, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'parent_id' })
    parent?: Category;

    @OneToMany((): typeof Category => Category, (category) => category.parent)
    children?: Category[];
}
