import { BrowserRouter, useRoutes } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

const Rutas = () => useRoutes(AppRoutes);

const App = () => {
  return (
    <BrowserRouter>
      <Rutas />
    </BrowserRouter>
  );
};

export default App;