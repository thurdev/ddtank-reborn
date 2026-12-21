// Gerado de `game/view/SelfPropContainBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { BaseGamePropBarView } from "./propContainer/BaseGamePropBarView";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { PropShortCutView } from "./propContainer/PropShortCutView";
import { ItemCellView } from "../../bagAndInfo/bag/ItemCellView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { PropInfo } from "../../ddt/data/PropInfo";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { KeyStroke } from "../../org/aswing/KeyStroke";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { BagEvent } from "../../ddt/events/BagEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PropItemView } from "../../ddt/view/PropItemView";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { Point } from "@ddt/flash/geom/Point";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { ItemEvent } from "../../ddt/events/ItemEvent";

export class SelfPropContainBar extends BaseGamePropBarView {
  declare _back: Bitmap;
  declare _info: SelfInfo;
  declare _shortCut: PropShortCutView;
  declare _myitems: any[];

  static USE_THREE_SKILL: string = "useThreeSkill";
  static USE_PLANE: string = "usePlane";

  constructor(param1: LocalPlayer) {
    super(param1, 3, 3, false, false, false, ItemCellView.PROP_SHORT);
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.propBackAsset");
    this.addChild(this._back);
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("asset.game.itemContainerPos");
    this._itemContainer.x = _loc2_.x;
    this._itemContainer.y = _loc2_.y;
    this.addChild(this._itemContainer);
    this._shortCut = new PropShortCutView();
    this._shortCut.setPropCloseEnabled(0, false);
    this._shortCut.setPropCloseEnabled(1, false);
    this._shortCut.setPropCloseEnabled(2, false);
    this.addChild(this._shortCut);
    this.setLocalPlayer($as(param1.playerInfo, SelfInfo));
    this.initData();
  }

  initData(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: PropInfo = null;
    var _loc1_: BagInfo = this._info.FightBag;
    for (_loc2_ of $each(_loc1_.items)) {
      _loc3_ = new PropInfo(_loc2_);
      _loc3_.Place = _loc2_.Place;
      this.addProp(_loc3_);
    }
  }

  __keyDown(param1: KeyboardEvent): void {
    switch (param1.keyCode) {
      case KeyStroke.VK_Z.getCode():
        this._itemContainer.mouseClickAt(0);
        break;
      case KeyStroke.VK_X.getCode():
        this._itemContainer.mouseClickAt(1);
        break;
      case KeyStroke.VK_C.getCode():
        this._itemContainer.mouseClickAt(2);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._shortCut) {
      this._shortCut.dispose();
    }
    this._shortCut = null;
    this.removeChild(this._back);
    this._info = null;
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  setLocalPlayer(param1: SelfInfo): void {
    if (this._info != param1) {
      if (this._info) {
        this._info.FightBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateProp"));
        this._itemContainer.clear();
      }
      this._info = param1;
      if (this._info) {
        this._info.FightBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateProp"));
      }
    }
  }

  __removeProp(param1: BagEvent): void {
    const item = $as(param1.changedSlots, InventoryItemInfo);
    if (!item) return;
    var _loc2_: PropInfo = new PropInfo(item);
    _loc2_.Place = int(item.Place);
    this.removeProp($as(_loc2_, PropInfo));
  }

  __updateProp(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: PropInfo = null;
    var _loc6_: PropInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc3_ of $each(_loc2_)) {
      _loc4_ = this._info.FightBag.getItemAt(_loc3_.Place);
      if (_loc4_) {
        _loc5_ = new PropInfo(_loc4_);
        _loc5_.Place = _loc4_.Place;
        this.addProp(_loc5_);
      }
      else {
        _loc6_ = new PropInfo(_loc3_);
        _loc6_.Place = _loc3_.Place;
        this.removeProp(_loc6_);
      }
    }
  }

  setClickEnabled(param1: boolean, param2: boolean): void {
    super.setClickEnabled(param1, param2);
  }

  __click(param1: ItemEvent): void {
    var _loc2_: PropInfo = null;
    if (param1.item == null) {
      return;
    }
    if (this.self.LockState) {
      if (this.self.LockType == 0) {
        return;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop.effect.seal"));
    }
    else {
      if (this.self.isLiving && !this.self.isAttacking) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.ArrowViewIII.fall"));
        return;
      }
      if (this.self.energy >= Number((param1.item as PropItemView).info.Template.Property4)) {
        _loc2_ = (param1.item as PropItemView).info;
        this.self.useItem(_loc2_.Template);
        GameInSocketOut.sendUseProp(2, _loc2_.Place, _loc2_.Template.TemplateID);
        if (_loc2_.Template.TemplateID == 10003) {
          this.dispatchEvent(new Event(SelfPropContainBar.USE_THREE_SKILL));
        }
        if (_loc2_.Template.TemplateID == 10016) {
          this.dispatchEvent(new Event(SelfPropContainBar.USE_PLANE));
        }
        this._itemContainer.setItemClickAt(_loc2_.Place, false, true);
        this._shortCut.setPropCloseVisible(_loc2_.Place, false);
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.actions.SelfPlayerWalkAction"));
      }
    }
  }

  __over(param1: ItemEvent): void {
    super.__over(param1);
    this._shortCut.setPropCloseVisible(param1.index, true);
  }

  __out(param1: ItemEvent): void {
    super.__out(param1);
    this._shortCut.setPropCloseVisible(param1.index, false);
  }

  addProp(param1: PropInfo): void {
    this._shortCut.setPropCloseEnabled(param1.Place, true);
    this._itemContainer.appendItemAt(new PropItemView(param1, true, false), param1.Place);
  }

  removeProp(param1: PropInfo): void {
    this._shortCut.setPropCloseEnabled(param1.Place, false);
    this._shortCut.setPropCloseVisible(param1.Place, false);
    this._itemContainer.removeItemAt(param1.Place);
  }

}
$class(SelfPropContainBar, "game.view.SelfPropContainBar", {
  fields(this: SelfPropContainBar) {
    this._back ??= null;
    this._info ??= null;
    this._shortCut ??= null;
    this._myitems ??= null;
  },
});
