import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity({name: 'roles'})
export class Rol {
    
    @PrimaryColumn()
    id: string;

    @Column({ unique: true })
    name: string

    @Column()
    route: string

    @CreateDateColumn({ type: 'datetime' })
    created_at: Date;
    
    @UpdateDateColumn({ type: 'datetime' })
    updated_at: Date;

    @ManyToMany(() => User, (user) => user.roles)
    users: User[];

}
