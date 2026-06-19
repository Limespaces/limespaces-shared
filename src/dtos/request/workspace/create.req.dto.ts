import { IsString, Length } from "class-validator";

export class WorkspaceCreateRequestDto {
  @IsString()
  @Length(3, 64)
  name!: string;
}
