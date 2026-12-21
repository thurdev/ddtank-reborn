// Gerado de `store/fineStore/view/ForgeEffectItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Component } from "../../../com/pickgliss/ui/core/Component";
import type { Image } from "../../../com/pickgliss/ui/image/Image";

export class ForgeEffectItem extends Sprite {
  declare _titleText: FilterFrameText;
  declare _content: Component;
  declare _stateText: FilterFrameText;

  constructor(param1: number, param2: string, param3: any[], param4: number) {
    param1 |= 0; param4 |= 0;
    var _loc5_: number = 0;
    var _loc6_: FilterFrameText = null;
    _loc5_ = 0;
    _loc6_ = null;
    super();
    $init(this);
    var _loc7_: Image = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.image");
    PositionUtils.setPos(_loc7_, "storeFine.tipsImagePos");
    this.addChild(_loc7_);
    _loc7_.setFrame(param1 + 1);
    this._content = ComponentFactory.Instance.creatComponentByStylename("storeFine.effect.titleContent");
    this.addChild(this._content);
    this._titleText = ComponentFactory.Instance.creatComponentByStylename("storeFine.effect.titleText");
    this._titleText.text = param2;
    this._content.addChild(this._titleText);
    _loc5_ = 0;
    while (_loc5_ < param3.length) {
      _loc6_ = UICreatShortcut.creatAndAdd("storeFine.effect.contentText", this);
      _loc6_.x = _loc5_ % 2 == 0 ? Number(Number(32)) : Number(Number(130));
      _loc6_.y = Math.ceil((_loc5_ + 1) / 2) * 19;
      _loc6_.text = param3[_loc5_];
      this.addChild(_loc6_);
      _loc5_++;
    }
    this.updateTipData();
    this.creatStateText(param4);
  }

  creatStateText(param1: number): void {
    param1 |= 0;
    if (param1 > 0) {
      if (this._stateText) {
        ObjectUtils.disposeObject(this._stateText);
        this._stateText = null;
      }
      this._stateText = ComponentFactory.Instance.creatComponentByStylename("storeFine.cell.stateText" + param1);
      this._stateText.text = LanguageMgr.GetTranslation("storeFine.forge.state" + param1);
      this.addChild(this._stateText);
    }
  }

  updateTipData(param1: number = 0): void {
    param1 |= 0;
    this._content.tipData = PlayerManager.Instance.Self.fineSuitExp;
    this.creatStateText(param1);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._titleText);
    this._titleText = null;
    ObjectUtils.disposeObject(this._stateText);
    this._stateText = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(ForgeEffectItem, "store.fineStore.view.ForgeEffectItem", {
  implements: [Disposeable],
  fields(this: ForgeEffectItem) {
    this._titleText ??= null;
    this._content ??= null;
    this._stateText ??= null;
  },
});
