// Gerado de `bagAndInfo/cell/PersonalInfoCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BagCell } from "./BagCell";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "./DragEffect";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../ddt/data/BagInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { GemstoneInfo } from "../../gemstone/info/GemstoneInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class PersonalInfoCell extends BagCell {
  declare gemstoneList: GemstoneInfo[];
  declare _isGemstone: boolean;
  declare _shineObject: MovieClip;

  constructor(param1: number = 0, param2: ItemTemplateInfo = null, param3: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3);
    this._bg.visible = false;
    this._picPos = new Point(2, 0);
    this.initEvents();
  }

  initEvents(): void {
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "onClick"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "onDoubleClick"));
    DoubleClickManager.Instance.enableDoubleClick(this);
  }

  removeEvents(): void {
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "onClick"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "onDoubleClick"));
    DoubleClickManager.Instance.disableDoubleClick(this);
  }

  dragStart(): void {
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      if (DragManager.startDrag(this, this._info, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE)) {
        SoundManager.instance.play("008");
        this.locked = true;
      }
    }
  }

  onMouseOver(param1: MouseEvent): void {
  }

  onMouseClick(param1: MouseEvent): void {
  }

  onClick(param1: InteractiveEvent): void {
    this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, this));
  }

  onDoubleClick(param1: InteractiveEvent): void {
    SoundManager.instance.playButtonSound();
    if (this.info) {
      this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, this));
    }
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      param1.action = DragEffect.NONE;
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    if (_loc2_.Place < 29 && _loc2_.BagType != BagInfo.PROPBAG) {
      return;
    }
    if ((_loc2_.BindType == 1 || _loc2_.BindType == 2 || _loc2_.BindType == 3) && _loc2_.IsBinds == false && _loc2_.TemplateID != EquipType.WISHBEAD_ATTACK && _loc2_.TemplateID != EquipType.WISHBEAD_DEFENSE && _loc2_.TemplateID != EquipType.WISHBEAD_AGILE) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onBindResponse"));
      this.temInfo = _loc2_;
      DragManager.acceptDrag(this, DragEffect.NONE);
      return;
    }
    if (_loc2_) {
      param1.action = DragEffect.NONE;
      if (_loc2_.Place < 31) {
        DragManager.acceptDrag(this);
      }
      else if (PlayerManager.Instance.Self.canEquip(_loc2_)) {
        if (_loc2_.CategoryID == 50 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level) {
          SocketManager.Instance.out.addPetEquip(_loc2_.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
        else if (_loc2_.CategoryID == 51 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level) {
          SocketManager.Instance.out.addPetEquip(_loc2_.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
        else if (_loc2_.CategoryID == 52 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level) {
          SocketManager.Instance.out.addPetEquip(_loc2_.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
        else {
          if (_loc2_.CategoryID == 52 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 50) {
            DragManager.acceptDrag(this);
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.petEquipLevelNo"));
            return;
          }
          SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, _loc2_.Place, BagInfo.EQUIPBAG, PlayerManager.Instance.getDressEquipPlace(_loc2_), _loc2_.Count);
        }
        DragManager.acceptDrag(this, DragEffect.MOVE);
      }
      else {
        DragManager.acceptDrag(this, DragEffect.NONE);
      }
    }
  }

  checkOverDate(): void {
    if (this._bgOverDate) {
      this._bgOverDate.visible = false;
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.sendDefy$PersonalInfoCell();
    }
  }

  __onBindResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.sendBindDefy();
    }
  }

  sendDefy$PersonalInfoCell(): void {
    var _loc1_: number = 0;
    if (PlayerManager.Instance.Self.canEquip(this.temInfo)) {
      _loc1_ = PlayerManager.Instance.getDressEquipPlace(this.temInfo);
      SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, this.temInfo.Place, BagInfo.EQUIPBAG, _loc1_);
    }
  }

  sendBindDefy(): void {
    if (PlayerManager.Instance.Self.canEquip(this.temInfo)) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, this.temInfo.Place, BagInfo.EQUIPBAG, this._place, this.temInfo.Count);
    }
  }

  getCellIndex(param1: ItemTemplateInfo): any[] {
    if (EquipType.isWeddingRing(param1)) {
      return [9, 10, 16];
    }
    switch (param1.CategoryID) {
      case EquipType.HEAD:
        return [0];
      case EquipType.GLASS:
        return [1];
      case EquipType.HAIR:
        return [2];
      case EquipType.EFF:
        return [3];
      case EquipType.CLOTH:
        return [4];
      case EquipType.FACE:
        return [5];
      case EquipType.ARM:
        return [6];
      case EquipType.ARMLET:
      case EquipType.TEMPARMLET:
        return [7, 8];
      case EquipType.RING:
      case EquipType.TEMPRING:
        return [9, 10];
      case EquipType.SUITS:
        return [11];
      case EquipType.NECKLACE:
        return [12];
      case EquipType.WING:
        return [13];
      case EquipType.CHATBALL:
        return [14];
      case EquipType.OFFHAND:
        return [15];
      default:
        return [-1];
    }
  }

  dragStop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      param1.action = DragEffect.NONE;
      super.dragStop(param1);
    }
    this.locked = false;
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, null, true));
  }

  shine(): void {
    if (this._shineObject == null) {
      this._shineObject = $as(ComponentFactory.Instance.creatCustomObject("asset.core.playerInfoCellShine"), MovieClip);
    }
    this.addChild(this._shineObject);
    this._shineObject.gotoAndPlay(1);
  }

  stopShine(): void {
    if (this._shineObject != null && this.contains(this._shineObject)) {
      this.removeChild(this._shineObject);
    }
    if (this._shineObject != null) {
      this._shineObject.gotoAndStop(1);
    }
  }

  updateCount(): void {
    if (this._tbxCount) {
      if (this._info && this.itemInfo && this.itemInfo.Count > 1) {
        this._tbxCount.text = String(this.itemInfo.Count);
        this._tbxCount.visible = true;
        this.addChild(this._tbxCount);
      }
      else {
        this._tbxCount.visible = false;
      }
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._shineObject != null) {
      ObjectUtils.disposeAllChildren(this._shineObject);
    }
    this._shineObject = null;
    super.dispose();
  }

}
$class(PersonalInfoCell, "bagAndInfo.cell.PersonalInfoCell", {
  fields(this: PersonalInfoCell) {
    this.gemstoneList ??= null;
    this._isGemstone = false;
    this._shineObject ??= null;
  },
  describe: "v:gemstoneList:__AS3__.vec::Vector.<gemstone.info::GemstoneInfo>",
});
