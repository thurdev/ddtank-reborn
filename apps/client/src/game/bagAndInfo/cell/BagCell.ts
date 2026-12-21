// Gerado de `bagAndInfo/cell/BagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, $pre, int } from "@ddt/flash/as3";
import { BaseCell } from "./BaseCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { SellGoodsFrame } from "../bag/SellGoodsFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DragEffect } from "./DragEffect";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { DragManager } from "../../ddt/manager/DragManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EquipType } from "../../ddt/data/EquipType";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { BreakGoodsBtn } from "../bag/BreakGoodsBtn";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BagInfo } from "../../ddt/data/BagInfo";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Event } from "@ddt/flash/events/Event";
import type { Sprite } from "@ddt/flash/display/Sprite";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_SellGoodsBtn from "../bag/SellGoodsBtn";
let SellGoodsBtn!: typeof $lazy_SellGoodsBtn.SellGoodsBtn; type SellGoodsBtn = $lazy_SellGoodsBtn.SellGoodsBtn;
$late(() => { SellGoodsBtn = $cls("bagAndInfo.bag.SellGoodsBtn"); });
import type * as $lazy_ContinueGoodsBtn from "../bag/ContinueGoodsBtn";
let ContinueGoodsBtn!: typeof $lazy_ContinueGoodsBtn.ContinueGoodsBtn; type ContinueGoodsBtn = $lazy_ContinueGoodsBtn.ContinueGoodsBtn;
$late(() => { ContinueGoodsBtn = $cls("bagAndInfo.bag.ContinueGoodsBtn"); });
import type * as $lazy_SkillItem from "../../petsBag/view/item/SkillItem";
let SkillItem!: typeof $lazy_SkillItem.SkillItem; type SkillItem = $lazy_SkillItem.SkillItem;
$late(() => { SkillItem = $cls("petsBag.view.item.SkillItem"); });
import type * as $lazy_PetBagController from "../../petsBag/controller/PetBagController";
let PetBagController!: typeof $lazy_PetBagController.PetBagController; type PetBagController = $lazy_PetBagController.PetBagController;
$late(() => { PetBagController = $cls("petsBag.controller.PetBagController"); });
import type * as $lazy_ChatManager from "../../ddt/manager/ChatManager";
let ChatManager!: typeof $lazy_ChatManager.ChatManager; type ChatManager = $lazy_ChatManager.ChatManager;
$late(() => { ChatManager = $cls("ddt.manager.ChatManager"); });

