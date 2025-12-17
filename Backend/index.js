import express from 'express'
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors());
let data = {
  "Cars": [
    {
      id: 1,
      name: 'Toyota Fortuner',
      model: '2023 Model',
      rate: 4500,
      service: 'Premium SUV with top-tier comfort',
      quality: 'Excellent',
      image: 'https://th.bing.com/th/id/OIP.Gmi5PdKMnQTY9zlougHV3QHaEc?w=274&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 2,
      name: 'Mahindra Thar',
      model: '2024 Model',
      rate: 3500,
      service: 'Adventure SUV perfect for off-road',
      quality: 'Excellent',
      image: 'https://th.bing.com/th/id/OIP.x9BcXnQkTu1ro1koUmzvEwHaEK?w=300&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 3,
      name: 'BMW X5',
      model: '2023 Model',
      rate: 9000,
      service: 'Luxury SUV with premium features',
      quality: 'Premium',
      image: 'https://th.bing.com/th/id/OIP.upHy-gvvwZH9h-WkBT9B7QHaE7?w=292&h=193&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 4,
      name: 'Audi A6',
      model: '2023 Model',
      rate: 8000,
      service: 'Luxury sedan with smooth performance',
      quality: 'Premium',
      image: 'https://tse1.mm.bing.net/th/id/OIP.1ivF2kyozJrqT-UsLzFTIwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id: 5,
      name: 'Mercedes-Benz C-Class',
      model: '2024 Model',
      rate: 9500,
      service: 'Elegant sedan with high-end features',
      quality: 'Top Class',
      image: 'https://th.bing.com/th/id/OIP.D9mMVUIY3Ie7GIqqm8o8AAHaFj?w=251&h=189&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 6,
      name: 'Kia Seltos',
      model: '2022 Model',
      rate: 2500,
      service: 'Compact SUV with comfort & style',
      quality: 'Good',
      image: 'https://th.bing.com/th/id/OIP.sAzO_BhkVNHlGfqiJAEauwHaE8?w=267&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 7,
      name: 'Hyundai Creta',
      model: '2023 Model',
      rate: 2800,
      service: 'Most popular SUV with premium comfort',
      quality: 'Very Good',
      image: 'https://th.bing.com/th/id/OIP.daDXCSU9rqngkJgn7Ae-JwHaEK?w=296&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 8,
      name: 'Maruti Suzuki Swift',
      model: '2022 Model',
      rate: 1500,
      service: 'Economy car with great mileage',
      quality: 'Good',
      image: 'https://th.bing.com/th/id/OIP.8JDkcER4_iwccdRkIpmAIgHaDj?w=334&h=167&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 9,
      name: 'Range Rover Evoque',
      model: '2023 Model',
      rate: 12000,
      service: 'Luxury SUV with premium class',
      quality: 'Top Class',
      image: 'https://th.bing.com/th/id/OIP.GCcLAsAo4mG8f2ddKOI8zwHaEo?w=248&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 10,
      name: 'Honda Civic',
      model: '2021 Model',
      rate: 2200,
      service: 'Sporty sedan with smooth ride',
      quality: 'Very Good',
      image: 'https://th.bing.com/th/id/OIP.uCUGjYiFMgISKm00aV6bVQHaEo?w=256&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 11,
      name: 'Mahindra Scorpio N',
      model: '2024 Model',
      rate: 4000,
      service: 'Powerful SUV for long trips',
      quality: 'Excellent',
      image: 'https://images.carexpert.com.au/resize/3000/-/app/uploads/2023/10/2024-Mahindra-Scorpio-Review-CarExpert-7.jpeg'
    },
    {
      id: 12,
      name: 'Tata Harrier',
      model: '2023 Model',
      rate: 3200,
      service: 'Strong and stylish SUV',
      quality: 'Very Good',
      image: 'https://th.bing.com/th/id/OIP._GoOPADlePJuwcfiikftVQHaEQ?w=315&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 13,
      name: 'Volkswagen Polo',
      model: '2022 Model',
      rate: 1700,
      service: 'Compact and sporty hatchback',
      quality: 'Good',
      image: 'https://th.bing.com/th/id/OIP.6QmqVkr2lijXX-oUyq7fjwHaEK?w=291&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 14,
      name: 'Ford Endeavour',
      model: '2020 Model',
      rate: 5000,
      service: 'Powerful SUV with premium comfort',
      quality: 'Excellent',
      image: 'https://th.bing.com/th/id/OIP.Fxi6SEs_ViXIBSQuhNEY1QHaE8?w=251&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 15,
      name: 'Jeep Compass',
      model: '2022 Model',
      rate: 3000,
      service: 'Compact SUV with off-road ability',
      quality: 'Very Good',
      image: 'https://th.bing.com/th/id/OIP.G4_w21C0Ogat-9H2SQNVUAHaE8?w=260&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 16,
      name: 'Skoda Octavia',
      model: '2023 Model',
      rate: 3500,
      service: 'Stylish sedan with comfort',
      quality: 'Excellent',
      image: 'https://th.bing.com/th/id/OIP.dU_WFn_qcjWmDQU4fXtChgHaE8?w=311&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 17,
      name: 'Hyundai Verna',
      model: '2024 Model',
      rate: 2400,
      service: 'Premium sedan with refined design',
      quality: 'Very Good',
      image: 'https://th.bing.com/th/id/OIP.3bRlxwnsS3sIQDSc5ow6zAHaE0?w=235&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 18,
      name: 'Nissan Magnite',
      model: '2023 Model',
      rate: 1600,
      service: 'Budget-friendly compact SUV',
      quality: 'Good',
      image: 'https://th.bing.com/th/id/OIP.ggtbZtr4ESIKqwAJb1wXAQHaE8?w=281&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 19,
      name: 'Tesla Model 3',
      model: '2023 Model',
      rate: 15000,
      service: 'Electric sedan with futuristic tech',
      quality: 'Premium',
      image: 'https://th.bing.com/th/id/OIP.4S7iYwjv-P7nXK3n0qQtGQHaEd?w=313&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
    {
      id: 20,
      name: 'Porsche Cayenne',
      model: '2023 Model',
      rate: 20000,
      service: 'Ultra-luxury performance SUV',
      quality: 'Top Class',
      image: 'https://th.bing.com/th/id/OIP.RFzWV4lnhUvEBzzDWK2P2QHaEK?w=270&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
    },
  ]

}
// product api

app.get('/', (req, res) => {
  res.json(data);
})
let orders = [];


app.get('/orders', (req, res) => {
  res.json(orders);
});

app.get('/:id', (req, res) => {
  let product = data.Cars.find((item) => item.id == Number(req.params.id));
  res.send(product);
});

app.listen(3000, () => console.log("serve is running on 3000 port"));






app.post('/orders', (req, res) => {
  const { carId, customerName, email, phone, address, carName, carModel, bookingDate, pickupLocation, dropLocation } = req.body;

  let existing = orders.find(item => item.carId === carId);

  if (existing) {
    existing.quantity += 1;
    return res.json({ msg: "Quantity updated for existing item" });
  }

  orders.push({ carId, customerName, email, phone, address, carName, carModel, bookingDate, pickupLocation, dropLocation });

  res.json({ msg: "Item added to order" });
});




app.delete('/orders/delete/:id', (req, res) => {
  const id = Number(req.params.id);

  orders = orders.filter(item => item.id !== id);

  res.json({ msg: "Item removed from order" });
});

app.put('/orders/update/:id', (req, res) => {
  const id = Number(req.params.id);
  const { quantity } = req.body;

  let product = orders.find(item => item.id === id);

  if (!product) {
    return res.status(404).json({ msg: "Item not found" });
  }

  product.quantity = quantity;

  res.json({ msg: "Quantity updated", item: product });
});

