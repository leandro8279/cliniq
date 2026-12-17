import { Column, Entity, Index, PrimaryColumn } from "typeorm";

@Entity("names")
// Índice único em lower(name) vive na migration; synchronize:false impede o TypeORM de tentar removê-lo.
@Index("UQ_names_tenant_lower_name", { synchronize: false })
export class NameEntity {
  @PrimaryColumn({ type: "uuid" })
  id!: string;

  @Column({ type: "uuid" })
  clinicId!: string;

  @Column({ type: "uuid" })
  unitId!: string;

  @Column({ type: "varchar", length: 150 })
  name!: string;

  @Column({ type: "timestamptz" })
  createdAt!: Date;

  @Column({ type: "timestamptz" })
  updatedAt!: Date;
}
