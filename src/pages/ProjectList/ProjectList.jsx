import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MagnifyingGlassIcon,
  MixerHorizontalIcon,
} from "@radix-ui/react-icons";
import React, { useEffect, useState } from "react";
import ProjectCard from "../Project/ProjectCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/Redux/Project/Action";

export const tags = [
  "All",
  "React",
  "Spring Boot",
  "MySQL",
  "MongoDB",
  "Angular",
  "Python",
  "Flask",
  "Django",
];

const ProjectList = () => {
  const dispatch = useDispatch();

  // useEffect(() => {
  //   dispatch(fetchProjects({}));
  // }, [dispatch]);

  const auth = useSelector((state) => state.auth); // ⬅️ get auth from Redux

  const project = useSelector((state) => state.project);

  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    if (auth.jwt && auth.user) {
      dispatch(fetchProjects({}));
    }
  }, [auth.jwt, auth.user, dispatch]);

  const handleFilterChange = (section, value) => {
    console.log("value ", section, value);
  };

  const handleSearchChange = (e) => {
    setKeyword(e.target.value);
  };

  //6:54:40

  return (
    <>
      <div className="relative px-5 lg:px-0 lg:flex gap-5 justify-center py-5">
        <section className="filterSection">
          <Card className="p-5 sticky top-10">
            <div className="flex justify-between lg:w-[20rem]">
              <p className="text-xl tracking-wider">Filters</p>
              <Button variant="ghost" size="icon">
                <MixerHorizontalIcon />
              </Button>
            </div>
            <CardContent className="mt-5 ">
              <ScrollArea className="space-y-7 h-[70vh]">
                <div>
                  <h1 className="pb-3 text-gray-300 border-b">Category</h1>
                  <div className="pt-5 ">
                    <RadioGroup
                      className="space-y-3 pt-5"
                      defaultValue="all"
                      onValueChange={(value) =>
                        handleFilterChange("category", value)
                      }
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="all" id="r1" />
                        <Label htmlFor="r1">All</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="Full Stack" id="r2" />
                        <Label htmlFor="r1">Fullstack</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="Frontend" id="r3" />
                        <Label htmlFor="r1">Frontend</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="Backend" id="r4" />
                        <Label htmlFor="r1">Backend</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="Marketing" id="r5" />
                        <Label htmlFor="r1">Marketing</Label>
                      </div>{" "}
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="AIML" id="r6" />
                        <Label htmlFor="r1">AI / ML</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div className="pt-9">
                  <h1 className="pb-3 text-gray-300 border-b">Tags</h1>
                  <div className="pt-5 ">
                    <RadioGroup
                      className="space-y-3 pt-5"
                      defaultValue="all"
                      onValueChange={(value) =>
                        handleFilterChange("tag", value)
                      }
                    >
                      {tags.map((tag) => (
                        <div key={tag} className="flex items-center gap-2">
                          <RadioGroupItem value={tag} id={`r1-${tag}`} />
                          <Label htmlFor={`r1-${tag}`}>{tag}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </section>

        <section className="projectListSection w-full lg:w-[48rem]">
          <div className="flex gap-2 items-center pb-5 justify-center">
            <div className="relative p-0 w-full">
              <Input
                className="40% px-9"
                placeholder="Search For Project"
                onChange={handleSearchChange}
              />
              <MagnifyingGlassIcon className="absolute top-3 left-4" />
            </div>
          </div>
          <div>
            <div className="space-y-5 min-h-[74vh]">
              {keyword
                ? [1, 1, 1].map((item) => <ProjectCard key={item} />)
                : project.projects.map((item) => (
                    <ProjectCard key={item.id} item={item} />
                  ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProjectList;
