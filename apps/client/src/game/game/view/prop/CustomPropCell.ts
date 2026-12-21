// Gerado de `game/view/prop/CustomPropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { PropCell } from "./PropCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { GameManager } from "../../GameManager";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { FightPropEevnt } from "../../../ddt/events/FightPropEevnt";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { FightControlBar } from "../control/FightControlBar";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { PropInfo } from "../../../ddt/data/PropInfo";

export class CustomPropCell extends PropCell {
  declare _deleteBtn: SimpleBitmapButton;
  declare _type: number;

  constructor(param1: string, param2: number, param3: number) {
    param2 |= 0; param3 |= 0;
    super(param1, param2);
    this._type = param3;
    this.mouseChildren = false;
    if (this._type) {
      this._tipInfo.valueType = null;
    }
  }

  configUI(): void {
    super.configUI();
    this._deleteBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.deletePropBtn");
  }

  drawLayer(): void {
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._deleteBtn.parent) {
      this.removeChild(this._deleteBtn);
    }
    this.x = this._x;
    this.y = this._y;
    this.scaleX = this.scaleY = 1;
    this._shortcutKeyShape.scaleX = this._shortcutKeyShape.scaleY = 1;
    if (this._tweenMax) {
      this._tweenMax.pause();
    }
    this.filters = null;
  }

  __mouseOver(param1: MouseEvent): void {
    if (GameManager.Instance.Current.mapIndex != 1405) {
      if (this._info && !(RoomManager.Instance.current && RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) && this._info.TemplateID != 10471) {
        this.addChild(this._deleteBtn);
      }
    }
    super.__mouseOver(param1);
  }

  addEvent(): void {
    super.addEvent();
    this.addEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  __deleteClick(param1: MouseEvent): void {
  }

  deleteContainMouse(): boolean {
    var _loc1_: Rectangle = this._deleteBtn.getBounds(this);
    return _loc1_.contains(this.mouseX, this.mouseY);
  }

  deleteProp(): void {
    this.dispatchEvent(new FightPropEevnt(FightPropEevnt.DELETEPROP));
  }

  __clicked(param1: MouseEvent): void {
    StageReferance.stage.focus = null;
    if (this._deleteBtn.parent && this.deleteContainMouse()) {
      this.deleteProp();
    }
    else {
      this.useProp();
    }
  }

  set enabled(param1: boolean) {
    if (this._enabled != param1) {
      this._enabled = param1;
      if (!this._enabled) {
        if (this._asset) {
          this._asset.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        }
        this.__mouseOut(null);
      }
      else if (this._asset) {
        this._asset.filters = null;
      }
    }
  }

  useProp(): void {
    if (this._info != null) {
      this.dispatchEvent(new FightPropEevnt(FightPropEevnt.USEPROP));
    }
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  set info(param1: PropInfo) {
    super.info = param1;
    if (this._info == null) {
      this.__mouseOut(null);
    }
  }

  setPossiton(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    super.setPossiton(param1, param2);
    this.x = this._x;
    this.y = this._y;
  }

  dispose(): void {
    if (this._deleteBtn) {
      ObjectUtils.disposeObject(this._deleteBtn);
      this._deleteBtn = null;
    }
    super.dispose();
  }

  get tipDirctions(): string {
    if (this._type != FightControlBar.LIVE) {
      return "4,5,7,1,6,2";
    }
    return super.tipDirctions;
  }

  get enabled(): any { return super.enabled; }
  get info(): any { return super.info; }
  set tipDirctions(value: any) { super.tipDirctions = value; }
}
$class(CustomPropCell, "game.view.prop.CustomPropCell", {
  fields(this: CustomPropCell) {
    this._deleteBtn ??= null;
    this._type ??= 0;
  },
  describe: "a:enabled:Boolean:writeonly;a:info:ddt.data::PropInfo:writeonly;a:tipDirctions:String:readonly",
});
