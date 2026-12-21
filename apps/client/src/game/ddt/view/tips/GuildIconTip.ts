// Gerado de `ddt/view/tips/GuildIconTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { GuildIconTipInfo } from "./GuildIconTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LevelPicCreater } from "./LevelPicCreater";
import { PositionUtils } from "../../utils/PositionUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GuildRepute } from "./GuildRepute";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class GuildIconTip extends Sprite {
  declare _tipData: GuildIconTipInfo;
  declare _bg: ScaleBitmapImage;
  declare _guildLVTitle: Bitmap;
  declare _guildLV: Sprite;
  declare _stateTitle: Bitmap;
  declare _stateTxt: FilterFrameText;
  declare _repute: GuildRepute;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.guildIconTipBg");
    this.addChild(this._bg);
    this._guildLVTitle = ComponentFactory.Instance.creatBitmap("asset.core.guildLevelAsset");
    this.addChild(this._guildLVTitle);
    this._stateTitle = ComponentFactory.Instance.creatBitmap("asset.core.consortiaTip.StatePic");
    this.addChild(this._stateTitle);
    this._stateTxt = ComponentFactory.Instance.creatComponentByStylename("core.guildStateTxt");
    this.addChild(this._stateTxt);
    this._repute = ComponentFactory.Instance.creatCustomObject("asset.core.guildRepute");
    this.addChild(this._repute);
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (param1) {
      this._tipData = $as(param1, GuildIconTipInfo);
      if (this._guildLV) {
        ObjectUtils.disposeAllChildren(this._guildLV);
        ObjectUtils.disposeObject(this._guildLV);
      }
      this._guildLV = LevelPicCreater.creatLelvePic(this._tipData.Level);
      PositionUtils.setPos(this._guildLV, "asset.core.guildLevelPos");
      this.addChild(this._guildLV);
      this._repute.setRepute(this._tipData.Repute);
      if (this._tipData.State == GuildIconTipInfo.ENEMY) {
        this._stateTxt.text = LanguageMgr.GetTranslation("tank.view.common.ConsortiaIcon.enemy");
        this._stateTxt.textColor = 16718863;
      }
      else if (this._tipData.State == GuildIconTipInfo.MEMBER) {
        this._stateTxt.text = LanguageMgr.GetTranslation("tank.view.common.ConsortiaIcon.self");
        this._stateTxt.textColor = 61183;
      }
      else {
        this._stateTxt.text = LanguageMgr.GetTranslation("tank.view.common.ConsortiaIcon.middle");
        this._stateTxt.textColor = 5898001;
      }
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this._guildLV);
    this._guildLV = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GuildIconTip, "ddt.view.tips.GuildIconTip", {
  implements: [ITip, Disposeable],
  fields(this: GuildIconTip) {
    this._tipData ??= null;
    this._bg ??= null;
    this._guildLVTitle ??= null;
    this._guildLV ??= null;
    this._stateTitle ??= null;
    this._stateTxt ??= null;
    this._repute ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
