# Drone-cli
Uma CLI simples em Node.js para controlar o drone DJI Tello utilizando o SDK oficial via UDP.

## O que esta CLI é capaz de fazer?
- Conecta ao DJI Tello (IP 192.168.10.1, porta 8889).
- Envia o comando inicial command para ativar o modo SDK.
- Permite controlar o drone digitando comandos no terminal.
- Mostra as respostas do drone em tempo real.

## Comandos disponiveis
| Comando          | Ação                             | Exemplo      |
| ---------------- | -------------------------------- | ------------ |
| `takeoff`        | Decola o drone                   | `takeoff`    |
| `land`           | Pousa o drone                    | `land`       |
| `forward <dist>` | Move para frente `<dist>` cm     | `forward 50` |
| `back <dist>`    | Move para trás `<dist>` cm       | `back 30`    |
| `right <dist>`   | Move para a direita `<dist>` cm  | `right 40`   |
| `left <dist>`    | Move para a esquerda `<dist>` cm | `left 40`    |
| `flip`           | Faz um backflip                  | `flip`       |
| `battery`        | Mostra o nível de bateria        | `battery`    |
| `exit` / `quit`  | Encerra a CLI                    | `quit`       |
