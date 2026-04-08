import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import {
  ChevronRightIcon,
  GearIcon,
  PinRightIcon,
} from "@radix-ui/react-icons";
import React from "react";
import { useNavigate } from "react-router-dom";

const ProjectCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div>
      <Card
        onClick={() => navigate("/project/3")}
        className="p-5 w-full lg:max-w-3xl cursor-pointer hover:border-dashed hover:border-purple-400 transition-all delay-75"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="flex items-center gap-5">
                <h1 className="cursor-pointer font-bold text-lg">
                  {item.name}
                </h1>
                <ChevronRightIcon />
                <Badge variant="secondary" className="text-sm">
                  {item.category}
                </Badge>
              </div>
              <div>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button variant="ghost" size="icon">
                      <GearIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>Manage</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-400">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <p className="text-gray-400 text-sm">{item.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProjectCard;
