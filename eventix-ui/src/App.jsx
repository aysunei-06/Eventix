import Layout from './components/layout/Layout';
import Home from './pages/Home/Home';
// When routing is added (react-router-dom), replace this with <Routes>
// and mount Home at "/", EventDetails at "/event/:id", Cart at "/cart", etc.

export default function App() {
  return (
    <Layout>
      <Home />
    </Layout>
  );
}
