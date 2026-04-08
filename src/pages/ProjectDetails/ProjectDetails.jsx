import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlusIcon } from "@radix-ui/react-icons";
import InviteUserForm from "./InviteUserForm";
import IssueList from "./IssueList";
import ChatBox from "./ChatBox";

const ProjectDetails = () => {
  const handleProjectInvitation = () => {};

  return (
    <div className="mt-6 flex flex-col gap-6 lg:flex-row">
      {/* Left Side (Main Content) */}
      <ScrollArea className="lg:w-2/3 pr-2">
        <div className="text-neutral-200 pb-10 w-full">
          <h1 className="text-lg font-semibold pb-5">
            Create Portfolio using React
          </h1>
          <div className="space-y-5 pb-10">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Vestibulum in pharetra odio.
            </p>
            <div className="flex">
              <p className="w-36">Project Lead:</p>
              <p>Joe Biden</p>
            </div>
            <div className="flex items-center">
              <p className="w-36">Members:</p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((item) => (
                  <Avatar className="cursor-pointer" key={item}>
                    <AvatarFallback>JB</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="tertiary_outline"
                    className="ml-2"
                    onClick={handleProjectInvitation}
                  >
                    <span>Add</span>
                    <PlusIcon className="w-3 h-3 ml-1" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>Invite To Team</DialogHeader>
                  <InviteUserForm />
                </DialogContent>
              </Dialog>
            </div>
            <div className="flex">
              <p className="w-36">Category:</p>
              <p>Fullstack</p>
            </div>
            <div className="flex">
              <p className="w-36">Status:</p>
              <Badge>In-Progress</Badge>
            </div>
          </div>

          <section>
            <p className="py-5 border-b text-lg tracking-wider">Tasks</p>
            <div className="mt-6">
              <div className="w-[99.25%] max-w-[1000px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <IssueList status="Pending" title="To-Do List" />
                  <IssueList status="In-Progress" title="In-Progress" />
                  <IssueList status="Completed" title="Completed" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </ScrollArea>

      {/* Right Side (ChatBox) */}
      <div className="lg:w-1/3">
        <ChatBox />
      </div>
    </div>
  );
};

export default ProjectDetails;