export class BagCell extends BaseCell {
  declare _place: number;
  declare _tbxCount: FilterFrameText;
  declare _bgOverDate: Bitmap;
  declare _cellMouseOverBg: Bitmap;
  declare _cellMouseOverFormer: Bitmap;
  declare _mouseOverEffBoolean: boolean;
  declare _bagType: number;
  declare _isShowIsUsedBitmap: boolean;
  declare _isUsed: boolean;
  declare _isUsedBitmap: Bitmap;
  declare placeArr: any[];
  declare temInfo: InventoryItemInfo;
  declare _sellFrame: SellGoodsFrame;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    var $pre__mouseOverEffBoolean: boolean = false;
    $pre__mouseOverEffBoolean = param5;
    super(...$pre(new.target, { "_mouseOverEffBoolean": $pre__mouseOverEffBoolean }, [!!Boolean(param4) ? param4 : ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellBgAsset"), param2, param3]) as [any, any, any]);
    this._place = param1;
  }

  set mouseOverEffBoolean(param1: boolean) {
    this._mouseOverEffBoolean = param1;
  }

  get bagType(): number {
    return this._bagType;
  }

  set bagType(param1: number) {
    param1 |= 0;
    this._bagType = param1;
  }

  setBgVisible(param1: boolean): void {
    this._bg.visible = param1;
  }

  createChildren(): void {
    super.createChildren();
    this.locked = false;
    this._bgOverDate = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.overDateBgAsset");
    if (this._mouseOverEffBoolean == true) {
      this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
      this._cellMouseOverFormer = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverShareBG");
      this.addChild(this._cellMouseOverBg);
      this.addChild(this._cellMouseOverFormer);
    }
    this.addChild(this._bgOverDate);
    this._tbxCount = ComponentFactory.Instance.creatComponentByStylename("BagCellCountText");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
    this.updateCount();
    this.checkOverDate();
    this.updateBgVisible(false);
  }

  set isUsed(param1: boolean) {
    this._isUsed = param1;
  }

  get isUsed(): boolean {
    return this._isUsed;
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (this.itemInfo) {
      this.isUsed = this.itemInfo.BagType == 0 && this.itemInfo.Place < 17;
    }
    if (param1 && this._isShowIsUsedBitmap && this.isUsed) {
      this.addIsUsedBitmap();
    }
    else if (!param1) {
      if (this._isUsedBitmap) {
        ObjectUtils.disposeObject(this._isUsedBitmap);
      }
      this._isUsedBitmap = null;
    }
    this.updateCount();
    this.checkOverDate();
    if ($is(this.info, InventoryItemInfo)) {
      this.locked = this.info["lock"];
    }
  }

  addIsUsedBitmap(): void {
    this._isUsedBitmap = ComponentFactory.Instance.creat("asset.store.isUsedBitmap");
    this._isUsedBitmap.x = 22;
    this._isUsedBitmap.y = 1;
    this.addChild(this._isUsedBitmap);
  }

  onMouseClick(param1: MouseEvent): void {
  }

  onMouseOver(param1: MouseEvent): void {
    super.onMouseOver(param1);
    this.updateBgVisible(true);
  }

  onMouseOut(param1: MouseEvent): void {
    super.onMouseOut(param1);
    this.updateBgVisible(false);
  }

  onParentMouseOver(param1: Bitmap): void {
    if (!this._cellMouseOverBg) {
      this._cellMouseOverBg = param1;
      this.addChild(this._cellMouseOverBg);
      super.setChildIndex(this._cellMouseOverBg, 1);
      this.updateBgVisible(true);
    }
  }

  onParentMouseOut(): void {
    if (this._cellMouseOverBg) {
      this.updateBgVisible(false);
      this._cellMouseOverBg = null;
    }
  }

  updateBgVisible(param1: boolean): void {
    if (this._cellMouseOverBg) {
      this._cellMouseOverBg.visible = param1;
      this._cellMouseOverFormer.visible = param1;
      this.setChildIndex(this._cellMouseOverFormer, this.numChildren - 1);
    }
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: any = null;
    var _loc2_: any = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      param1.action = "none";
      super.dragStop(param1);
      return;
    }
    if ($is(param1.data, InventoryItemInfo)) {
      _loc3_ = $as(param1.data, InventoryItemInfo);
      if (this.locked) {
        if (_loc3_ == this.info) {
          this.locked = false;
          DragManager.acceptDrag(this);
        }
        else {
          DragManager.acceptDrag(this, "none");
        }
      }
      else {
        if (this._bagType == 11 || _loc3_.BagType == 11 || this._bagType == 51 || _loc3_.BagType == 51) {
          if (param1.action == "split") {
            param1.action = "none";
          }
          else if (this._bagType != 11 && this._bagType != 51) {
            SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, this._bagType, this.place, _loc3_.Count);
            param1.action = "none";
          }
          else if (this._bagType == _loc3_.BagType) {
            if ((this._bagType == 11 || _loc3_.BagType == 11) && this.place >= PlayerManager.Instance.Self.consortiaInfo.StoreLevel * 10) {
              param1.action = "none";
            }
            else {
              SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, _loc3_.BagType, this.place, _loc3_.Count);
            }
          }
          else if ((this._bagType == 11 || _loc3_.BagType == 11) && PlayerManager.Instance.Self.consortiaInfo.StoreLevel < 1) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.cellDoubleClick"));
            param1.action = "none";
          }
          else {
            SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, this._bagType, this.place, _loc3_.Count);
            param1.action = "none";
          }
        }
        else if (_loc3_.BagType == this._bagType) {
          if (!this.itemInfo) {
            if (_loc3_.isMoveSpace) {
              SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, _loc3_.BagType, this.place, _loc3_.Count);
            }
            param1.action = "none";
            return;
          }
          if (_loc3_.CategoryID == this.itemInfo.CategoryID && _loc3_.Place <= 30 && (_loc3_.BindType == 1 || _loc3_.BindType == 2 || _loc3_.BindType == 3) && this.itemInfo.IsBinds == false && EquipType.canEquip(_loc3_)) {
            _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, 2);
            _loc2_.addEventListener("response", $m(this, "__onCellResponse"));
            this.temInfo = _loc3_;
          }
          else if (EquipType.isHealStone(_loc3_)) {
            if (PlayerManager.Instance.Self.Grade >= int(_loc3_.Property1)) {
              SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, _loc3_.BagType, this.place, _loc3_.Count);
              param1.action = "none";
            }
            else if (param1.action == "move") {
              if ($is(param1.source, BagCell)) {
                (param1.source as BagCell).locked = false;
              }
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.HealStone.ErrorGrade", _loc3_.Property1));
            }
          }
          else {
            SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, _loc3_.BagType, this.place, _loc3_.Count);
            param1.action = "none";
          }
        }
        else if (_loc3_.BagType == 12) {
          if (_loc3_.CategoryID == 20 || _loc3_.CategoryID == 34) {
            SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, this._bagType, this.place, _loc3_.Count);
          }
          param1.action = "none";
        }
        else {
          param1.action = "none";
        }
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, SellGoodsBtn)) {
      if (!this.locked && this._info && this._bagType != 11 && this._bagType != 51) {
        this.locked = true;
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, ContinueGoodsBtn)) {
      if (!this.locked && this._info && this._bagType != 11 && this._bagType != 51) {
        this.locked = true;
        DragManager.acceptDrag(this, "none");
      }
    }
    else if ($is(param1.data, BreakGoodsBtn)) {
      if (!this.locked && this._info) {
        DragManager.acceptDrag(this);
      }
    }
  }

  dragDrop1(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: BaseAlerFrame = null;
    if ($is(param1.source, SkillItem)) {
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      param1.action = DragEffect.NONE;
      super.dragStop(param1);
      return;
    }
    if ($is(param1.data, InventoryItemInfo)) {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      if (this.locked) {
        if (_loc2_ == this.info) {
          this.locked = false;
          DragManager.acceptDrag(this);
        }
        else {
          DragManager.acceptDrag(this, DragEffect.NONE);
        }
      }
      else {
        if (this._bagType == 11 || _loc2_.BagType == 11) {
          if (param1.action == DragEffect.SPLIT) {
            param1.action = DragEffect.NONE;
          }
          else if (this._bagType != 11) {
            SocketManager.Instance.out.sendMoveGoods(BagInfo.CONSORTIA, _loc2_.Place, this._bagType, this.place, _loc2_.Count);
            param1.action = DragEffect.NONE;
          }
          else if (this._bagType == _loc2_.BagType) {
            if (this.place >= PlayerManager.Instance.Self.consortiaInfo.StoreLevel * 10) {
              param1.action = DragEffect.NONE;
            }
            else {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
            }
          }
          else if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel < 1) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.cellDoubleClick"));
            param1.action = DragEffect.NONE;
          }
          else {
            SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, this._bagType, this.place, _loc2_.Count);
            param1.action = DragEffect.NONE;
          }
        }
        else if (_loc2_.BagType == this._bagType) {
          if (!this.itemInfo) {
            if (_loc2_.isMoveSpace) {
              if (!PetBagController.instance().petModel.currentPetInfo) {
                SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
                param1.action = DragEffect.NONE;
                return;
              }
              if (_loc2_.CategoryID == 50 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 0) {
                SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 0);
                PetBagController.instance().isEquip = false;
              }
              else if (_loc2_.CategoryID == 51 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 1) {
                SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 1);
                PetBagController.instance().isEquip = false;
              }
              else if (_loc2_.CategoryID == 52 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 2) {
                SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 2);
                PetBagController.instance().isEquip = false;
              }
              else {
                SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
              }
            }
            param1.action = DragEffect.NONE;
            return;
          }
          if (_loc2_.CategoryID == this.itemInfo.CategoryID && _loc2_.Place <= 30 && (_loc2_.BindType == 1 || _loc2_.BindType == 2 || _loc2_.BindType == 3) && this.itemInfo.IsBinds == false && EquipType.canEquip(_loc2_)) {
            _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
            _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onCellResponse"));
            this.temInfo = _loc2_;
          }
          else if (EquipType.isHealStone(_loc2_)) {
            if (PlayerManager.Instance.Self.Grade >= int(_loc2_.Property1)) {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
              param1.action = DragEffect.NONE;
            }
            else if (param1.action == DragEffect.MOVE) {
              if ($is(param1.source, BagCell)) {
                (param1.source as BagCell).locked = false;
              }
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.HealStone.ErrorGrade", _loc2_.Property1));
            }
          }
          else {
            if (!PetBagController.instance().petModel.currentPetInfo) {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
              param1.action = DragEffect.NONE;
              return;
            }
            if (PetBagController.instance().isEquip) {
              PetBagController.instance().isEquip = false;
              param1.action = DragEffect.NONE;
              DragManager.acceptDrag(this);
              return;
            }
            if (_loc2_.CategoryID == 50 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 0) {
              SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 0);
            }
            else if (_loc2_.CategoryID == 51 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 1) {
              SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 1);
            }
            else if (_loc2_.CategoryID == 52 && int(_loc2_.Property2) <= PetBagController.instance().petModel.currentPetInfo.Level && _loc2_.Place == 2) {
              SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, 2);
            }
            else {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
            }
            if (!this.isPetBagCellMove($as(param1.source, BagCell), this)) {
              param1.action = DragEffect.NONE;
            }
          }
        }
        else if (_loc2_.BagType == BagInfo.STOREBAG) {
          if (_loc2_.CategoryID == EquipType.TEXP || _loc2_.CategoryID == EquipType.FOOD) {
            SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, this._bagType, this.place, _loc2_.Count);
          }
          param1.action = DragEffect.NONE;
        }
        else {
          param1.action = DragEffect.NONE;
        }
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, SellGoodsBtn)) {
      if (!this.locked && this._info && this._bagType != 11) {
        this.locked = true;
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, ContinueGoodsBtn)) {
      if (!this.locked && this._info && this._bagType != 11) {
        this.locked = true;
        DragManager.acceptDrag(this, DragEffect.NONE);
      }
    }
    else if ($is(param1.data, BreakGoodsBtn)) {
      if (!this.locked && this._info) {
        DragManager.acceptDrag(this);
      }
    }
  }

  isPetBagCellMove(param1: BagCell, param2: BagCell): boolean {
    var _loc3_: InventoryItemInfo = $as(param2.info, InventoryItemInfo);
    var _loc4_: InventoryItemInfo = $as(param1.info, InventoryItemInfo);
    if (this.placeArr.indexOf(_loc3_.Place) != -1 && this.placeArr.indexOf(_loc4_.Place) == -1) {
      return false;
    }
    return true;
  }

  sendDefy$BagCell(): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.canEquip(this.temInfo)) {
      SocketManager.Instance.out.sendMoveGoods(this.temInfo.BagType, this.temInfo.Place, this.temInfo.BagType, this.place, this.temInfo.Count);
    }
  }

  dragStart(): void {
    super.dragStart();
    if (this._info && this._pic.numChildren > 0) {
      this.dispatchEvent(new CellEvent(CellEvent.DRAGSTART, this.info, true));
    }
  }

  dragStop(param1: DragEffect): void {
    var _loc3_: number = 0;
    var _loc4_: BagCell = null;
    SoundManager.instance.play("008");
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, null, true));
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        if ($is(param1.target, BagCell)) {
          _loc4_ = $as(param1.target, BagCell);
          if (_loc2_.CategoryID == _loc4_.info.CategoryID) {
            if (this.placeArr.indexOf(_loc2_.Place) != -1) {
              _loc3_ = _loc4_.itemInfo.Place;
            }
            else {
              _loc3_ = _loc2_.Place;
            }
            SocketManager.Instance.out.addPetEquip(_loc3_, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
          }
        }
        else {
          SocketManager.Instance.out.addPetEquip(_loc2_.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
      }
    }
    if (param1.action == DragEffect.MOVE && param1.target != null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      return;
    }
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else if (_loc2_ && _loc2_.BagType == BagInfo.CONSORTIA) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else if (_loc2_ && _loc2_.BagType == BagInfo.STOREBAG) {
        this.locked = false;
      }
      else if (_loc2_.CategoryID == 34) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagAndInfo.sell.CanNotSell"));
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else {
        this.locked = false;
        this.sellItem(_loc2_);
      }
    }
    else if (param1.action == DragEffect.SPLIT && param1.target == null) {
      this.locked = false;
    }
    else {
      super.dragStop(param1);
    }
  }

  dragStop1(param1: DragEffect): void {
    var _loc3_: number = 0;
    var _loc4_: BagCell = null;
    SoundManager.instance.play("008");
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, null, true));
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        if ($is(param1.target, BagCell)) {
          _loc4_ = $as(param1.target, BagCell);
          if (_loc2_.CategoryID == _loc4_.info.CategoryID) {
            if (this.placeArr.indexOf(_loc2_.Place) != -1) {
              _loc3_ = _loc4_.itemInfo.Place;
            }
            else {
              _loc3_ = _loc2_.Place;
            }
            SocketManager.Instance.out.addPetEquip(_loc3_, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
          }
        }
        else {
          SocketManager.Instance.out.addPetEquip(_loc2_.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
      }
    }
    if (param1.action == DragEffect.MOVE && param1.target != null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      return;
    }
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else if (_loc2_ && _loc2_.BagType == BagInfo.CONSORTIA) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else if (_loc2_ && _loc2_.BagType == BagInfo.STOREBAG) {
        this.locked = false;
      }
      else if (_loc2_.CategoryID == 34) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagAndInfo.sell.CanNotSell"));
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else {
        this.locked = false;
        this.sellItem(_loc2_);
      }
    }
    else if (param1.action == DragEffect.SPLIT && param1.target == null) {
      this.locked = false;
    }
    else {
      super.dragStop(param1);
    }
  }

  dragCountStart(param1: number): void {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: string = null;
    if (this._info && !this.locked && this.stage && param1 != 0) {
      _loc2_ = this.itemInfo;
      _loc3_ = DragEffect.MOVE;
      if (param1 != this.itemInfo.Count) {
        _loc2_ = new InventoryItemInfo();
        _loc2_.ItemID = this.itemInfo.ItemID;
        _loc2_.BagType = this.itemInfo.BagType;
        _loc2_.Place = this.itemInfo.Place;
        _loc2_.IsBinds = this.itemInfo.IsBinds;
        _loc2_.BeginDate = this.itemInfo.BeginDate;
        _loc2_.ValidDate = this.itemInfo.ValidDate;
        _loc2_.Count = param1;
        _loc2_.NeedSex = this.itemInfo.NeedSex;
        _loc3_ = DragEffect.SPLIT;
      }
      if (DragManager.startDrag(this, _loc2_, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, _loc3_)) {
        this.locked = true;
      }
    }
  }

  sellItem(param1: InventoryItemInfo = null): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (EquipType.isValuableEquip(this.info)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.SellGoodsBtn.CantSellEquip"));
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.view.bagII.SellGoodsBtn.CantSellEquip"));
      return;
    }
    if (EquipType.isPetSpeciallFood(this.info)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagAndInfo.sell.CanNotSell"));
    }
    else {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      this.showSellFrame(param1);
    }
  }

  showSellFrame(param1: InventoryItemInfo): void {
    if (this._sellFrame == null) {
      this._sellFrame = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame");
      this._sellFrame.itemInfo = param1;
      this._sellFrame.addEventListener(SellGoodsFrame.CANCEL, $m(this, "disposeSellFrame"));
      this._sellFrame.addEventListener(SellGoodsFrame.OK, $m(this, "disposeSellFrame"));
    }
    LayerManager.Instance.addToLayer(this._sellFrame, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  disposeSellFrame(param1: Event): void {
    if (this._sellFrame) {
      this._sellFrame.dispose();
      this._sellFrame.removeEventListener(SellGoodsFrame.CANCEL, $m(this, "disposeSellFrame"));
      this._sellFrame.removeEventListener(SellGoodsFrame.OK, $m(this, "disposeSellFrame"));
    }
    this._sellFrame = null;
  }

  __onCellResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (EquipType.isHealStone(this.info)) {
        if (PlayerManager.Instance.Self.Grade >= int(this.info.Property1)) {
          this.sendDefy$BagCell();
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.HealStone.ErrorGrade", this.info.Property1));
        }
      }
      else {
        this.sendDefy$BagCell();
      }
    }
  }

  getAlertInfo(): AlertInfo {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.autoDispose = true;
    _loc1_.showSubmit = true;
    _loc1_.showCancel = true;
    _loc1_.enterEnable = true;
    _loc1_.escEnable = true;
    _loc1_.moveEnable = false;
    _loc1_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    _loc1_.data = LanguageMgr.GetTranslation("tank.view.bagII.SellGoodsBtn.sure").replace("{0}", (this._info as InventoryItemInfo).Count * this._info.ReclaimValue + (this._info.ReclaimType == 1 ? LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.gold") : (this._info.ReclaimType == 2 ? LanguageMgr.GetTranslation("tank.gameover.takecard.gifttoken") : "")));
    return _loc1_;
  }

  confirmCancel(): void {
    this.locked = false;
  }

  get place(): number {
    return this._place;
  }

  get itemInfo(): InventoryItemInfo {
    return $as(this._info, InventoryItemInfo);
  }

  replaceBg(param1: Sprite): void {
    this._bg = param1;
  }

  updateCount(): void {
    if (this._tbxCount) {
      if (this._info && this.itemInfo && this.itemInfo.MaxCount > 1) {
        this._tbxCount.text = String(this.itemInfo.Count);
        this._tbxCount.visible = true;
        this.addChild(this._tbxCount);
      }
      else {
        this._tbxCount.visible = false;
      }
    }
  }

  checkOverDate(): void {
    if (this._bgOverDate) {
      if (this.itemInfo && this.itemInfo.getRemainDate() <= 0) {
        this._bgOverDate.visible = true;
        this.addChild(this._bgOverDate);
        this._pic.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
      }
      else {
        this._bgOverDate.visible = false;
        if (this._pic) {
          this._pic.filters = [];
        }
      }
    }
  }

  setCount(param1: number): void {
    param1 |= 0;
    if (this._tbxCount) {
      this._tbxCount.text = String(param1);
      this._tbxCount.visible = true;
      this._tbxCount.x = this._contentWidth - this._tbxCount.width;
      this._tbxCount.y = this._contentHeight - this._tbxCount.height;
      this.addChild(this._tbxCount);
    }
  }

  set BGVisible(param1: boolean) {
    this._bg.visible = param1;
  }

  dispose(): void {
    if (this._isUsedBitmap) {
      ObjectUtils.disposeObject(this._isUsedBitmap);
    }
    this._isUsedBitmap = null;
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = null;
    if (this._bgOverDate) {
      ObjectUtils.disposeObject(this._bgOverDate);
    }
    this._bgOverDate = null;
    if (this._cellMouseOverBg) {
      ObjectUtils.disposeObject(this._cellMouseOverBg);
    }
    this._cellMouseOverBg = null;
    if (this._cellMouseOverFormer) {
      ObjectUtils.disposeObject(this._cellMouseOverFormer);
    }
    this._cellMouseOverFormer = null;
    super.dispose();
  }

  refreshTbxPos(): void {
    this._tbxCount.x = this._pic.x + this._contentWidth - this._tbxCount.width - 4;
    this._tbxCount.y = this._pic.y + this._contentHeight - this._tbxCount.height - 2;
  }

  refreshCountTxtPos(): void {
    if (this._tbxCount) {
      this._tbxCount.x = this._contentWidth - this._tbxCount.width;
      this._tbxCount.y = this._contentHeight - this._tbxCount.height;
    }
  }

  setCountNotVisible(): void {
    if (this._tbxCount) {
      this._tbxCount.visible = false;
    }
  }

  lightPic(): void {
    if (this._pic) {
      this._pic.filters = [];
    }
  }

  grayPic(): void {
    this._pic.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
  }

  get info(): any { return super.info; }
}
$class(BagCell, "bagAndInfo.cell.BagCell", {
  fields(this: BagCell) {
    this._place ??= 0;
    this._tbxCount ??= null;
    this._bgOverDate ??= null;
    this._cellMouseOverBg ??= null;
    this._cellMouseOverFormer ??= null;
    this._mouseOverEffBoolean ??= false;
    this._bagType ??= 0;
    this._isShowIsUsedBitmap ??= false;
    this._isUsed ??= false;
    this._isUsedBitmap ??= null;
    this.placeArr ??= null;
    this.temInfo ??= null;
    this._sellFrame ??= null;
    this.placeArr = [0, 1, 2];
  },
  describe: "a:mouseOverEffBoolean:Boolean:writeonly;a:bagType:int:readwrite;a:isUsed:Boolean:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:place:int:readonly;a:itemInfo:ddt.data.goods::InventoryItemInfo:readonly;a:BGVisible:Boolean:writeonly",
});
