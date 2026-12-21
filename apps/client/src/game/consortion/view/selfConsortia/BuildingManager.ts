// Gerado de `consortion/view/selfConsortia/BuildingManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ConsortiaDutyManager } from "../../../ddt/manager/ConsortiaDutyManager";
import { ConsortiaDutyType } from "../../../ddt/data/ConsortiaDutyType";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { BagStore } from "../../../ddt/bagStore/BagStore";
import { StoreState } from "../../../ddt/data/store/StoreState";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ChairmanChannelPanel } from "./ChairmanChannelPanel";
import type { ConsortionSkillFrame } from "./ConsortionSkillFrame";

export class BuildingManager extends Sprite {
  declare _bg: Bitmap;
  declare _tax: BaseButton;
  declare _shop: BaseButton;
  declare _store: BaseButton;
  declare _bank: BaseButton;
  declare _skill: BaseButton;
  declare _chairmanChanel: BaseButton;
  declare _manager: BaseButton;
  declare _takeIn: BaseButton;
  declare _exit: BaseButton;
  declare _chairChannel: ChairmanChannelPanel;
  declare _chairChannelShow: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.building.bg");
    this._tax = ComponentFactory.Instance.creatComponentByStylename("buildingManager.tax");
    this._shop = ComponentFactory.Instance.creatComponentByStylename("buildingManager.shop");
    this._store = ComponentFactory.Instance.creatComponentByStylename("buildingManager.store");
    this._bank = ComponentFactory.Instance.creatComponentByStylename("buildingManager.bank");
    this._skill = ComponentFactory.Instance.creatComponentByStylename("buildingManager.skill");
    this._chairmanChanel = ComponentFactory.Instance.creatComponentByStylename("buildingManager.chairmanChanel");
    this._manager = ComponentFactory.Instance.creatComponentByStylename("buildingManager.manager");
    this._takeIn = ComponentFactory.Instance.creatComponentByStylename("buildingManager.takeIn");
    this._exit = ComponentFactory.Instance.creatComponentByStylename("buildingManager.exit");
    this.addChild(this._bg);
    this.addChild(this._tax);
    this.addChild(this._shop);
    this.addChild(this._store);
    this.addChild(this._bank);
    this.addChild(this._skill);
    this.addChild(this._chairmanChanel);
    this.addChild(this._manager);
    this.addChild(this._takeIn);
    this.addChild(this._exit);
    this.initRight();
  }

  initRight(): void {
    var _loc1_: number = PlayerManager.Instance.Self.Right;
    this._exit.enable = ConsortiaDutyManager.GetRight(_loc1_, ConsortiaDutyType._13_Exit);
    this._takeIn.enable = ConsortiaDutyManager.GetRight(_loc1_, ConsortiaDutyType._1_Ratify);
    this._chairmanChanel.enable = ConsortiaDutyManager.GetRight(_loc1_, ConsortiaDutyType._10_ChangeMan);
  }

  initEvent(): void {
    this._tax.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._shop.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._store.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._bank.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._chairmanChanel.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._manager.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._takeIn.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._exit.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._skill.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChange"));
  }

  removeEvent(): void {
    this._tax.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._shop.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._store.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._bank.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._chairmanChanel.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._manager.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._takeIn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._exit.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    this._skill.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChange"));
  }

  __propChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Right")) {
      this.initRight();
    }
  }

  __onClickHandler(param1: MouseEvent): void {
    var _loc2_: ConsortionSkillFrame = null;
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._tax:
        ConsortionModelControl.Instance.alertTaxFrame();
        break;
      case this._shop:
        ConsortionModelControl.Instance.alertShopFrame();
        break;
      case this._store:
        BagStore.instance.show(StoreState.CONSORTIASTORE);
        break;
      case this._bank:
        ConsortionModelControl.Instance.alertBankFrame();
        break;
      case this._skill:
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("consortionSkillFrame");
        LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._chairmanChanel:
        this.showChairmanChannel(param1);
        break;
      case this._manager:
        ConsortionModelControl.Instance.alertManagerFrame();
        break;
      case this._takeIn:
        ConsortionModelControl.Instance.alertTakeInFrame();
        break;
      case this._exit:
        ConsortionModelControl.Instance.alertQuitFrame();
    }
  }

  showChairmanChannel(param1: MouseEvent): void {
    if (this._chairChannelShow) {
      param1.stopImmediatePropagation();
      if (!this._chairChannel) {
        this._chairChannel = ComponentFactory.Instance.creatCustomObject("chairmanChannelPanel");
        this.addChild(this._chairChannel);
      }
      this._chairChannel.visible = true;
      LayerManager.Instance.addToLayer(this._chairChannel, LayerManager.GAME_DYNAMIC_LAYER);
      this.stage.addEventListener(MouseEvent.CLICK, $m(this, "__closeChairChnnel"));
    }
    else if (this._chairChannel) {
      this._chairChannel.visible = false;
    }
    this._chairChannelShow = !!this._chairChannelShow ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  __closeChairChnnel(param1: MouseEvent): void {
    if (param1.target != this._chairChannel) {
      this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__closeChairChnnel"));
      if (this._chairChannel) {
        this._chairChannel.visible = false;
        this._chairChannelShow = true;
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._chairChannel = null;
    this._tax = null;
    this._shop = null;
    this._store = null;
    this._bank = null;
    this._skill = null;
    this._bg = null;
    this._chairmanChanel = null;
    this._manager = null;
    this._takeIn = null;
    this._exit = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuildingManager, "consortion.view.selfConsortia.BuildingManager", {
  implements: [Disposeable],
  fields(this: BuildingManager) {
    this._bg ??= null;
    this._tax ??= null;
    this._shop ??= null;
    this._store ??= null;
    this._bank ??= null;
    this._skill ??= null;
    this._chairmanChanel ??= null;
    this._manager ??= null;
    this._takeIn ??= null;
    this._exit ??= null;
    this._chairChannel ??= null;
    this._chairChannelShow = true;
  },
});
