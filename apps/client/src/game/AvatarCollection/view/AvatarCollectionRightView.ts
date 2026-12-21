// Gerado de `AvatarCollection/view/AvatarCollectionRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AvatarCollectionItemListView } from "./AvatarCollectionItemListView";
import { AvatarCollectionPropertyView } from "./AvatarCollectionPropertyView";
import { AvatarCollectionMoneyView } from "./AvatarCollectionMoneyView";
import { AvatarCollectionTimeView } from "./AvatarCollectionTimeView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AvatarCollectionRightView extends Sprite {
  declare _data: AvatarCollectionUnitVo;
  declare _itemListView: AvatarCollectionItemListView;
  declare _propertyView: AvatarCollectionPropertyView;
  declare _descTxt: FilterFrameText;
  declare _moneyView: AvatarCollectionMoneyView;
  declare _timeView: AvatarCollectionTimeView;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._itemListView = new AvatarCollectionItemListView();
    this.addChild(this._itemListView);
    this._descTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.rightView.descTxt");
    this._descTxt.text = LanguageMgr.GetTranslation("avatarCollection.rightView.descTxt");
    this.addChild(this._descTxt);
    this._moneyView = new AvatarCollectionMoneyView();
    this.addChild(this._moneyView);
    this._timeView = new AvatarCollectionTimeView();
    this.addChild(this._timeView);
    this._propertyView = new AvatarCollectionPropertyView();
    this.addChild(this._propertyView);
  }

  refreshView(param1: AvatarCollectionUnitVo): void {
    this._itemListView.refreshView(Boolean(param1) ? param1.totalItemList : null);
    this._propertyView.refreshView(param1);
    this._timeView.refreshView(param1);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._data = null;
    this._itemListView = null;
    this._propertyView = null;
    this._descTxt = null;
    this._moneyView = null;
    this._timeView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionRightView, "AvatarCollection.view.AvatarCollectionRightView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionRightView) {
    this._data ??= null;
    this._itemListView ??= null;
    this._propertyView ??= null;
    this._descTxt ??= null;
    this._moneyView ??= null;
    this._timeView ??= null;
  },
});
