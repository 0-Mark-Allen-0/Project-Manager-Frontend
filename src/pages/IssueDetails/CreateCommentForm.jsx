import React from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
const CreateCommentForm = ({ issueId }) => {
  const form = useForm({
    // resolver: Zod
    defaultValues: {
      content: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Project Data: ", data);
  };
  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <div className="flex gap-2">
                  <div>
                    <Avatar>
                      <AvatarFallback>R</AvatarFallback>
                    </Avatar>
                  </div>
                  <FormControl>
                    <Input
                      {...field}
                      type="text"
                      className="w-[20rem]"
                      placeholder="Enter comment"
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />{" "}
          <Button variant="tertiary_outline" type="submit">
            Publish
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default CreateCommentForm;
