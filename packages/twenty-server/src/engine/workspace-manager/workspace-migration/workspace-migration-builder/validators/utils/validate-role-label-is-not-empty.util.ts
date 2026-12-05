import { msg, t } from '@lingui/core/macro';

import { PermissionsExceptionCode } from 'src/engine/permissions/permissions.exception';
import { type FlatEntityValidationError } from 'src/engine/workspace-manager/workspace-migration/workspace-migration-builder/builders/types/failed-flat-entity-validation.type';

export const validateRoleLabelIsNotEmpty = ({
  label,
}: {
  label: string;
}): FlatEntityValidationError[] => {
  if (label.trim() !== '') {
    return [];
  }

  return [
    {
      code: PermissionsExceptionCode.INVALID_ARG,
      message: t`Role label must not be empty`,
      userFriendlyMessage: msg`The role label cannot be empty.`,
    },
  ];
};
