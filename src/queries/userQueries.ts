import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import type { Response, ISOString } from "./types";
import { USERS_URL } from "./endpoints";

export interface User {
  id: number;
  companyId: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: ISOString;
}

const QUERY_KEY = "users";

export const useUsersQuery = () => {
  return useQuery<Response<User[]>>({
    queryKey: [QUERY_KEY],
    queryFn: async (): Promise<Response<User[]>> => {
      const res = await axios.get(USERS_URL);
      return res.data;
    },
    refetchOnWindowFocus: false,
  });
};
