import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LightningBoltIcon, PersonIcon } from "@radix-ui/react-icons";
import React from "react";
import CreateProjectForm from "../Project/CreateProjectForm";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/Redux/Auth/Action";

const Navbar = () => {
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  console.log(auth);

  return (
    <div className="border-b py-4 px-5 flex items-center justify-between">
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-1 text-lg">
          <LightningBoltIcon />
          <p
            className="cursor-pointer font-semibold"
            onClick={() => navigate("/")}
          >
            Projoto
          </p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button variant="tertiary">Create</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Create New Project</DialogHeader>
            <CreateProjectForm />
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="tertiary_outline">
              <span>Upgrade</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Coming Soon!</DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex gap-3 items-center ">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button
              className="rounded-full"
              variant="tertiary_outline"
              size="icon"
            >
              <PersonIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem className="text-red-400" onClick={handleLogout}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <p>{auth.user?.fullName}</p>
      </div>
    </div>
  );
};

export default Navbar;
