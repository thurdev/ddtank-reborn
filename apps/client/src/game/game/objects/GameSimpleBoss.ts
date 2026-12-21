// Gerado de `game/objects/GameSimpleBoss.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { GameTurnedLiving } from "./GameTurnedLiving";
import { SimpleBoss } from "../model/SimpleBoss";
import { Living } from "../model/Living";
import { ChatBallBoss } from "../../ddt/view/chat/chatBall/ChatBallBoss";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ChangeDirectionAction } from "../actions/ChangeDirectionAction";
import { Player } from "../model/Player";
import { MonsterShootBombAction } from "../actions/MonsterShootBombAction";
import { Event } from "@ddt/flash/events/Event";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { LivingEvent } from "../../ddt/events/LivingEvent";
import type { Map } from "../../phy/maps/Map";

export class GameSimpleBoss extends GameTurnedLiving {
  declare bombList: any[];
  declare shootEvt: CrazyTankSocketEvent;
  declare shoots: any[];

  constructor(param1: SimpleBoss) {
    super(param1);
    param1.defaultAction = Living.STAND_ACTION;
  }

  initView(): void {
    this.initMovie();
    this.initFreezonRect();
    super.initView();
    this._nickName.x -= 2;
    this._nickName.y += 2;
  }

  initChatball(): void {
    this._chatballview = new ChatBallBoss();
    this._originalHeight = this.height;
    this._originalWidth = this.width;
    this.addChild(this._chatballview);
  }

  initFreezonRect(): void {
    this._effRect = new Rectangle(-10, 35, this.bodyWidth * 1.3, this.bodyHeight * 1.4);
  }

  __forzenChanged(param1: LivingEvent): void {
    if (this._info.isFrozen) {
      this.effectForzen = $as(ComponentFactory.Instance.creatCustomObject("asset.gameFrostEffectAsset"), MovieClip);
      this.effectForzen.width = this._effRect.width;
      this.effectForzen.height = this._effRect.height;
      this.effectForzen.x = this._effRect.x;
      this.effectForzen.y = this._effRect.y;
      this.addChild(this.effectForzen);
    }
    else if (this.effectForzen) {
      this.removeChild(this.effectForzen);
      this.effectForzen = null;
    }
  }

  __dirChanged(param1: LivingEvent): void {
    this._info.act(new ChangeDirectionAction(this, this._info.direction));
  }

  setMap(param1: Map): void {
    super.setMap(param1);
    if (param1) {
      this.__posChanged(null);
    }
  }

  __shoot(param1: LivingEvent): void {
    this.map.act(new MonsterShootBombAction(this, param1.paras[0], param1.paras[1], Player.SHOOT_INTERVAL));
  }

  __attackingChanged(param1: LivingEvent): void {
  }

  __posChanged(param1: LivingEvent): void {
    super.__posChanged(param1);
  }

  get simpleBoss(): SimpleBoss {
    return $as(this.info, SimpleBoss);
  }

  __bloodChanged(param1: LivingEvent): void {
    if (param1.paras[0] == 0) {
      if (this._actionMovie != null) {
        this._actionMovie.doAction(Living.RENEW, super.__bloodChanged, [param1]);
      }
    }
    else if (param1.paras[0] == 10) {
      super.__bloodChanged(param1);
    }
    else {
      if (param1.paras[0] == 5) {
        this.updateBloodStrip();
        return;
      }
      super.__bloodChanged(param1);
      if (this._info.State != 1) {
        this.doAction(Living.CRY_ACTION);
      }
    }
  }

  __die(param1: LivingEvent): void {
    if (this.isMoving()) {
      this.stopMoving();
    }
    super.__die(param1);
    if (this._info.typeLiving == 6) {
      this._actionMovie.doAction("specialDie");
      return;
    }
    if (param1.paras[0]) {
      if (this._info.typeLiving == 5) {
        this._actionMovie.doAction(Living.DIE_ACTION, $m(this, "clearEnemy"));
      }
      else {
        this._actionMovie.doAction(Living.DIE_ACTION, $m(this, "dispose"));
      }
    }
    else if (this._info.typeLiving == 5) {
      this.clearEnemy();
    }
    else {
      this.dispose();
    }
    this._isDie = true;
  }

  clearEnemy(): void {
    this.removeListener();
    this.deleteSmallView();
  }

  __changeState(param1: LivingEvent): void {
    if (this._info.State == 1) {
      this.doAction(Living.ANGRY_ACTION);
    }
    else {
      this.doAction(Living.STAND_ACTION);
    }
  }

  dispose(): void {
    if (this._chatballview.visible && this._chatballview.parent) {
      this._chatballview.addEventListener(Event.COMPLETE, $m(this, "__disposeLater"));
      return;
    }
    if (this.map && this.map.currentPlayer == this._info) {
      this.map.currentPlayer = null;
    }
    super.dispose();
  }

  __disposeLater(param1: Event): void {
    this._chatballview.removeEventListener(Event.COMPLETE, $m(this, "__disposeLater"));
    this.dispose();
  }

}
$class(GameSimpleBoss, "game.objects.GameSimpleBoss", {
  fields(this: GameSimpleBoss) {
    this.bombList ??= null;
    this.shootEvt ??= null;
    this.shoots ??= null;
    this.bombList = [];
    this.shoots = [];
  },
  describe: "a:simpleBoss:game.model::SimpleBoss:readonly",
});
