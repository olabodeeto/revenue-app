export const onChangeFn = (
  e: any,
  val: any,
  formstate: any,
  setFormstate: any,
  type = "",
  setErrorState?: any,
  errorState?: any
) => {
  let targetValue = type === "rselect" ? e : e.target.value;
  if (type === "number" && !/^[0-9]+$/.test(targetValue)) {
    return;
  }
  if (setErrorState && errorState) {
    if (type === "email")
      setErrorState({
        ...errorState,
        [val]: isEmail(targetValue),
      });
  }

  setFormstate({ ...formstate, [val]: targetValue });
};

export const isEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

export const isEmpty = (val: any): boolean =>
  !val || val.length === 0 || String(val).trim().length === 0;

export const isEmptyObject = (
  val: any,
  arr: any,
  emailArr?: any[]
): boolean => {
  console.log(arr);
  if (!(val instanceof Object)) return true;
  if (!(arr instanceof Array)) return true;
  for (let key of arr) {
    if (isEmpty(val[key])) return true;
  }
  if (emailArr) {
    for (let key of emailArr) {
      if (!isEmail(val[key])) return true;
    }
  }
  return false;
};

export const getEmailFields = (arr: any[]) =>
  arr.filter((el) => el.type === "email").map((el) => el.name);

export const transRefFn = () => {
  return `PAYREV${Math.floor(Math.random() * 1000000000 + 100)}${String(
    new Date().getTime()
  ).substring(6)}`.substring(0, 18);
};

export const convertToAmount = (val: string | number) => {
  let numVal = Number(val);
  if (isNaN(numVal)) return val;
  return numVal.toFixed(2);
};

export const getListOfPermissions = () => {
  let listOfPermissions: any[] = [{ label: "All", value: "All" }];
  let permission = ["View", "Edit", "Delete", "Download", "Create"];
  let menu = ["Invoices", "Transactions", "MDAs"];
  for (let elmMenu of menu) {
    for (let elm of permission) {
      let obj: any = {};
      obj.value = `${elm}${elmMenu}`;
      obj.label = `${elm} ${elmMenu}`;

      listOfPermissions.push(obj);
    }
  }
  return listOfPermissions;
};
