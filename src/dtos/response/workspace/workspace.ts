import { Expose } from "class-transformer";
import { BaseDto } from "../../../utils/dto";
import type { EWorkspaceContainerState } from "../../../types/workspace";

class $Dto_Workspace extends BaseDto<$Dto_Workspace> {
  @Expose()
  id!: string;

  @Expose()
  name!: string;

  @Expose()
  createdAt!: Date;

  @Expose()
  updatedAt!: Date;
}

class $Dto_WorkspaceContainer extends BaseDto<$Dto_WorkspaceContainer> {
  @Expose()
  id!: string;

  @Expose()
  dockerContainerId!: string | null;

  @Expose()
  state!: EWorkspaceContainerState;
}

export class Dto_Workspace_Create extends $Dto_Workspace {
  constructor(partial: Partial<Dto_Workspace_Create>) {
    super(partial);
  }
}

export class Dto_Workspace_GetAll extends $Dto_Workspace {
  @Expose()
  workspaceContainer!: $Dto_WorkspaceContainer | null;
}

export class Dto_Workspace_Get extends $Dto_Workspace {
  @Expose()
  workspaceContainer!: $Dto_WorkspaceContainer | null;

  @Expose()
  dockerContainerState!: string;

  constructor(partial: Partial<Dto_Workspace_Get>) {
    super(partial);
  }
}
