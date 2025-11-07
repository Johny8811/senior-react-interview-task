import { useMemo } from "react";

import { Building2, CircleDashed, Milk, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/card.tsx";
import { useCompaniesQuery } from "../../queries/companyQueries.ts";
import { useProductQueries } from "../../queries/productQueries.ts";
import { useUsersQuery } from "../../queries/userQueries.ts";
import { getProductsCount } from "./utils.ts";

export const Metrics = () => {
  const { data: companies } = useCompaniesQuery();
  const { data: products } = useProductQueries();
  const { data: users } = useUsersQuery();

  const productsCount = useMemo(
    () => products && getProductsCount(products.data),
    [products],
  );

  return (
    <div className="flex flex-row gap-4 w-full mb-8">
      <Card className="w-full">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Active products</CardTitle> <Milk />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl">
            {productsCount?.active ?? "-"}
          </CardTitle>
        </CardContent>
        <CardFooter>
          <CardDescription>Active products in system</CardDescription>
        </CardFooter>
      </Card>

      <Card className="w-full">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Pending products</CardTitle> <CircleDashed />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl">
            {productsCount?.inactive ?? "-"}
          </CardTitle>
        </CardContent>
        <CardFooter>
          <CardDescription>Products waiting for approval</CardDescription>
        </CardFooter>
      </Card>

      <Card className="w-full">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Companies</CardTitle> <Building2 />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl">{companies?.total ?? "-"}</CardTitle>
        </CardContent>
        <CardFooter>
          <CardDescription>Registered companies</CardDescription>
        </CardFooter>
      </Card>

      <Card className="w-full">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Users</CardTitle> <Users />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl">{users?.total ?? "-"}</CardTitle>
        </CardContent>
        <CardFooter>
          <CardDescription>Registered users</CardDescription>
        </CardFooter>
      </Card>
    </div>
  );
};
