import { Expose } from "class-transformer";
import { BaseDto } from "../../../utils/dto";

export class Dto_Workspace_Vnc_CreateToken extends BaseDto<Dto_Workspace_Vnc_CreateToken> {
  @Expose()
  token!: string;
}
