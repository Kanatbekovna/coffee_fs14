import { useForm } from "react-hook-form";
import scss from "./admin.module.scss";
import { useCreateProducts } from "../../../hooks/products/createProducts/useCreateProducts";
interface InputValues {
  name: string;
  price: number;
  image: string;
}
const AdminAdd = () => {
  const { register, reset, handleSubmit } = useForm<InputValues>();
  const { mutate: createProduct, isPending } = useCreateProducts();
  const handleData = (data: InputValues) => {
    createProduct(data);
    reset();
  };
  return (
    <div className={scss.container}>
      <form onSubmit={handleSubmit(handleData)}>
        <h1>ADMIN</h1>
        <input {...register("name")} type="text" placeholder="name" />
        <input {...register("image")} type="text" placeholder="image" />
        <input
          {...register("price", {
            valueAsNumber: true,
          })}
          type="text"
          placeholder="price"
        />
        <button type="submit">{isPending ? "Creating..." : "Create"}</button>
      </form>
    </div>
  );
};

export default AdminAdd;
