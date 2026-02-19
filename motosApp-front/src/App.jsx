import { BrowserRouter, Routes, Route } from 'react-router-dom';
import OrdersList from './pages/OrdersList';
import CreateOrder from './pages/CreateOrder';
import OrderDetail from './pages/OrderDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OrdersList />} />
        <Route path="/create-order" element={<CreateOrder />} />
        <Route path="/orders/:id" element={<OrderDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;