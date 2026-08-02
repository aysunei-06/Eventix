import * as signalR from "@microsoft/signalr";
import toast from "react-hot-toast";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://localhost:7192/notificationHub")
  .withAutomaticReconnect()
  .build();

connection.on("ReceiveNotification", (message) => {
  toast.success(message);
});

export const startSignalR = async () => {
  if (connection.state !== signalR.HubConnectionState.Disconnected) {
    return;
  }

  try {
    await connection.start();
    console.log("✅ SignalR Connected");
  } catch (err) {
    console.error("❌ SignalR Error:", err);
  }
};