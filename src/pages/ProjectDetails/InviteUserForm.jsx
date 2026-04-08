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

const InviteUserForm = () => {
  //8:36:45
  const form = useForm({
    // resolver: Zod
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Project Data: ", data);
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    className="border w-full border-gray-700 py-5 px-5"
                    placeholder="Enter a valid email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />{" "}
          <DialogClose>
            <Button
              variant="tertiary_outline"
              type="submit"
              className="w-full mt-5"
            >
              Invite User
            </Button>
          </DialogClose>
        </form>
      </Form>
    </div>
  );
};

export default InviteUserForm;
