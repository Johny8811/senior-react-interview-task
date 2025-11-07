import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import type { Response, ISOString } from "./types";
import { COMPANIES_URL } from "./endpoints";

export interface Company {
  id: number;
  name: string;
  registeredAt: ISOString;
}

const QUERY_KEY = "companies";

export const useCompaniesQuery = () => {
  return useQuery<Response<Company[]>>({
    queryKey: [QUERY_KEY],
    queryFn: async (): Promise<Response<Company[]>> => {
      const res = await axios.get(COMPANIES_URL);
      return res.data;
    },
    refetchOnWindowFocus: false,
  });
};
