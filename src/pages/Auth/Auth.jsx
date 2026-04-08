import React, { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Auth = () => {
  const [active, setActive] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md p-8 shadow-lg rounded-xl">
        <div className="space-y-6">
          {active ? <Signup /> : <Login />}

          <div className="text-center">
            <span className="text-sm text-muted-foreground">
              {active ? "Already have an account?" : "Don't have an account?"}
            </span>
            <Button
              variant="ghost"
              onClick={() => setActive(!active)}
              className="ml-2 text-primary hover:underline"
            >
              {active ? "Login" : "Sign Up"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Auth;
