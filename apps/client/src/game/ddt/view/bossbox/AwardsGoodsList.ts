// Gerado de `ddt/view/bossbox/AwardsGoodsList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { BoxGoodsTempInfo } from "../../data/box/BoxGoodsTempInfo";
import { ItemManager } from "../../manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BoxAwardsCell } from "./BoxAwardsCell";
import type { VipBoxAwardsCell } from "./VipBoxAwardsCell";

export class AwardsGoodsList extends Sprite {
  declare _goodsList: any[];
  declare _list: SimpleTileList;
  declare panel: ScrollPanel;
  declare _cells: any[];

  constructor() {
    super();
    $init(this);
    this.initList();
  }

  initList(): void {
    this._list = new SimpleTileList(2);
    this._list.vSpace = 12;
    this._list.hSpace = 110;
    this.panel = ComponentFactory.Instance.creat("TimeBoxScrollpanel");
    this.addChild(this.panel);
  }

  show(param1: any[]): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: BoxAwardsCell = null;
    var _loc5_: BoxGoodsTempInfo = null;
    this._goodsList = param1;
    this._cells = new Array();
    this._list.beginChanges();
    var _loc2_: number = 0;
    while (_loc2_ < this._goodsList.length) {
      if ($is(this._goodsList[_loc2_], InventoryItemInfo)) {
        _loc3_ = this._goodsList[_loc2_];
        _loc3_.IsJudge = true;
      }
      else {
        _loc5_ = $as(this._goodsList[_loc2_], BoxGoodsTempInfo);
        _loc3_ = $as(this.getTemplateInfo(_loc5_.TemplateId), InventoryItemInfo);
        _loc3_.IsBinds = _loc5_.IsBind;
        _loc3_.LuckCompose = _loc5_.LuckCompose;
        _loc3_.DefendCompose = _loc5_.DefendCompose;
        _loc3_.AttackCompose = _loc5_.AttackCompose;
        _loc3_.AgilityCompose = _loc5_.AgilityCompose;
        _loc3_.StrengthenLevel = _loc5_.StrengthenLevel;
        _loc3_.ValidDate = _loc5_.ItemValid;
        _loc3_.IsJudge = true;
        _loc3_.Count = _loc5_.ItemCount;
      }
      _loc4_ = ComponentFactory.Instance.creatCustomObject("bossbox.BoxAwardsCell");
      _loc4_.info = _loc3_;
      _loc4_.count = _loc3_.Count;
      this._list.addChild(_loc4_);
      this._cells.push(_loc4_);
      _loc2_++;
    }
    this._list.commitChanges();
    this.panel.beginChanges();
    this.panel.setView(this._list);
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.vScrollProxy = this._goodsList.length > 6 ? int(int(ScrollPanel.ON)) : int(int(ScrollPanel.OFF));
    this.panel.commitChanges();
  }

  showForVipLevelUpAward(param1: any[]): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: VipBoxAwardsCell = null;
    var _loc5_: BoxGoodsTempInfo = null;
    this._goodsList = param1;
    this._cells = new Array();
    this._list.dispose();
    this._list = new SimpleTileList(3);
    this._list.vSpace = 12;
    this._list.hSpace = 110;
    this._list.beginChanges();
    var _loc2_: number = 0;
    while (_loc2_ < this._goodsList.length) {
      if ($is(this._goodsList[_loc2_], InventoryItemInfo)) {
        _loc3_ = this._goodsList[_loc2_];
        _loc3_.IsJudge = true;
      }
      else {
        _loc5_ = $as(this._goodsList[_loc2_], BoxGoodsTempInfo);
        _loc3_ = $as(this.getTemplateInfo(_loc5_.TemplateId), InventoryItemInfo);
        _loc3_.IsBinds = _loc5_.IsBind;
        _loc3_.LuckCompose = _loc5_.LuckCompose;
        _loc3_.DefendCompose = _loc5_.DefendCompose;
        _loc3_.AttackCompose = _loc5_.AttackCompose;
        _loc3_.AgilityCompose = _loc5_.AgilityCompose;
        _loc3_.StrengthenLevel = _loc5_.StrengthenLevel;
        _loc3_.ValidDate = _loc5_.ItemValid;
        _loc3_.IsJudge = true;
        _loc3_.Count = _loc5_.ItemCount;
      }
      _loc4_ = ComponentFactory.Instance.creatCustomObject("vip.BoxAwardsCell");
      _loc4_.info = _loc3_;
      _loc4_.count = _loc3_.Count;
      this._list.addChild(_loc4_);
      this._cells.push(_loc4_);
      _loc2_++;
    }
    this._list.commitChanges();
    this.panel.beginChanges();
    this.panel.width = 488;
    this.panel.height = 178;
    this.panel.setView(this._list);
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.vScrollProxy = ScrollPanel.OFF;
    this.panel.commitChanges();
  }

  showForVipAward(param1: any[]): void {
    var _loc3_: BoxAwardsCell = null;
    var _loc2_: number = 0;
    _loc3_ = null;
    this._goodsList = param1;
    this._cells = new Array();
    this._list.dispose();
    this._list = new SimpleTileList(3);
    this._list.vSpace = 12;
    this._list.hSpace = 110;
    this._list.beginChanges();
    _loc2_ = 0;
    while (_loc2_ < this._goodsList.length) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("bossbox.BoxAwardsCell");
      _loc3_.mouseChildren = false;
      _loc3_.mouseEnabled = false;
      _loc3_.info = ItemManager.Instance.getTemplateById((this._goodsList[_loc2_] as BoxGoodsTempInfo).TemplateId);
      _loc3_.count = 1;
      _loc3_.itemName = ItemManager.Instance.getTemplateById((this._goodsList[_loc2_] as BoxGoodsTempInfo).TemplateId).Name + "X" + String((this._goodsList[_loc2_] as BoxGoodsTempInfo).ItemCount);
      this._list.addChild(_loc3_);
      this._cells.push(_loc3_);
      _loc2_++;
    }
    this._list.commitChanges();
    this.panel.beginChanges();
    this.panel.width = 488;
    this.panel.height = 178;
    this.panel.setView(this._list);
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.vScrollProxy = ScrollPanel.OFF;
    this.panel.commitChanges();
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  dispose(): void {
    var _loc1_: BoxAwardsCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.dispose();
    }
    this._cells.splice(0, this._cells.length);
    this._cells = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this.panel) {
      ObjectUtils.disposeObject(this.panel);
    }
    this.panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AwardsGoodsList, "ddt.view.bossbox.AwardsGoodsList", {
  implements: [Disposeable],
  fields(this: AwardsGoodsList) {
    this._goodsList ??= null;
    this._list ??= null;
    this.panel ??= null;
    this._cells ??= null;
  },
});
