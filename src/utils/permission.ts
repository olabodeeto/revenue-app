export const isPermitted = (user: any, permission: string) => {
  return true;
  if (
    !(user instanceof Object) ||
    user?.permissions ||
    !(user?.permissions instanceof Array)
  )
    return false;
  return user.permissions.some(
    (val: string) =>
      String(val).toLowerCase().trim() ===
      String(permission).toLowerCase().trim()
  );
};
