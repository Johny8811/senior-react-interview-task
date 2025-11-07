import { Package, Plus } from "lucide-react";

import { PageHeader } from "../../components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction,
} from "../../components/card";
import { Separator } from "../../components/separator";
import { Button } from "../../components/button";
import { Metrics } from "./metrics";

export function HomePage() {
  return (
    <div>
      <PageHeader
        title="Deposit management dashboard"
        description="Welcome to your deposit management system. Monitor and manage your products, companies, and users."
        icon={<Package size={28} />}
      />
      <Metrics />
      <Card className="w-full mb-8">
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
        </CardHeader>
        <Separator />
        <CardFooter className="mt-4">
          <CardAction className="flex gap-4">
            <Button variant="outline">
              <Plus /> View all products
            </Button>
            <Button>
              <Plus /> Add new product
            </Button>
          </CardAction>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent products</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="flex flex-row justify-between items-center mt-4 ">
          <div className="flex flex-col gap-2">
            <CardTitle>Dr Pepper 1L Bottle</CardTitle>
            <CardDescription>1L • $2.00 deposit • Glass</CardDescription>
          </div>
          <CardDescription>Dec 28, 2025</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
