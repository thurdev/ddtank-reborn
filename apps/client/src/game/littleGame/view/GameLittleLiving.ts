// Gerado de `littleGame/view/GameLittleLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ICharacter } from "../../character/ICharacter";
import { CharacterFactory } from "../../CharacterFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import { Point } from "@ddt/flash/geom/Point";
import { LittleGameManager } from "../LittleGameManager";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { DirectionType } from "../data/DirectionType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { LittleLiving } from "../model/LittleLiving";

export class GameLittleLiving extends Sprite {
  declare isMove: boolean;
  declare _living: LittleLiving;
  declare _body: DisplayObject;
  declare _hitArea: Sprite;
  declare _realRender: boolean;

  constructor(living: LittleLiving) {
    var $pre__living: LittleLiving = null;
    $pre__living = living;
    super(...$pre(new.target, { "_living": $pre__living }, []) as []);
    $init(this);
    this.buttonMode = true;
    this.configUI();
    this.addEvent();
    this.mouseEnabled = false;
  }

  get realRender(): boolean {
    return this._realRender;
  }

  set realRender(value: boolean) {
    if (this._realRender == value) {
      return;
    }
    this._realRender = value;
    (this._body as typeof this._body & ICharacter).realRender = value;
  }

  setInhaled(val: boolean): void {
  }

  get lock(): boolean {
    return this._living && this._living.lock;
  }

  set lock(val: boolean) {
    if (this._living) {
      this._living.lock = val;
    }
  }

  get inGame(): boolean {
    return this._living && this._living.inGame;
  }

  toString(): string {
    return this._living.toString();
  }

  configUI(): void {
    this.x = this._living.pos.x * this._living.speed;
    this.y = this._living.pos.y * this._living.speed;
    this.createBody();
  }

  createBody(): void {
    var ch: ICharacter = null;
    ch = null;
    ch = CharacterFactory.Instance.creatChacrater(this._living._modelID);
    ch.soundEnabled = false;
    this._body = this.addChild($as(ch, DisplayObject));
    this._body.x = -ch.registerPoint.x;
    this._body.y = -ch.registerPoint.y;
    this._hitArea = new Sprite();
    this._hitArea.buttonMode = true;
    this.addChild(this._hitArea);
    this._hitArea.graphics.clear();
    this._hitArea.graphics.beginFill(11141120, 0);
    this._hitArea.graphics.drawRect(ch.rect.x, ch.rect.y, ch.rect.width, ch.rect.height);
    this._hitArea.graphics.endFill();
    this.__directionChanged(null);
    this._living.bornLife = ch.getActionFrames("born");
    this._living.dieLife = ch.getActionFrames("die");
    if (this._living.currentAction) {
      ch.doAction(this._living.currentAction);
    }
    else {
      ch.doAction("stand");
    }
  }

  addEvent(): void {
    if (this._hitArea != null) {
      this._hitArea.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "onOver"));
      this._hitArea.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "onOut"));
      this._hitArea.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    }
    this._living.addEventListener(LittleLivingEvent.PosChenged, $m(this, "__posChanged"));
    this._living.addEventListener(LittleLivingEvent.DirectionChanged, $m(this, "__directionChanged"));
    this._living.addEventListener(LittleLivingEvent.DoAction, $m(this, "__doAction"));
  }

  __click(event: MouseEvent): void {
    if (this.parent) {
      if (Point.distance(LittleGameManager.Instance.Current.selfPlayer.pos, this._living.pos) <= 20) {
        LittleGameManager.Instance.livingClick(LittleGameManager.Instance.Current, this._living, this.parent.mouseX, this.parent.mouseY);
        event.stopPropagation();
      }
    }
  }

  onOver(event: MouseEvent): void {
    this.filters = [new GlowFilter(16711680, 1, 24, 24, 2)];
  }

  onOut(event: MouseEvent): void {
    this.filters = [];
  }

  __doAction(event: LittleLivingEvent): void {
    if (!this.lock && this._body) {
      (this._body as typeof this._body & ICharacter).doAction(this._living.currentAction);
    }
  }

  __directionChanged(event: LittleLivingEvent): void {
    if (!this.lock && this._living && this._body) {
      if (this._living.direction == DirectionType.LEFT_DOWN || this._living.direction == DirectionType.RIGHT_UP) {
        this._body.scaleX = 1;
      }
      else {
        this._body.scaleX = -1;
      }
      this.centerBody();
    }
  }

  centerBody(): void {
    var ch: ICharacter = $as(this._body, ICharacter);
    if (this._body && ch) {
      this._body.x = this._body.scaleX == 1 ? Number(Number(-ch.registerPoint.x)) : Number(Number(ch.registerPoint.x));
    }
  }

  __posChanged(event: LittleLivingEvent): void {
    if (!this.lock) {
      this.x = this._living.pos.x * this._living.speed;
      this.y = this._living.pos.y * this._living.speed + this._living.gridIdx;
      this.isMove = true;
    }
  }

  get living(): LittleLiving {
    return this._living;
  }

  removeEvent(): void {
    if (this._hitArea != null) {
      this._hitArea.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "onOver"));
      this._hitArea.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "onOut"));
      this._hitArea.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    }
    this._living.removeEventListener(LittleLivingEvent.PosChenged, $m(this, "__posChanged"));
    this._living.removeEventListener(LittleLivingEvent.DirectionChanged, $m(this, "__directionChanged"));
    this._living.removeEventListener(LittleLivingEvent.DoAction, $m(this, "__doAction"));
  }

  dispose(): void {
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._living = null;
    (this._body as typeof this._body & ICharacter).dispose();
    this._body = null;
    ObjectUtils.disposeObject(this._hitArea);
    this._hitArea = null;
  }

}
$class(GameLittleLiving, "littleGame.view.GameLittleLiving", {
  implements: [Disposeable],
  fields(this: GameLittleLiving) {
    this.isMove = false;
    this._living ??= null;
    this._body ??= null;
    this._hitArea ??= null;
    this._realRender ??= false;
  },
  describe: "v:isMove:Boolean;a:realRender:Boolean:readwrite;a:lock:Boolean:readwrite;a:inGame:Boolean:readonly;a:living:littleGame.model::LittleLiving:readonly",
});
