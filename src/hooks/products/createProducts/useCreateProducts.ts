import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../../../constants/Api";
import type { IPostResponse, IProduct } from "./useCreateProducts.types";

export const useCreateProducts = () =>
  useMutation<IPostResponse, Error, IProduct>({
    mutationKey: ["create-product"],
    mutationFn: async (body) => {
      const response = await axios.post(API, body);
      return response.data;
    },
  });
