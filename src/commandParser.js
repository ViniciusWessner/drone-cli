class CommandParser {
  constructor(drone) {
    this.ParserCommand = function ParserCommand(line) {
      if (line === "takeoff") {
        drone.onTakeoff(line);
        return true;
      }
      if (line === "land") {
        drone.onLand(line);
        return true;
      }
      if (line.startsWith("forward")) {
        const [, distance] = line.split(" ");
        drone.onForward(distance);
        return true;
      }
      if (line.startsWith("back")) {
        const [, distance] = line.split(" ");
        drone.onBack(distance);
        return true;
      }
      if (line.startsWith("right")) {
        const [, distance] = line.split(" ");
        drone.onRight(distance);
        return true;
      }
      if (line.startsWith("left")) {
        const [, distance] = line.split(" ");
        drone.onLeft(distance);
        return true;
      }
      if (line === "battery") {
        drone.onBattery(line);
        return true;
      }
      if (line === "flip") {
        drone.onFlip(line);
        return true;
      }
      return false;
    };
  }
}

module.exports = CommandParser;
