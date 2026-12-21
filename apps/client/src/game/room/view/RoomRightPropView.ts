// Gerado de `room/view/RoomRightPropView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomPropCell } from "./RoomPropCell";
import { PropInfo } from "../../ddt/data/PropInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopType } from "../../ddt/data/ShopType";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { RoomManager } from "../RoomManager";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { Step } from "../../trainer/data/Step";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { BagEvent } from "../../ddt/events/BagEvent";
import { RoomEvent } from "../../ddt/events/RoomEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { StripTip } from "../../ddt/command/StripTip";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class RoomRightPropView extends Sprite {
  declare _bg: Bitmap;
  declare _upCells: any[];
  declare _upCellsContainer: HBox;
  declare _downCellsContainer: SimpleTileList;
  declare _roomIDTxt: FilterFrameText;
  declare _chanelNameTxt: FilterFrameText;
  declare _goldInfoTxt: FilterFrameText;
  declare _roomNameTxt: FilterFrameText;
  declare _upCellsStripTip: StripTip;
  declare _downCellsStripTip: StripTip;

  static readonly UPCELLS_NUMBER: number = 3;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: RoomPropCell = null;
    var _loc6_: PropInfo = null;
    var _loc7_: RoomPropCell = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.view.RoomRightPropViewBGAsset");
    this.addChild(this._bg);
    this._upCellsContainer = ComponentFactory.Instance.creatCustomObject("room.upCellsContainer");
    this.addChild(this._upCellsContainer);
    this._downCellsContainer = ComponentFactory.Instance.creatCustomObject("room.downCellsContainer", [4]);
    this.addChild(this._downCellsContainer);
    this._upCells = [];
    var _loc1_: number = 0;
    while (_loc1_ < RoomRightPropView.UPCELLS_NUMBER) {
      _loc5_ = new RoomPropCell(true, _loc1_);
      this._upCellsContainer.addChild(_loc5_);
      this._upCells.push(_loc5_);
      _loc1_++;
    }
    var _loc2_: ShopItemInfo[] = ShopManager.Instance.getGoodsByType(ShopType.ROOM_PROP);
    var _loc3_: number = 0;
    while (_loc3_ < this.getPropNum()) {
      _loc6_ = new PropInfo(_loc2_[_loc3_].TemplateInfo);
      _loc7_ = new RoomPropCell(false, _loc1_);
      this._downCellsContainer.addChild(_loc7_);
      _loc7_.info = _loc6_;
      _loc3_++;
    }
    this._roomIDTxt = ComponentFactory.Instance.creatComponentByStylename("roomIDText");
    this.addChild(this._roomIDTxt);
    this._chanelNameTxt = ComponentFactory.Instance.creatComponentByStylename("roomChanelNameText");
    this.addChild(this._chanelNameTxt);
    this._roomNameTxt = ComponentFactory.Instance.creatComponentByStylename("roomNameText");
    this.addChild(this._roomNameTxt);
    for (_loc4_ of $each(PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items)) {
      this._upCells[_loc4_.Place].info = new PropInfo(PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items.get(_loc4_.Place));
    }
    this._roomIDTxt.text = RoomManager.Instance.current.ID.toString();
    this._chanelNameTxt.text = ServerManager.Instance.current.Name;
    this._roomNameTxt.text = RoomManager.Instance.current.Name;
    this.creatTipShapeTip();
  }

  getPropNum(): number {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.FROZE_PROP_OPEN)) {
      return 8;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HIDE_PROP_OPEN)) {
      return 7;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_PROP_OPEN)) {
      return 4;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUILD_PROP_OPEN)) {
      return 3;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HP_PROP_OPEN)) {
      return 2;
    }
    return 0;
  }

  initEvents(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__updateGold"));
    PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).addEventListener(BagEvent.UPDATE, $m(this, "__updateBag"));
    RoomManager.Instance.current.addEventListener(RoomEvent.ROOM_NAME_CHANGED, $m(this, "_roomNameChanged"));
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__updateGold"));
    PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__updateBag"));
    RoomManager.Instance.current.removeEventListener(RoomEvent.ROOM_NAME_CHANGED, $m(this, "_roomNameChanged"));
  }

  _roomNameChanged(param1: RoomEvent): void {
    this._roomNameTxt.text = RoomManager.Instance.current.Name;
  }

  creatTipShapeTip(): void {
    this._upCellsStripTip = ComponentFactory.Instance.creatCustomObject("room.upRightPropTip");
    this._downCellsStripTip = ComponentFactory.Instance.creatCustomObject("room.downRightPropTip");
    this._upCellsStripTip.tipData = LanguageMgr.GetTranslation("room.roomRightPropView.uppropTip");
    this._downCellsStripTip.tipData = LanguageMgr.GetTranslation("room.roomRightPropView.downpropTip");
    this.addChild(this._upCellsStripTip);
    this.addChild(this._downCellsStripTip);
  }

  __updateGold(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.GOLD)) {}
  }

  __updateBag(param1: BagEvent): void {
    var _loc2_: InventoryItemInfo = null;
    for (_loc2_ of $each(param1.changedSlots)) {
      if (PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items.get(_loc2_.Place) == null) {
        this._upCells[_loc2_.Place].info = null;
        break;
      }
      this._upCells[_loc2_.Place].info = new PropInfo(PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items.get(_loc2_.Place));
    }
  }

  _cellClick(param1: MouseEvent): void {
    var _loc3_: RoomPropCell = null;
    var _loc2_: number = 0;
    for (_loc3_ of $each(this._upCells)) {
      if (_loc3_.info != null) {
        _loc2_++;
      }
    }
    if (_loc2_ > RoomRightPropView.UPCELLS_NUMBER) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("room.roomRightPropView.bagFull"));
    }
  }

  dispose(): void {
    this.removeEvents();
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this._upCells = null;
    this._upCellsContainer.dispose();
    this._upCellsContainer = null;
    this._downCellsContainer.dispose();
    this._downCellsContainer = null;
    this._roomIDTxt.dispose();
    this._roomIDTxt = null;
    this._chanelNameTxt.dispose();
    this._chanelNameTxt = null;
    this._roomNameTxt.dispose();
    this._roomNameTxt = null;
    if (this._upCellsStripTip) {
      ObjectUtils.disposeObject(this._upCellsStripTip);
    }
    this._upCellsStripTip = null;
    if (this._downCellsStripTip) {
      ObjectUtils.disposeObject(this._downCellsStripTip);
    }
    this._downCellsStripTip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomRightPropView, "room.view.RoomRightPropView", {
  implements: [Disposeable],
  fields(this: RoomRightPropView) {
    this._bg ??= null;
    this._upCells ??= null;
    this._upCellsContainer ??= null;
    this._downCellsContainer ??= null;
    this._roomIDTxt ??= null;
    this._chanelNameTxt ??= null;
    this._goldInfoTxt ??= null;
    this._roomNameTxt ??= null;
    this._upCellsStripTip ??= null;
    this._downCellsStripTip ??= null;
  },
});
