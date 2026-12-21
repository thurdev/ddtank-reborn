// Gerado de `im/PlayerStateItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDropListCell } from "../com/pickgliss/ui/controls/cell/IDropListCell";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PlayerStateItem extends Sprite {
  declare _date: PlayerState;
  declare _stateID: number;
  declare _icon: Bitmap;
  declare _overBg: Bitmap;
  declare _stateName: FilterFrameText;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    this.initView();
  }

  initView(): void {
    this.graphics.beginFill(16777215, 0);
    this.graphics.drawRect(0, 0, 80, 22);
    this.graphics.endFill();
    this._overBg = ComponentFactory.Instance.creatBitmap("sset.IM.stateItemOverBgAsset");
    this.addChild(this._overBg);
    this._overBg.visible = false;
    this._stateName = ComponentFactory.Instance.creatComponentByStylename("IM.stateItem.stateName");
    this.addChild(this._stateName);
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  getCellValue(): any {
    return this._date;
  }

  setCellValue(param1: any): void {
    this._date = param1;
    this.update();
  }

  update(): void {
    if (this._icon == null) {
      this._icon = this.creatIcon();
      this.addChild(this._icon);
      this._icon.x = 0;
      this._icon.y = 1;
    }
    this._stateName.text = this._date.convertToString();
  }

  __out(param1: MouseEvent): void {
    this._overBg.visible = false;
  }

  __over(param1: MouseEvent): void {
    this._overBg.visible = true;
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    this._selected = param1;
  }

  creatIcon(): Bitmap {
    switch (this._date.StateID) {
      case PlayerState.ONLINE:
        return ComponentFactory.Instance.creatBitmap("asset.IM.onlineIconAsset");
      case PlayerState.AWAY:
        return ComponentFactory.Instance.creatBitmap("asset.IM.awayIconAsset");
      case PlayerState.BUSY:
        return ComponentFactory.Instance.creatBitmap("asset.IM.busyIconAsset");
      case PlayerState.NO_DISTRUB:
        return ComponentFactory.Instance.creatBitmap("asset.IM.noDistrubIconAsset");
      case PlayerState.SHOPPING:
        return ComponentFactory.Instance.creatBitmap("asset.IM.shoppingIconAsset");
      default:
        return null;
    }
  }

  get height(): number {
    return 22;
  }

  get width(): number {
    return 80;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    ObjectUtils.disposeObject(this._overBg);
    this._overBg = null;
    ObjectUtils.disposeObject(this._stateName);
    this._stateName = null;
    this._date = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(PlayerStateItem, "im.PlayerStateItem", {
  implements: [IDropListCell, Disposeable],
  fields(this: PlayerStateItem) {
    this._date ??= null;
    this._stateID ??= 0;
    this._icon ??= null;
    this._overBg ??= null;
    this._stateName ??= null;
    this._selected ??= false;
  },
  describe: "a:selected:Boolean:readwrite;a:height:Number:readonly;a:width:Number:readonly",
});
