// Gerado de `ddt/view/buff/buffButton/PayBuffButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, $pre } from "@ddt/flash/as3";
import { BuffButton } from "./BuffButton";
import { BuffInfo } from "../../../data/BuffInfo";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ShowTipManager } from "../../../../com/pickgliss/ui/ShowTipManager";
import { ShopCarItemInfo } from "../../../data/goods/ShopCarItemInfo";
import { SoundManager } from "../../../manager/SoundManager";
import { ShopManager } from "../../../manager/ShopManager";
import { EquipType } from "../../../data/EquipType";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { SetsShopView } from "../../../../shop/view/SetsShopView";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { BuffTipInfo } from "../../tips/BuffTipInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ShopItemInfo } from "../../../data/goods/ShopItemInfo";

export class PayBuffButton extends BuffButton {
  declare _buffs: BuffInfo[];
  declare _isActived: boolean;
  declare _timer: Timer;
  declare _str: string;
  declare _isMouseOver: boolean;

  constructor(param1: string = "") {
    var $pre__str: string = null;
    if (param1 == "") {
      $pre__str = "asset.core.payBuffAsset";
    }
    else {
      $pre__str = param1;
    }
    super(...$pre(new.target, { "_str": $pre__str }, [$pre__str]) as [any]);
    this._tipStyle = "core.PayBuffTip";
    this.info = new BuffInfo(BuffInfo.Pay_Buff);
    this._timer = new Timer(10000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerTick"));
    this._timer.start();
  }

  dispose(): void {
    super.dispose();
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerTick"));
    this._timer.stop();
    this._timer = null;
  }

  __timerTick(param1: TimerEvent): void {
    this.validBuff();
    if (this._isMouseOver) {
      ShowTipManager.Instance.showTip(this);
    }
  }

  validBuff(): void {
    var _loc1_: number = 0;
    var _loc2_: BuffInfo = null;
    if (this._isActived) {
      _loc1_ = 0;
      for (_loc2_ of $each(this._buffs)) {
        _loc2_.calculatePayBuffValidDay();
        if (!_loc2_.valided) {
          _loc1_++;
        }
      }
      if (_loc1_ >= this._buffs.length) {
        this.setAcived(false);
      }
    }
  }

  __onclick(param1: MouseEvent): void {
    this.shop();
  }

  shop(): void {
    var _loc2_: ShopItemInfo = null;
    var _loc3_: ShopCarItemInfo = null;
    SoundManager.instance.play("008");
    var _loc1_: any[] = [];
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Caddy_Good);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Save_Life);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Agility_Get);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.ReHealth);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Train_Good);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Level_Try);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    _loc2_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Card_Get);
    _loc3_ = new ShopCarItemInfo(_loc2_.ShopID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc1_.push(_loc3_);
    var _loc4_: SetsShopView = new SetsShopView();
    _loc4_.initialize(_loc1_);
    LayerManager.Instance.addToLayer(_loc4_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    ShowTipManager.Instance.hideTip(this);
  }

  addBuff(param1: BuffInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._buffs.length) {
      if (this._buffs[_loc2_].Type == param1.Type) {
        this._buffs[_loc2_] = param1;
        this.setAcived(true);
        return;
      }
      _loc2_++;
    }
    this._buffs.push(param1);
    this.setAcived(true);
  }

  setAcived(param1: boolean): void {
    if (this._isActived == param1) {
      return;
    }
    this._isActived = param1;
    if (this._isActived) {
      this.filters = null;
    }
    else {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
  }

  __onMouseOver(param1: MouseEvent): void {
    if (this._isActived) {
      this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    }
    this._isMouseOver = true;
  }

  __onMouseOut(param1: MouseEvent): void {
    if (this._isActived) {
      this.filters = null;
    }
    this._isMouseOver = false;
  }

  get tipData(): any {
    this._tipData = new BuffTipInfo();
    this.validBuff();
    if (this._info) {
      this._tipData.isActive = this._isActived;
      this._tipData.describe = !!this._isActived ? "" : LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Note");
      this._tipData.name = LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Name");
      this._tipData.isFree = false;
      this._tipData.linkBuffs = this._buffs;
    }
    return this._tipData;
  }

  set tipData(value: any) { super.tipData = value; }
}
$class(PayBuffButton, "ddt.view.buff.buffButton.PayBuffButton", {
  fields(this: PayBuffButton) {
    this._buffs ??= null;
    this._isActived = false;
    this._timer ??= null;
    this._str ??= null;
    this._isMouseOver = false;
    this._buffs = [];
  },
  describe: "a:tipData:Object:readonly",
});
