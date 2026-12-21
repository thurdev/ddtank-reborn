// Gerado de `totem/view/TotemInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TotemManager } from "../TotemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TotemLeftWindowView } from "./TotemLeftWindowView";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TotemInfoViewTxtCell } from "./TotemInfoViewTxtCell";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class TotemInfoView extends Sprite {
  declare _windowView: TotemLeftWindowView;
  declare _levelBg: Bitmap;
  declare _level: FilterFrameText;
  declare _txtBg: Bitmap;
  declare _propertyList: TotemInfoViewTxtCell[];
  declare _info: PlayerInfo;

  constructor(param1: PlayerInfo) {
    super();
    $init(this);
    this._info = param1;
    this.initView();
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc2_: TotemInfoViewTxtCell = null;
    _loc1_ = 0;
    _loc2_ = null;
    _loc1_ = 0;
    _loc2_ = null;
    _loc1_ = 0;
    _loc2_ = null;
    this._windowView = ComponentFactory.Instance.creatCustomObject("totemInfoWindowView");
    this._windowView.show(TotemManager.instance.getCurInfoById(this._info.totemId).Page, TotemManager.instance.getNextInfoById(this._info.totemId), false);
    this._windowView.scaleX = 435 / 549;
    this._windowView.scaleY = 435 / 549;
    this._windowView.scalePropertyTxtSprite(549 / 435);
    this._levelBg = ComponentFactory.Instance.creatBitmap("asset.totem.infoView.levelBg");
    this._level = ComponentFactory.Instance.creatComponentByStylename("totem.infoView.level.txt");
    this._txtBg = ComponentFactory.Instance.creatBitmap("asset.totem.infoView.txtBg");
    this.addChild(this._windowView);
    this.addChild(this._levelBg);
    this.addChild(this._level);
    this._level.text = TotemManager.instance.getCurrentLv(TotemManager.instance.getTotemPointLevel(this._info.totemId)).toString();
    this.addChild(this._txtBg);
    this._propertyList = [];
    _loc1_ = 1;
    while (_loc1_ <= 7) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("TotemInfoViewTxtCell" + _loc1_);
      _loc2_.show(_loc1_, TotemManager.instance.getTotemPointLevel(this._info.totemId));
      this.addChild(_loc2_);
      this._propertyList.push(_loc2_);
      _loc2_.x = this._propertyList[0].x + (_loc1_ - 1) % 4 * 104;
      _loc2_.y = this._propertyList[0].y + int((_loc1_ - 1) / 4) * 32;
      _loc1_++;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._windowView = null;
    this._levelBg = null;
    this._level = null;
    this._txtBg = null;
    this._propertyList = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemInfoView, "totem.view.TotemInfoView", {
  implements: [Disposeable],
  fields(this: TotemInfoView) {
    this._windowView ??= null;
    this._levelBg ??= null;
    this._level ??= null;
    this._txtBg ??= null;
    this._propertyList ??= null;
    this._info ??= null;
  },
});
