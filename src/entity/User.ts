import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";

@Entity("users")
export default class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    firstName: string;

    @Column({ length: 100 })
    lastName: string;

    @Column({ default: true })
    isActive: boolean;
}