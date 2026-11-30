import type { Direction, Position, Session } from "../core/mod.ts";
import type { BoardInput } from "./tileClicks.ts";
import type { Controller } from "./controllers.ts";

function directionToward(
  player: Position,
  at: Position,
): Direction | undefined {
  const dx = at.x - player.x;
  const dy = at.y - player.y;
  if (dx === 0 && dy === -1) return "up";
  if (dx === 0 && dy === 1) return "down";
  if (dx === -1 && dy === 0) return "left";
  if (dx === 1 && dy === 0) return "right";
  return undefined;
}

export const clickToMove: Controller = {
  label: "Click a neighboring tile",
  attach(session: Session, board: BoardInput): () => void {
    return board.onTileClick((at) => {
      const player = session.getState().puzzle.player;
      const direction = directionToward(player, at);
      if (direction) session.dispatch({ kind: "move", direction });
    });
  },
};
