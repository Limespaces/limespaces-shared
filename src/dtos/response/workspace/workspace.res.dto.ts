import { Expose } from 'class-transformer';

export class WorkspaceResponseDto {
  @Expose()
  id!: string;

  @Expose()
  name!: string;

  @Expose()
  createdAt!: Date;

  @Expose()
  updatedAt!: Date;

  constructor(partial: Partial<WorkspaceResponseDto>) {
    Object.assign(this, partial);
  }
}
