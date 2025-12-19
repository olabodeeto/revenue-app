import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

interface MenuInterface {
  title: any;
  menuArr: any[];
  id: string | number;
}

export default function BasicMenu({ title, menuArr, id }: MenuInterface) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClickItem = (clickFn: Function) => {
    clickFn(id);
    handleClose();
  };

  return (
    <div>
      <Button
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        {title}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        {menuArr.map((menu: any, idx) => (
          <MenuItem key={`Men${idx}`} onClick={() => handleClickItem(menu.fn)}>
            {menu.label}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
