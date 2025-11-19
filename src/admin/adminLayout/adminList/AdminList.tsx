import { useOrders } from '../../../hooks/order/useOrders'
import scss from './adminList.module.scss'

const AdminList = () => {
	const { orders, removeFromOrder, increase } = useOrders()

	return (
		<div className={scss.container}>
			<h1>Admin List</h1>
			<div className={scss.list}>
				{orders.map((el) => (
					<div key={el._id} className={scss.card}>
						<img
							src={
								el.image ||
								'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiPe_a6tU5ckjz7T8L78xZk_4c8k_lFNp-gg&s'
							}
							alt={el.name}
						/>
						<div className={scss.title}>
							<h3>{el.name}</h3>
							<h3>${el.price}</h3>
						</div>
						<div className={scss.btns}>
							<button onClick={() => removeFromOrder(el._id)}>Delete</button>
							<button onClick={() => increase(el._id)}>Edit</button>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default AdminList
