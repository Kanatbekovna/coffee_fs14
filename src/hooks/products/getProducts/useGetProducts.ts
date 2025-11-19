import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../../../constants/Api";
import type { IGetResponse, OneProduct } from "./useGetProducts.types";

export const useGetProducts = () =>
  useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await axios.get<IGetResponse>(API);
      return response.data.data;
    },
  });
