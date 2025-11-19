import scss from "./adminOrders.module.scss";
const AdminOrders = () => {
  return (
    <div className={scss.container}>
      <h1>Orders Made</h1>
      <div className={scss.header}>
        <p>Address</p>
        <p>Items</p>
        <p>Send</p>
      </div>
      <div className={scss.list}>
        <div className={scss.card}>
          <div className={scss.address}>
            <p>City: Bishkek</p>
            <p>Address: District Djal №6</p>
          </div>
          <div className={scss.titleList}>
            <div className={scss.title}>
              <h4>Burger</h4>
              <p>$20</p>
            </div>
            <div className={scss.title}>
              <h4>Shawarma</h4>
              <p>$10</p>
            </div>
            <div className={scss.title}>
              <h4>Samsa</h4>
              <p>$15</p>
            </div>
          </div>
          <div className={scss.btns}>
            <button>Send</button>
          </div>
        </div>
        <div className={scss.card}>
          <div className={scss.address}>
            <p>City: Osh</p>
            <p>Address: Leninskaya 49</p>
          </div>
          <div className={scss.titleList}>
            <div className={scss.title}>
              <h4>Burger</h4>
              <p>$20</p>
            </div>
            <div className={scss.title}>
              <h4>Shawarma</h4>
              <p>$10</p>
            </div>
            <div className={scss.title}>
              <h4>Samsa</h4>
              <p>$15</p>
            </div>
          </div>
          <div className={scss.btns}>
            <button>Send</button>
          </div>
        </div>
        <div className={scss.card}>
          <div className={scss.address}>
            <p>City: Bishkek</p>
            <p>Address: Ak Ordo №10</p>
          </div>
          <div className={scss.titleList}>
            <div className={scss.title}>
              <h4>Burger</h4>
              <p>$20</p>
            </div>
            <div className={scss.title}>
              <h4>Shawarma</h4>
              <p>$10</p>
            </div>
            <div className={scss.title}>
              <h4>Samsa</h4>
              <p>$15</p>
            </div>
          </div>
          <div className={scss.btns}>
            <button>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
