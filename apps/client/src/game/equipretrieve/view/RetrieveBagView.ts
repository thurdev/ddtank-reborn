// Gerado de `equipretrieve/view/RetrieveBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BagView } from "../../bagAndInfo/bag/BagView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { RetrieveBagEquipListView } from "./RetrieveBagEquipListView";
import { RetrieveBagListView } from "./RetrieveBagListView";
import { CellEvent } from "../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { RetrieveBagcell } from "./RetrieveBagcell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { RetrieveController } from "../RetrieveController";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { RetrieveModel } from "../RetrieveModel";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class RetrieveBagView extends BagView {
  constructor() {
    super();
    this.isNeedCard(false);
  }

  set_breakBtn_enable(): void {
    if (this._breakBtn) {
      this._breakBtn.enable = false;
    }
    if (this._sellBtn) {
      this._sellBtn.enable = false;
    }
    if (this._keySetBtn) {
      this._keySetBtn.enable = false;
    }
    if (this._sortBagBtn) {
      this._sortBagBtn.enable = false;
    }
    if (this._settingLockBtn) {
      this._settingLockBtn.enable = false;
    }
    if (this._trieveBtn) {
      this._trieveBtn.enable = false;
    }
    if (this._continueBtn) {
      this._continueBtn.enable = false;
    }
    this._settingLockBtn.visible = false;
    this._sortBagBtn.visible = false;
    this._trieveBtn.visible = false;
    this._goodsNumInfoText.visible = false;
    this._goodsNumTotalText.visible = false;
  }

  initBackGround(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("retrieveBagBGAsset");
    this.addChild(this._bg);
    this._bgShape = new Shape();
    this._bgShape.graphics.beginFill(15262671, 1);
    this._bgShape.graphics.drawRoundRect(0, 0, 327, 328, 2, 2);
    this._bgShape.graphics.endFill();
    this._bgShape.x = 11;
    this._bgShape.y = 50;
    this.addChild(this._bgShape);
  }

  updateLockState(): void {
    this._settingLockBtn.visible = false;
    this._settedLockBtn.visible = false;
  }

  initBagList(): void {
    this._equiplist = new RetrieveBagEquipListView(0);
    this._proplist = new RetrieveBagListView(1);
    this._equiplist.x = this._proplist.x = 14;
    this._equiplist.y = this._proplist.y = 54;
    this._equiplist.width = this._proplist.width = 330;
    this._equiplist.height = this._proplist.height = 320;
    this._proplist.visible = false;
    this._lists = [this._equiplist, this._proplist];
    this._currentList = this._equiplist;
    this.addChild(this._equiplist);
    this.addChild(this._proplist);
  }

  initEvent(): void {
    this._equiplist.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._equiplist.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equiplist.addEventListener(Event.CHANGE, $m(this, "__listChange"));
    this._equiplist.addEventListener(CellEvent.DRAGSTOP, $m(this, "_stopDrag"));
    this._proplist.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._proplist.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._proplist.addEventListener(CellEvent.DRAGSTOP, $m(this, "_stopDrag"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__tabClick"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USE_COLOR_SHELL, $m(this, "__useColorShell"));
  }

  setBagType(param1: number): void {
    param1 |= 0;
    super.setBagType(param1);
    this._sellBtn.enable = this._breakBtn.enable = this._continueBtn.enable = false;
  }

  __cellDoubleClick(param1: CellEvent): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    param1.stopImmediatePropagation();
    var _loc2_: RetrieveBagcell = $as(param1.data, RetrieveBagcell);
    var _loc3_: InventoryItemInfo = $as(_loc2_.info, InventoryItemInfo);
    var _loc4_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc3_.TemplateID);
    var _loc5_: number = !!PlayerManager.Instance.Self.Sex ? int(int(1)) : int(int(2));
    if (!_loc2_.locked) {
      RetrieveController.Instance.cellDoubleClick(_loc2_);
    }
  }

  __cellClick(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc3_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        _loc2_.dragStart();
        RetrieveController.Instance.shine = true;
      }
    }
  }

  _stopDrag(param1: CellEvent): void {
    RetrieveController.Instance.shine = false;
  }

  resultPoint(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 = +param2; param3 = +param3;
    this.setBagType(param1);
    if (param1 == BagView.EQUIP) {
      RetrieveModel.Instance.setresultCell((this._equiplist as RetrieveBagEquipListView).returnNullPoint(param2, param3));
    }
    else if (param1 == BagView.PROP) {
      RetrieveModel.Instance.setresultCell((this._proplist as RetrieveBagListView).returnNullPoint(param2, param3));
    }
  }

}
$class(RetrieveBagView, "equipretrieve.view.RetrieveBagView");
