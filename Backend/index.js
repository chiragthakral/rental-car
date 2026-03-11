import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose';
import Car from './models/Car.js';
import Order from './models/Order.js';
import carRoutes from './routes/carRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/rentalCar')
.then(()=>console.log("mongodb connected with backend"))
.catch((err)=>console.log(err));

app.use('/car/',carRoutes);
app.use('/car/details',carRoutes);

app.use('/order',orderRoutes);
app.use('/car/order/details',orderRoutes);




app.delete('/delete/:id', async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json({ msg: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



app.put('/update/:id', async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.listen(3000, () => console.log("serve is running on 3000 port"));





app.post('/orders', async (req, res) => {
  const { carId, customerName, email, phone, address, bookingDate, pickupLocation, dropLocation } = req.body;

  let existing = await Order.find({cardId:carId});

  // if (!existing) {
  //   existing.quantity += 1;
  //   return res.json({ msg: "Quantity updated for existing item" });
  // }

  const order = new Order({ carId, customerName, email, phone, address, bookingDate, pickupLocation, dropLocation });
  order.save();
  res.json({ msg: "Item added to order" });
});




