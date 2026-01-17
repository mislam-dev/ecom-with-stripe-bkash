import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'AUTH_USER_ROLES_KEY';
export const SetRoles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
