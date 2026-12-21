// Gerado de `game/view/propContainer/RightPropView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, int } from "@ddt/flash/as3";
import { BaseGamePropBarView } from "./BaseGamePropBarView";
import { ItemCellView } from "../../../bagAndInfo/bag/ItemCellView";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { PropInfo } from "../../../ddt/data/PropInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { BuffInfo } from "../../../ddt/data/BuffInfo";
import { PropItemView } from "../../../ddt/view/PropItemView";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { ItemEvent } from "../../../ddt/events/ItemEvent";

export class RightPropView extends BaseGamePropBarView {
  static readonly PROP_ID: number = 10;

  constructor(param1: LocalPlayer) {
    super(param1, 8, 1, false, false, false, ItemCellView.RIGHT_PROP);
    this.initView();
    this.setItem();
  }

  initView(): void {
    this._itemContainer.vSpace = 4;
  }

  __keyDown(param1: KeyboardEvent): void {
    switch (param1.keyCode) {
      case KeyStroke.VK_1.getCode():
      case KeyStroke.VK_NUMPAD_1.getCode():
        this._itemContainer.mouseClickAt(0);
        break;
      case KeyStroke.VK_2.getCode():
      case KeyStroke.VK_NUMPAD_2.getCode():
        this._itemContainer.mouseClickAt(1);
        break;
      case KeyStroke.VK_3.getCode():
      case KeyStroke.VK_NUMPAD_3.getCode():
        this._itemContainer.mouseClickAt(2);
        break;
      case KeyStroke.VK_4.getCode():
      case KeyStroke.VK_NUMPAD_4.getCode():
        this._itemContainer.mouseClickAt(3);
        break;
      case KeyStroke.VK_5.getCode():
      case KeyStroke.VK_NUMPAD_5.getCode():
        this._itemContainer.mouseClickAt(4);
        break;
      case KeyStroke.VK_6.getCode():
      case KeyStroke.VK_NUMPAD_6.getCode():
        this._itemContainer.mouseClickAt(5);
        break;
      case KeyStroke.VK_7.getCode():
      case KeyStroke.VK_NUMPAD_7.getCode():
        this._itemContainer.mouseClickAt(6);
        break;
      case KeyStroke.VK_8.getCode():
      case KeyStroke.VK_NUMPAD_8.getCode():
        this._itemContainer.mouseClickAt(7);
    }
  }

  setItem(): void {
    var _loc4_: any = null;
    var _loc5_: PropInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: InventoryItemInfo = null;
    this._itemContainer.clear();
    var _loc1_: boolean = false;
    var _loc2_: InventoryItemInfo = PlayerManager.Instance.Self.PropBag.findFistItemByTemplateId(EquipType.T_ALL_PROP, true, true);
    var _loc3_: any = SharedManager.Instance.GameKeySets;
    for (_loc4_ of $keys(_loc3_)) {
      if (int(_loc4_) == 9) {
        break;
      }
      _loc5_ = new PropInfo(ItemManager.Instance.getTemplateById(_loc3_[_loc4_]));
      if (_loc2_ || PlayerManager.Instance.Self.hasBuff(BuffInfo.FREE)) {
        if (_loc2_) {
          _loc5_.Place = _loc2_.Place;
        }
        else {
          _loc5_.Place = -1;
        }
        _loc5_.Count = -1;
        this._itemContainer.appendItemAt(new PropItemView(_loc5_, true, false, -1), int(_loc4_) - 1);
        _loc1_ = true;
      }
      else {
        _loc6_ = PlayerManager.Instance.Self.PropBag.findItemsByTempleteID(_loc3_[_loc4_]);
        if (_loc6_.length > 0) {
          _loc5_.Place = int(_loc6_[0].Place);
          for (_loc7_ of $each(_loc6_)) {
            _loc5_.Count += _loc7_.Count;
          }
          this._itemContainer.appendItemAt(new PropItemView(_loc5_, true, false), int(_loc4_) - 1);
          _loc1_ = true;
        }
        else {
          this._itemContainer.appendItemAt(new PropItemView(_loc5_, false, false), int(_loc4_) - 1);
        }
      }
    }
    if (_loc1_) {
      this._itemContainer.setClickByEnergy(this.self.energy);
    }
  }

  dispose(): void {
    super.dispose();
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __click(param1: ItemEvent): void {
    var _loc2_: PropItemView = $as(param1.item, PropItemView);
    var _loc3_: PropInfo = _loc2_.info;
    if (_loc2_.isExist) {
      if (this.self.isLiving == false) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.RightPropView.prop"));
        return;
      }
      if (!this.self.isAttacking) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.ArrowViewIII.fall"));
        return;
      }
      if (this.self.LockState) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.cantUseItem"));
        return;
      }
      if (this.self.energy < _loc3_.needEnergy) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.actions.SelfPlayerWalkAction"));
        return;
      }
      this.self.useItem(_loc3_.Template);
      GameInSocketOut.sendUseProp(1, _loc3_.Place, _loc3_.Template.TemplateID);
    }
    else {
      SoundManager.instance.play("008");
    }
  }

  confirm(): void {
    if (PlayerManager.Instance.Self.Money >= ShopManager.Instance.getMoneyShopItemByTemplateID(EquipType.FREE_PROP_CARD).getItemPrice(1).moneyValue) {
      SocketManager.Instance.out.sendUseCard(-1, -1, [EquipType.FREE_PROP_CARD], 1, true);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIBtnPanel.stipple"));
    }
  }

}
$class(RightPropView, "game.view.propContainer.RightPropView");
