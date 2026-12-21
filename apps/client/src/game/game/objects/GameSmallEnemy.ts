// Gerado de `game/objects/GameSmallEnemy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { GameLiving } from "./GameLiving";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { SmallEnemy } from "../model/SmallEnemy";
import { Living } from "../model/Living";
import { SimpleBomb } from "./SimpleBomb";
import { Player } from "../model/Player";
import { MonsterShootBombAction } from "../actions/MonsterShootBombAction";
import { StringObject } from "../../road7th/data/StringObject";
import type { Map } from "../../phy/maps/Map";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";

export class GameSmallEnemy extends GameLiving {
  declare _bombEvent: LivingEvent;
  declare _noDispose: boolean;
  declare _disposedOverTurns: boolean;

  constructor(param1: SmallEnemy) {
    super(param1);
    param1.defaultAction = "stand";
  }

  initView(): void {
    super.initView();
    this.initMovie();
  }

  setMap(param1: Map): void {
    super.setMap(param1);
    if (param1) {
      this.__posChanged(null);
    }
  }

  get smallEnemy(): SmallEnemy {
    return $as(this.info, SmallEnemy);
  }

  __bloodChanged(param1: LivingEvent): void {
    super.__bloodChanged(param1);
    if (param1.value - param1.old < 0) {
      this.doAction(Living.CRY_ACTION);
    }
  }

  __die(param1: LivingEvent): void {
    if (this.isMoving()) {
      this.stopMoving();
    }
    super.__die(param1);
    if (param1.paras[0]) {
      if (this._info.typeLiving == 2) {
        this._actionMovie.doAction(Living.DIE_ACTION, $m(this, "clearEnemy"));
      }
      else if (this._noDispose) {
        this._actionMovie.doAction(Living.DIE_ACTION);
      }
      else {
        this._actionMovie.doAction(Living.DIE_ACTION, $m(this, "dispose"));
      }
    }
    else if (this._info.typeLiving == 2) {
      this.clearEnemy();
    }
    else {
      this.dispose();
    }
    this._chatballview.dispose();
    this._isDie = true;
  }

  collidedByObject(param1: PhysicalObj): void {
    if ($is(param1, SimpleBomb)) {
      this.info.isHidden = false;
    }
  }

  fitChatBallPos(): void {
    this._chatballview.x = 20;
    this._chatballview.y = -50;
    if (!this.actionMovie["popupPos"]) {
      return;
    }
    super.fitChatBallPos();
  }

  clearEnemy(): void {
    this.removeEvents(true);
    this.deleteSmallView();
  }

  removeEvents(param1: boolean = false): void {
    super.removeListener();
    if (param1) {
      this._info.addEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__beginNewTurn"));
    }
  }

  __shoot(param1: LivingEvent): void {
    this.map.act(new MonsterShootBombAction(this, param1.paras[0], param1.paras[1], Player.SHOOT_INTERVAL));
  }

  __beginNewTurn(param1: LivingEvent): void {
    if (!this._disposedOverTurns) {
      return;
    }
    if (this._isDie) {
      ++this._turns;
    }
    if (this._turns >= 5) {
      this.dispose();
    }
  }

  dispose(): void {
    this._info.dispose();
    super.dispose();
  }

  setProperty(param1: string, param2: string): void {
    var _loc3_: StringObject = new StringObject(param2);
    super.setProperty(param1, param2);
    switch (param1) {
      case "disposedOverTurns":
        this._disposedOverTurns = _loc3_.getBoolean();
        break;
      case "noDispose":
        this._noDispose = _loc3_.getBoolean();
    }
  }

}
$class(GameSmallEnemy, "game.objects.GameSmallEnemy", {
  fields(this: GameSmallEnemy) {
    this._bombEvent ??= null;
    this._noDispose = false;
    this._disposedOverTurns = true;
  },
  describe: "a:smallEnemy:game.model::SmallEnemy:readonly",
});
