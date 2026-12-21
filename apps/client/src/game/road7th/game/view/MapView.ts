// Gerado de `road7th/game/view/MapView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { Map } from "../../../phy/maps/Map";
import { AnimationSet } from "../animations/AnimationSet";
import { ActionManager } from "../actions/ActionManager";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Ground } from "../../../phy/maps/Ground";
import { Global } from "../../core/Global";
import { AnimationLevel } from "../animations/AnimationLevel";
import { BaseSetCenterAnimation } from "../animations/BaseSetCenterAnimation";
import { GameManager } from "../../manager/GameManager";
import { MapEvent } from "../../events/MapEvent";
import type { GameInfo } from "../model/GameInfo";
import type { BaseAction } from "../actions/BaseAction";
import type { GameLocalPlayer } from "../object/GameLocalPlayer";
import type { Physics } from "../../../phy/object/Physics";

export class MapView extends Map {
  declare _game: GameInfo;
  declare _animateSet: AnimationSet;
  declare _minX: number;
  declare _minY: number;
  declare _actionManager: ActionManager;
  declare _x: number;
  declare _y: number;

  constructor(game: GameInfo) {
    var $pre__game: GameInfo = null;
    $pre__game = game;
    var skyBitmap: Bitmap = new Bitmap($pre__game.map.backData);
    var stone: Ground = Boolean($pre__game.map.deadData) ? new Ground($pre__game.map.deadData.clone(), false) : null;
    super(...$pre(new.target, { "_game": $pre__game }, [skyBitmap, null, stone]) as [any, any, any]);
    this._minX = -this.bound.width + Global.stageWidth;
    this._minY = -this.bound.height + Global.stageHeight;
    this._animateSet = new AnimationSet(this, Global.stageWidth, Global.stageHeight);
    this.setCenter(this._game.map.ForegroundWidth / 2, this._game.map.ForegroundHeight / 2, false);
  }

  setCenter(px: number, py: number, isTween: boolean): void {
    px = +px; py = +py;
    this._animateSet.addAnimation(new BaseSetCenterAnimation(px, py, 50, !isTween, AnimationLevel.MIDDLE));
  }

  livingSetCenter(px: number, py: number, isTween: boolean, priority: number = 2, data: any = null): void {
    px = +px; py = +py; priority |= 0;
    if (Boolean(this._animateSet)) {
      this._animateSet.addAnimation(new BaseSetCenterAnimation(px, py, 25, !isTween, priority, 0, data));
    }
  }

  act(action: BaseAction): void {
    this._actionManager.act(action);
  }

  spellKill(player: GameLocalPlayer): void {
  }

  get minX(): number {
    return -this.bound.width + Global.stageWidth;
  }

  get minY(): number {
    return -this.bound.height + Global.stageHeight;
  }

  get animateSet(): AnimationSet {
    return this._animateSet;
  }

  update(): void {
    super.update();
    this._actionManager.execute();
    GameManager.Instance.update();
    if (this._animateSet.update()) {
      this.updateSky();
    }
  }

  updateSky(): void {
    var _skyHScalePercent: number = (this.sky.height * this.scaleY - Global.stageHeight) / (this.bound.height * this.scaleY - Global.stageHeight);
    var _skyWScalePercent: number = (this.sky.width * this.scaleX - Global.stageWidth) / (this.bound.width * this.scaleX - Global.stageWidth);
    _skyHScalePercent = Number(isNaN(_skyHScalePercent) || _skyHScalePercent == Number.NEGATIVE_INFINITY || _skyHScalePercent == Number.POSITIVE_INFINITY ? 1 : Number(_skyHScalePercent));
    _skyWScalePercent = Number(isNaN(_skyWScalePercent) || _skyWScalePercent == Number.NEGATIVE_INFINITY || _skyWScalePercent == Number.POSITIVE_INFINITY ? 1 : Number(_skyWScalePercent));
    this._sky.y = -this.y + this.y * _skyHScalePercent;
    var skyX: number = -this.x + this.x * _skyWScalePercent;
    if (skyX + this._sky.width > this.width) {
      this._sky.x = this.width - this._sky.width;
    }
    else {
      this._sky.x = skyX;
    }
    this.dispatchEvent(new MapEvent(MapEvent.Update));
  }

  addPhysical(phyobj: Physics): void {
    super.addPhysical(phyobj);
    this.dispatchEvent(new MapEvent(MapEvent.AddThing, phyobj));
  }

  removePhysical(phy: Physics): void {
    super.removePhysical(phy);
    this.dispatchEvent(new MapEvent(MapEvent.RemoveThing, phy));
  }

  set x(value: number) {
    value = +value;
    value = Number(value < this.minX ? Number(this.minX) : (value > 0 ? 0 : Number(value)));
    this._x = value;
    this._game.map.x = value;
    super.x = this._x;
  }

  set y(value: number) {
    value = +value;
    value = Number(value < this.minY ? Number(this.minY) : (value > 0 ? 0 : Number(value)));
    this._y = value;
    this._game.map.y = value;
    super.y = this._y;
  }

  get x(): number {
    return this._x;
  }

  get y(): number {
    return this._y;
  }

  setX(value: number): void {
    value = +value;
    value = Number(value < this.minX ? Number(this.minX) : (value > 0 ? 0 : Number(value)));
    this._x = value;
    this._game.map.x = value;
    super.x = this._x;
  }

  setY(value: number): void {
    value = +value;
    value = Number(value < this.minY ? Number(this.minY) : (value > 0 ? 0 : Number(value)));
    this._y = value;
    this._game.map.y = value;
    super.y = this._y;
  }

}
$class(MapView, "road7th.game.view.MapView", {
  fields(this: MapView) {
    this._game ??= null;
    this._animateSet ??= null;
    this._minX ??= NaN;
    this._minY ??= NaN;
    this._actionManager = new ActionManager();
    this._x = 0;
    this._y = 0;
  },
  describe: "a:animateSet:road7th.game.animations::AnimationSet:readonly;a:x:Number:readwrite;a:y:Number:readwrite",
});
