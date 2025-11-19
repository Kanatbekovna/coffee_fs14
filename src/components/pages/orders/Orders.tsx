import { useNavigate } from 'react-router-dom'
import { useOrders } from '../../../hooks/order/useOrders'
import scss from './orders.module.scss'
const Orders = () => {
	const { orders, decrease, increase, removeFromOrder } = useOrders()
	const navigate = useNavigate()
	return (
		<section className={scss.container}>
			<div className='container'>
				<div className={scss.mainContainer}>
					<h1>ORDERS</h1>
					<div className={scss.list}>
						{orders.map((item) => (
							<div key={item._id} className={scss.card}>
								<img src={item.image} alt='' />
								<div className={scss.title}>
									<h3>{item.name}</h3>
									<h3>${item.price}</h3>
								</div>
								<div className={scss.btns}>
									<button
										onClick={() => removeFromOrder(item._id)}
										className={scss.deleteBtn}
									>
										delete
									</button>
									<div className={scss.counter}>
										<button onClick={() => decrease(item._id)}>-</button>
										<p>{item.count}x</p>
										<button onClick={() => increase(item._id)}>+</button>
									</div>
								</div>
							</div>
						))}
					</div>
					<button onClick={() => navigate('/checkout')}>Checkout</button>
				</div>
			</div>
		</section>
	)
}

export default Orders
