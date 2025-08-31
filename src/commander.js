class Commander {
  constructor(socket, host, port) {
    this.socket = socket;
    this.host = host;
    this.port = port;
  }

  sendInitComamnd() {
    return new Promise((resolve, reject) => {
      this.socket.send(
        "command",
        0,
        "command".length,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendTakeOff() {
    return new Promise((resolve, reject) => {
      this.socket.send(
        "takeoff",
        0,
        "takeoff".length,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendLand() {
    return new Promise((resolve, reject) => {
      this.socket.send(
        "land",
        0,
        "land".length,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendForward(distance = 15) {
    return new Promise((resolve, reject) => {
      this.socket.send(
        `forward ${distance}`,
        0,
        `forward ${distance}`,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendBack(distance = 15) {
    return new Promise((resolve, reject) => {
      this.socket.send(
        `back ${distance}`,
        0,
        `back ${distance}`,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }
  sendRight(distance = 15) {
    return new Promise((resolve, reject) => {
      this.socket.send(
        `right ${distance}`,
        0,
        `right ${distance}`,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendLeft(distance = 15) {
    return new Promise((resolve, reject) => {
      this.socket.send(
        `left ${distance}`,
        0,
        `left ${distance}`,
        this.port,
        this.host,
        (err) => {
          if (err) {
            return reject(err);
          }
          return resolve();
        }
      );
    });
  }

  sendFlip() {
    return new Promise((resolve, reject) => {
      this.socket.send("flip b", 0, "flip b", this.port, this.host, (err) => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
    });
  }

  getBattery() {
    return new Promise((resolve, reject) => {
      this.socket.send("battery", 0, "battery", this.port, this.host, (err) => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
    });
  }
}

module.exports = Commander;