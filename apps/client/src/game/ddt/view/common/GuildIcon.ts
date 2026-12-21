// Gerado de `ddt/view/common/GuildIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { GuildIconTipInfo } from "../tips/GuildIconTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PlayerManager } from "../../manager/PlayerManager";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class GuildIcon extends Sprite {
  declare _icon: ScaleFrameImage;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _tipData: GuildIconTipInfo;
  declare _cid: number;
  declare _level: number;
  declare _repute: number;

  static readonly BIG: string = "big";
  static readonly SMALL: string = "small";

  constructor() {
    super();
    $init(this);
    this._icon = ComponentFactory.Instance.creatComponentByStylename("asset.core.guildIcon");
    this.addChild(this._icon);
    this._icon.setFrame(1);
    this._tipStyle = "core.guildIconTip";
    this._tipGapV = 5;
    this._tipGapH = 5;
    this._tipDirctions = "7,6";
    ShowTipManager.Instance.addTip(this);
    this._tipData = new GuildIconTipInfo();
  }

  setInfo(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    this._cid = param2;
    this._level = param1;
    this._repute = param3;
    var _loc4_: number = PlayerManager.Instance.Self.ConsortiaID > 0 ? (param2 == PlayerManager.Instance.Self.ConsortiaID ? int(int(GuildIconTipInfo.MEMBER)) : int(int(GuildIconTipInfo.ENEMY))) : int(int(GuildIconTipInfo.NEUTRAL));
    this._icon.setFrame(_loc4_ == GuildIconTipInfo.ENEMY ? int(int(2)) : int(int(1)));
    this._tipData.Level = param1;
    this._tipData.State = _loc4_;
    this._tipData.Repute = param3;
  }

  set showTip(param1: boolean) {
    if (param1) {
      ShowTipManager.Instance.addTip(this);
    }
    else {
      ShowTipManager.Instance.removeTip(this);
    }
  }

  set size(param1: string) {
    if (param1 == GuildIcon.BIG) {
      this._icon.scaleX = this._icon.scaleY = 1;
    }
    else {
      this._icon.scaleX = this._icon.scaleY = 0.8;
    }
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  get tipData(): any {
    var _loc1_: number = PlayerManager.Instance.Self.ConsortiaID > 0 ? (this._cid == PlayerManager.Instance.Self.ConsortiaID ? int(int(GuildIconTipInfo.MEMBER)) : int(int(GuildIconTipInfo.ENEMY))) : int(int(GuildIconTipInfo.NEUTRAL));
    this._icon.setFrame(_loc1_ == GuildIconTipInfo.ENEMY ? int(int(2)) : int(int(1)));
    this._tipData.Level = this._level;
    this._tipData.State = _loc1_;
    this._tipData.Repute = this._repute;
    return this._tipData;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, GuildIconTipInfo);
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this._icon.dispose();
    this._icon = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GuildIcon, "ddt.view.common.GuildIcon", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: GuildIcon) {
    this._icon ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._cid ??= 0;
    this._level ??= 0;
    this._repute ??= 0;
  },
  describe: "a:showTip:Boolean:writeonly;a:size:String:writeonly;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
