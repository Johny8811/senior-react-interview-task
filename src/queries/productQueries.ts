import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import type { Response, ISOString } from "./types";
import { PRODUCTS_URL } from "./endpoints";

export interface Product {
  id: number;
  companyId: number;
  registeredById: number;
  name: string;
  packaging: string;
  deposit: number;
  volume: number;
  registeredAt: ISOString;
  active: boolean;
}

const QUERY_KEY = "products";

export const useProductQueries = () => {
  return useQuery<Response<Product[]>>({
    queryKey: [QUERY_KEY],
    queryFn: async (): Promise<Response<Product[]>> => {
      const res = await axios.get(`${PRODUCTS_URL}`);
      return res.data;
    },
    refetchOnWindowFocus: false,
  });
};
