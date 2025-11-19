import { useOrders } from "../../../hooks/order/useOrders";
import { useGetProducts } from "../../../hooks/products/getProducts/useGetProducts";
import Card from "../../../ui/card/Card";
import scss from "./home.module.scss";
const Home = () => {
  const { data: products, isLoading, isError, error } = useGetProducts();
  const { addToOrder } = useOrders();
  if (isError) {
    return <h1>{error.message}</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  return (
    <section className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>MENU</h1>
          <div className={scss.list}>
            {products?.map((item) => (
              <Card
                addToOrder={() => addToOrder(item)}
                product={item}
                key={item._id}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
