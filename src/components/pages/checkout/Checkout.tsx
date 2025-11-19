import { useForm } from "react-hook-form";
import scss from "./checkout.module.css";
import { useEffect } from "react";
interface InputValues {
  name: string;
  number: string | number;
  cardNumber: number;
  cvc: number;
  city?: string;
  address: string;
}
const Checkout = () => {
  const { register, reset, handleSubmit, setValue } = useForm<InputValues>();
  const onSubmit = (data: InputValues) => {
    console.log(data);

    reset();
  };
  useEffect(() => {
    setValue("number", "+996");
  }, []);
  return (
    <section className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>Checkout</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("name")} type="text" placeholder="name" />
            <input
              {...register("number")}
              type="text"
              placeholder="phone number"
            />
            <input
              {...register("cardNumber")}
              type="text"
              placeholder="XXXX XXXX XXXX XXXX"
            />
            <input
              className={scss.cvc}
              {...register("cvc", {
                min: {
                  value: 100,
                  message: "",
                },
                max: {
                  value: 999,
                  message: "",
                },
              })}
              type="text"
              placeholder="cvc"
            />
            <select {...register("city")}>
              <option value="#">Select a city</option>
              <option value="bishkek">Bishkek</option>
              <option value="osh">Osh</option>
              <option value="yssyk-kol">Ysyk-Kol</option>
            </select>
            <input {...register("address")} type="text" placeholder="address" />
            <button type="submit">Checkout</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
