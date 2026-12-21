// Gerado de `AvatarCollection/view/AvatarCollectionMoneyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { RichesButton } from "../../bagAndInfo/bag/RichesButton";

export class AvatarCollectionMoneyView extends Sprite {
  declare _honorBg: MovieClip;
  declare _honorTxt: FilterFrameText;
  declare _goldBg: MovieClip;
  declare _goldTxt: FilterFrameText;
  declare _honorButton: RichesButton;
  declare _goldButton: RichesButton;

  constructor() {
    super();
    $init(this);
    this.x = 19;
    this.y = 388;
    this.initView();
    this.initEvent();
    this.refreshView();
  }

  initView(): void {
    this._honorBg = ComponentFactory.Instance.creat("asset.avatarColl.honorIcon");
    this._honorTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.rightView.honorTxt");
    this._goldBg = ComponentFactory.Instance.creat("asset.avatarColl.goldIcon");
    PositionUtils.setPos(this._goldBg, "avatarColl.rightView.goldBgPos");
    this._goldTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.rightView.goldTxt");
    this._honorButton = ComponentFactory.Instance.creatCustomObject("avatarColl.rightMoneyView.honorButton");
    this._honorButton.tipData = LanguageMgr.GetTranslation("ddt.totem.rightView.honorTipTxt");
    this._goldButton = ComponentFactory.Instance.creatCustomObject("avatarColl.rightMoneyView.goldButton");
    this._goldButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MoneyDirections");
    this.addChild(this._honorBg);
    this.addChild(this._honorTxt);
    this.addChild(this._goldBg);
    this.addChild(this._goldTxt);
    this.addChild(this._honorButton);
    this.addChild(this._goldButton);
  }

  initEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.GOLD) || param1.changedProperties.get("myHonor")) {
      this.refreshView();
    }
  }

  refreshView(): void {
    //this._honorTxt.text = "0";//PlayerManager.Instance.Self.myHonor.toString();
    this._honorTxt.text = PlayerManager.Instance.Self.myHonor.toString();
    this._goldTxt.text = PlayerManager.Instance.Self.Gold.toString();
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._honorBg = null;
    this._honorTxt = null;
    this._goldBg = null;
    this._goldTxt = null;
    this._honorButton = null;
    this._goldButton = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionMoneyView, "AvatarCollection.view.AvatarCollectionMoneyView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionMoneyView) {
    this._honorBg ??= null;
    this._honorTxt ??= null;
    this._goldBg ??= null;
    this._goldTxt ??= null;
    this._honorButton ??= null;
    this._goldButton ??= null;
  },
});
