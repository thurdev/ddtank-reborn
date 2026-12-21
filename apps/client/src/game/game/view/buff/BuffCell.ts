// Gerado de `game/view/buff/BuffCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BitmapSprite } from "../../../ddt/display/BitmapSprite";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { BitmapManager } from "../../../ddt/manager/BitmapManager";
import { PropTxtTipInfo } from "../../../ddt/view/tips/PropTxtTipInfo";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { BuffType } from "../../../ddt/data/BuffType";
import { PathManager } from "../../../ddt/manager/PathManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { FightContainerBuff } from "../../../ddt/data/FightContainerBuff";
import type { FightBuffInfo } from "../../../ddt/data/FightBuffInfo";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BitmapObject } from "../../../ddt/display/BitmapObject";
import type { Matrix } from "@ddt/flash/geom/Matrix";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BuffCell extends BitmapSprite {
  declare _info: FightBuffInfo;
  declare _bitmapMgr: BitmapManager;
  declare _tipData: PropTxtTipInfo;
  declare _loaderProxy: BitmapLoaderProxy;
  declare _txt: FilterFrameText;

  constructor(param1: BitmapObject = null, param2: Matrix = null, param3: boolean = true, param4: boolean = false) {
    super(param1, param2, false, true);
    this._bitmapMgr = BitmapManager.getBitmapMgr("GameView");
    this._tipData = new PropTxtTipInfo();
    this._tipData.color = 15790320;
    this._txt = ComponentFactory.Instance.creatComponentByStylename("game.petskillBuff.numTxt");
    this.addChild(this._txt);
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    if (this._loaderProxy) {
      this._loaderProxy.dispose();
    }
    this._loaderProxy = null;
    this._info = null;
    this._tipData = null;
    this._bitmapMgr.dispose();
    this._bitmapMgr = null;
    this._info = null;
    ShowTipManager.Instance.removeTip(this);
    super.dispose();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  clearSelf(): void {
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._loaderProxy) {
      this._loaderProxy.dispose();
    }
    this._loaderProxy = null;
    this.bitmapObject = null;
    this._info = null;
  }

  setInfo(param1: FightBuffInfo): void {
    if (this._loaderProxy) {
      this._loaderProxy.dispose();
    }
    this._loaderProxy = null;
    this._info = param1;
    this._tipData.property = this._info.name;
    this._tipData.detail = this._info.description;
    if (BuffType.isContainerBuff(this._info)) {
      this.bitmapObject = this._bitmapMgr.getBitmap("asset.core.payBuffAssetFight");
    }
    else if (param1.type == BuffType.PET_BUFF) {
      this._loaderProxy = new BitmapLoaderProxy(PathManager.solvePetBuff(param1.buffPic), new Rectangle(0, 0, 32 / this.scaleX, 32 / this.scaleY));
      this.addChild(this._loaderProxy);
      ShowTipManager.Instance.addTip(this);
    }
    else {
      this.bitmapObject = this._bitmapMgr.getBitmap("asset.game.buff" + this._info.displayid);
    }
    if (this._info.Count > 1) {
      this.addChild(this._txt);
      this._txt.text = this._info.Count.toString();
    }
    else if (this.contains(this._txt)) {
      this.removeChild(this._txt);
    }
    if (BuffType.isLocalBuffByID(this._info.id) || BuffType.isContainerBuff(this._info)) {
      ShowTipManager.Instance.addTip(this);
    }
  }

  get tipData(): any {
    if (BuffType.isContainerBuff(this._info)) {
      return (this._info as FightContainerBuff).tipData;
    }
    return this._tipData;
  }

  set tipData(param1: any) {
  }

  get tipDirctions(): string {
    return "7,6,5,1,6,4";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 6;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 6;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    if (BuffType.isContainerBuff(this._info)) {
      return "core.PayBuffTip";
    }
    return "core.FightBuffTip";
  }

  set tipStyle(param1: string) {
  }

}
$class(BuffCell, "game.view.buff.BuffCell", {
  implements: [ITipedDisplay],
  fields(this: BuffCell) {
    this._info ??= null;
    this._bitmapMgr ??= null;
    this._tipData ??= null;
    this._loaderProxy ??= null;
    this._txt ??= null;
    this._tipData = new PropTxtTipInfo();
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
