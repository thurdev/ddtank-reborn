// Gerado de `store/view/embed/EmbedStoneCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../../bagAndInfo/cell/LinkedBagCell";
import { ShineObject } from "../../../ddt/command/ShineObject";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StoreModel } from "../../data/StoreModel";
import { EmbedBackoutEvent } from "../../events/EmbedBackoutEvent";
import { Point } from "@ddt/flash/geom/Point";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { EquipType } from "../../../ddt/data/EquipType";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { EmbedBackoutButton } from "./EmbedBackoutButton";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { EmbedEvent } from "../../events/EmbedEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { MultipleLineTip } from "../../../ddt/view/tips/MultipleLineTip";
import type { OneLineTip } from "../../../ddt/view/tips/OneLineTip";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class EmbedStoneCell extends LinkedBagCell {
  declare _id: number;
  declare _state: number;
  declare _stoneType: number;
  declare _shiner: ShineObject;
  declare _tipPanel: Sprite;
  declare _tipDerial: boolean;
  declare tipSprite: Sprite;
  declare _tipOne: MultipleLineTip;
  declare _tipTwo: OneLineTip;
  declare _openGrid: ScaleFrameImage;
  declare _closeStrip: Bitmap;
  declare _holeLv: number;
  declare _holeExp: number;
  declare _closeTipsStrArr: any[];

  static readonly FivePlaceInStoreBag: number = 1;
  static readonly SixPlaceInStoreBag: number = 2;
  static readonly Close: number = -1;
  static readonly Empty: number = 0;
  static readonly Full: number = 1;
  static readonly ATTACK: number = 1;
  static readonly DEFENSE: number = 2;
  static readonly ATTRIBUTE: number = 3;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    var _loc3_: Sprite = new Sprite();
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.EmbedCellBG");
    _loc3_.addChild(_loc4_);
    super(_loc3_);
    this._id = param1;
    this._stoneType = param2;
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.store.EmbedStoneCellShine"));
    this._shiner.mouseChildren = this._shiner.mouseEnabled = this._shiner.visible = false;
    this.addChild(this._shiner);
    this._openGrid = ComponentFactory.Instance.creatComponentByStylename("store.EmbedOpenGrid");
    this._openGrid.setFrame(1);
    this.addChildAt(this._openGrid, 0);
    if (this._id >= 5) {
      this._closeStrip = ComponentFactory.Instance.creatBitmap("asset.store.EmbedFiveSixGridClose");
    }
    else {
      this._closeStrip = ComponentFactory.Instance.creatBitmap("asset.store.EmbedGridClose");
    }
    this.addChild(this._closeStrip);
    this.DoubleClickEnabled = false;
    this.close();
    this._tipOne = ComponentFactory.Instance.creatCustomObject("store.multipleLineTip");
    this._tipTwo = ComponentFactory.Instance.creatCustomObject("store.embedStoneCellCloseTip");
    this._tipTwo.tipData = this._closeTipsStrArr[param1 - 1];
    this.initEvents();
  }

  holeLvUp(): void {
    var _loc1_: MovieClip = null;
    _loc1_ = null;
    _loc1_ = ClassUtils.CreatInstance("asset.store.embed.HoleExpUp");
    _loc1_.x = 25;
    _loc1_.y = 69;
    var _loc2_: MovieClipWrapper = new MovieClipWrapper(_loc1_, true, true);
    this.addChild(_loc2_.movie);
  }

  get allowDrag(): boolean {
    return false;
  }

  dragStart(): void {
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      if (DragManager.startDrag(this, this._info, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE)) {
        this.locked = true;
      }
    }
    if (this._info && this._pic.numChildren > 0) {
      this.dispatchEvent(new CellEvent(CellEvent.DRAGSTART, this.info, true));
    }
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "onMouseDown"));
  }

  onMouseOver(param1: MouseEvent): void {
    if (this._state == EmbedStoneCell.Full && !this._tipDerial && this.info) {
      if (this._id > 4) {
        if (this._holeLv >= StoreModel.getHoleMaxOpLv()) {
          this.dispatchEvent(new EmbedBackoutEvent(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OVER, this._id, this.info.TemplateID));
        }
      }
      else {
        this.dispatchEvent(new EmbedBackoutEvent(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OVER, this._id, this.info.TemplateID));
      }
    }
    if (this._state != EmbedStoneCell.Close && this._info == null) {
      this._tipOne.x = this.localToGlobal(new Point(this.width, this.height)).x + 8;
      this._tipOne.y = this.localToGlobal(new Point(this.width, this.height)).y + 8;
      LayerManager.Instance.addToLayer(this._tipOne, LayerManager.GAME_TOP_LAYER);
      return;
    }
    if (this._closeStrip.visible && this._info == null) {
      this._tipTwo.x = this.localToGlobal(new Point(this.width, this.height)).x + 8;
      this._tipTwo.y = this.localToGlobal(new Point(this.width, this.height)).y + 8;
      LayerManager.Instance.addToLayer(this._tipTwo, LayerManager.GAME_TOP_LAYER);
    }
  }

  onMouseClick(param1: MouseEvent): void {
    super.onMouseClick(param1);
  }

  onMouseDown(param1: MouseEvent): void {
    if (this.info) {
      this.dispatchEvent(new EmbedBackoutEvent(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_DOWN, this._id, this.info.TemplateID));
    }
  }

  showTip(param1: MouseEvent): void {
  }

  closeTip(param1: MouseEvent): void {
    super.onMouseOut(param1);
  }

  onMouseOut(param1: MouseEvent): void {
    if (this._state == EmbedStoneCell.Full && !this._tipDerial && this._info != null) {
      this.dispatchEvent(new EmbedBackoutEvent(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OUT, this._id, this.info.TemplateID));
    }
    if (this._state != EmbedStoneCell.Close && this._info == null) {
      if (this._tipOne.parent) {
        this._tipOne.parent.removeChild(this._tipOne);
      }
      return;
    }
    if (this._closeStrip.visible && this._info == null) {
      super.onMouseOut(param1);
      if (this._tipTwo.parent) {
        this._tipTwo.parent.removeChild(this._tipTwo);
      }
    }
  }

  open(): void {
    if (this._stoneType == -1) {
      return;
    }
    this._state = EmbedStoneCell.Empty;
    this._closeStrip.visible = false;
  }

  setHoleExp(param1: number): void {
    param1 |= 0;
    this._holeExp = param1;
  }

  setHoleLv(param1: number): void {
    param1 |= 0;
    this._holeLv = param1;
    if (this._holeLv >= 0 && this._stoneType == EmbedStoneCell.ATTRIBUTE && this._id > 4) {
      this._tipOne.tipData = LanguageMgr.GetTranslation("tank.store.embedCell.Hole", this._holeLv);
    }
  }

  set StoneType(param1: number) {
    param1 |= 0;
    var _loc2_: string = null;
    this._stoneType = param1;
    if (this._stoneType > 0) {
      this._openGrid.setFrame(this._stoneType);
    }
    switch (this._stoneType) {
      case EmbedStoneCell.ATTACK:
        _loc2_ = LanguageMgr.GetTranslation("tank.store.embedCell.attack");
        break;
      case EmbedStoneCell.DEFENSE:
        _loc2_ = LanguageMgr.GetTranslation("tank.store.embedCell.defense");
        break;
      case EmbedStoneCell.ATTRIBUTE:
        _loc2_ = LanguageMgr.GetTranslation("tank.store.embedCell.attribute");
        break;
      default:
        _loc2_ = null;
    }
    if (_loc2_) {
      this._tipOne.tipData = _loc2_;
    }
  }

  get StoneType(): number {
    return this._stoneType;
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (EquipType.isDrill($as(this._info, InventoryItemInfo)) && this._id > 5) {
      this._closeStrip.visible = false;
    }
    else if (this._info) {
      if (this._info.Property2 == "1" || this._info.Property2 == "2" || this._info.Property2 == "3") {
        this._state = EmbedStoneCell.Full;
      }
    }
  }

  close(): void {
    this._state = EmbedStoneCell.Close;
    this._closeStrip.visible = true;
    if (this.bagCell) {
      this.bagCell.locked = false;
      this.bagCell = null;
    }
    this.info = null;
    this.tipData = null;
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: ItemTemplateInfo = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (!($is(param1.source, EmbedBackoutButton))) {
      if (this._state == EmbedStoneCell.Close) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.store.matte.notOpen"));
        return;
      }
    }
    else if (this._info == null) {
      return;
    }
    if ($is(param1.source, EmbedBackoutButton)) {
      if (param1.action != DragEffect.SPLIT) {
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this, DragEffect.LINK);
        this.dispatchEvent(new EmbedBackoutEvent(EmbedBackoutEvent.EMBED_BACKOUT, this._id, this.info.TemplateID));
        this._tipDerial = false;
      }
    }
    else {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      if (_loc2_ && param1.action != DragEffect.SPLIT) {
        param1.action = DragEffect.NONE;
        if (EquipType.isDrill(_loc2_)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.type"));
        }
        else if (EquipType.isBead(_loc2_)) {
          if (PlayerManager.Instance.Self.StoreBag.items.get(0) == null) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.type"));
          }
          else if (!this.isRightType(_loc2_)) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.store.matte.notType"));
          }
          else {
            _loc3_ = ItemManager.Instance.getTemplateById(_loc2_.TemplateID);
            if (this._id == 5 && Math.floor((_loc3_.Level + 1) / 2) > (PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole5Level) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.store.matte.LevelWrong"));
              return;
            }
            if (this._id == 6 && Math.floor((_loc3_.Level + 1) / 2) > (PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole6Level) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.store.matte.LevelWrong"));
              return;
            }
            this.bagCell = $as(param1.source, BagCell);
            DragManager.acceptDrag(this, DragEffect.LINK);
            this.dispatchEvent(new EmbedEvent(EmbedEvent.EMBED, this._id));
            this._tipDerial = false;
          }
        }
      }
    }
  }

  isRightType(param1: InventoryItemInfo): boolean {
    return param1.Property2 == this._stoneType.toString();
  }

  get tipDerial(): boolean {
    return this._tipDerial;
  }

  set tipDerial(param1: boolean) {
    this._tipDerial = param1;
  }

  startShine(): void {
    this._shiner.visible = true;
    this._shiner.shine();
  }

  stopShine(): void {
    this._shiner.stopShine();
    this._shiner.visible = false;
  }

  hasDrill(): boolean {
    return EquipType.isDrill($as(this._info, InventoryItemInfo));
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "onMouseDown"));
    if (this._tipOne) {
      ObjectUtils.disposeObject(this._tipOne);
    }
    this._tipOne = null;
    if (this._tipTwo) {
      ObjectUtils.disposeObject(this._tipTwo);
    }
    this._tipTwo = null;
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
    }
    this._shiner = null;
    if (this._openGrid) {
      ObjectUtils.disposeObject(this._openGrid);
    }
    this._openGrid = null;
    if (this._closeStrip) {
      ObjectUtils.disposeObject(this._closeStrip);
    }
    this._closeStrip = null;
    super.dispose();
  }

  get state(): number {
    return this._state;
  }

  set allowDrag(value: any) { super.allowDrag = value; }
}
$class(EmbedStoneCell, "store.view.embed.EmbedStoneCell", {
  fields(this: EmbedStoneCell) {
    this._id ??= 0;
    this._state = -1;
    this._stoneType ??= 0;
    this._shiner ??= null;
    this._tipPanel ??= null;
    this._tipDerial ??= false;
    this.tipSprite ??= null;
    this._tipOne ??= null;
    this._tipTwo ??= null;
    this._openGrid ??= null;
    this._closeStrip ??= null;
    this._holeLv = -1;
    this._holeExp = -1;
    this._closeTipsStrArr ??= null;
    this._closeTipsStrArr = [LanguageMgr.GetTranslation("tank.store.embedCell.close3"), LanguageMgr.GetTranslation("tank.store.embedCell.close6"), LanguageMgr.GetTranslation("tank.store.embedCell.close9"), LanguageMgr.GetTranslation("tank.store.embedCell.close12"), LanguageMgr.GetTranslation("tank.store.embedCell.closeOpenHole"), LanguageMgr.GetTranslation("tank.store.embedCell.closeOpenHole")];
  },
  describe: "a:allowDrag:Boolean:readonly;a:StoneType:int:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:tipDerial:Boolean:readwrite;a:state:int:readonly",
});
