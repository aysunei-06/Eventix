import { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import { startSignalR } from "./services/signalR";

export default function App() {
  useEffect(() => {
    startSignalR();
  }, []);

  return <AppRouter />;
}