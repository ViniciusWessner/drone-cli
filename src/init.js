const readline = require("readline");
const { createSocket } = require("dgram");
const CommandParser = require("./commandParser");
const Commander = require("./commander");
const config = require("./config")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const DRONE_CMD_PORT = config.DRONE_CMD_PORT || 8889;
const DRONE_HOST = config.DRONE_HOST ||"192.168.10.1";

const getSocket = () => {
  const socket = createSocket("udp4");
  socket.bind(DRONE_CMD_PORT);
  return socket;
};

(async function start() {
  const socket = getSocket();
  const cmder = new Commander(socket, DRONE_HOST, DRONE_CMD_PORT);

  await cmder.sendInitComamnd();
  const cmdp = new CommandParser({
    onTakeoff: async () => {
      await cmder.sendTakeOff();
    },
    onLand: async () => {
      await cmder.sendLand();
    },
    onForward: async (distance) => {
      await cmder.sendForward(distance);
    },
    onBack: async (distance) => {
      await cmder.sendBack(distance);
    },
    onRight: async (distance) => {
      await cmder.sendRight(distance);
    },
    onLeft: async (distance) => {
      await cmder.sendLeft(distance);
    },
    onBattery: async () => {
      await cmder.getBattery();
    },
    onFlip: async () => {
      await cmder.sendFlip();
    },
  });
  console.log("Drone ready, type 'help' for commands");
  socket.on("message", (msg) => {
    console.log(`DJI Tello: ${msg.toString()}`);
  });
  socket.on("error", (err) => {
    console.log(`DJI Tello ERROR: ${err()}`);
  });
  socket.on("listening", (msg) => {
    console.log(`Socket is Listening`);
  });

  console.log("Digite um comando");

  rl.on("line", (line) => {
    if (!cmdp.ParserCommand(line)) {
      if (line === "exit" || line === "quit") {
        console.log("Bye bye");
        rl.close();
        socket.close();
        process.exit(0);
      }
      console.log(`Comando desconhecido`);
    }
  });
})();
