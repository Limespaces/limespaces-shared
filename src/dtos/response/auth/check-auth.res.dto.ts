import { Expose } from "class-transformer";

export class CheckAuthResponseDto {
  @Expose()
  authorized!: boolean;

  constructor(payload: Partial<CheckAuthResponseDto>) {
    Object.assign(this, payload);
  }
}
