import { PermissionsExceptionCode } from 'src/engine/permissions/permissions.exception';
import { validateRoleLabelIsNotEmpty } from 'src/engine/workspace-manager/workspace-migration/workspace-migration-builder/validators/utils/validate-role-label-is-not-empty.util';

describe('validateRoleLabelIsNotEmpty', () => {
  it('should return no error for a non-empty label', () => {
    const result = validateRoleLabelIsNotEmpty({ label: 'Admin' });

    expect(result).toEqual([]);
  });

  it('should return an error for an empty label', () => {
    const result = validateRoleLabelIsNotEmpty({ label: '' });

    expect(result).toHaveLength(1);
    expect(result[0].code).toBe(PermissionsExceptionCode.INVALID_ARG);
  });

  it('should return an error for a whitespace-only label', () => {
    const result = validateRoleLabelIsNotEmpty({ label: '   ' });

    expect(result).toHaveLength(1);
    expect(result[0].code).toBe(PermissionsExceptionCode.INVALID_ARG);
  });
});
