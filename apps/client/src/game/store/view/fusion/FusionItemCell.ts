// Gerado de `store/view/fusion/FusionItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, int } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { StrengthDataManager } from "../../StrengthDataManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { StoreIIFusionBG } from "./StoreIIFusionBG";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { FusionSelectNumAlertFrame } from "./FusionSelectNumAlertFrame";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { StoneType } from "../../../ddt/data/StoneType";
import { DragManager } from "../../../ddt/manager/DragManager";
import { FusionSelectEvent } from "./FusionSelectEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";

export class FusionItemCell extends StoreCell {
  declare bg: Sprite;
  declare canMouseEvt: boolean;
  declare _autoSplit: boolean;

  static readonly SHINE_XY: number = 5;
  static readonly SHINE_SIZE: number = 76;

  constructor(param1: number) {
    param1 |= 0;
    var $pre_bg: Sprite = null;
    $pre_bg = new Sprite();
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.FusionCellBG");
    $pre_bg.addChild(_loc2_);
    super(...$pre(new.target, { "bg": $pre_bg }, [$pre_bg, param1]) as [any, any]);
    this.PicPos = new Point(3, 3);
  }

  set bgVisible(param1: boolean) {
    this.bg.alpha = int(param1);
  }

  startShine(): void {
    this._shiner.x = FusionItemCell.SHINE_XY;
    this._shiner.y = FusionItemCell.SHINE_XY;
    this._shiner.width = this._shiner.height = FusionItemCell.SHINE_SIZE;
    super.startShine();
  }

  set mouseEvt(param1: boolean) {
    this.canMouseEvt = param1;
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.canMouseEvt) {
      return;
    }
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (this.info == null) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      if (($as(param1.currentTarget, BagCell)).info != null) {
        if (StrengthDataManager.instance.autoFusion) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.fusion.donMoveGoods"));
        }
        else {
          SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, this.index, this.itemBagType, -1);
        }
        if (!this.mouseSilenced) {
          SoundManager.instance.play("008");
        }
      }
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (!this.canMouseEvt) {
      return;
    }
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      SoundManager.instance.play("008");
    }
    this.dragStart();
  }

  dragStart(): void {
    super.dragStart();
    StoreIIFusionBG.lastIndexFusion = this.index;
  }

  dragStop(param1: DragEffect): void {
    super.dragStop(param1);
    StoreIIFusionBG.lastIndexFusion = -1;
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.width = this._contentWidth - 4;
      param1.height = this._contentHeight - 4;
      if (this._picPos != null) {
        param1.x = this._picPos.x;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("store.FunsionstoneCountTextII");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: FusionSelectNumAlertFrame = null;
    if (!this.canMouseEvt) {
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.STOREBAG && this.info != null) {
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.overdue"));
        return;
      }
      if (_loc2_.Property1 == StoneType.FORMULA) {
        return;
      }
      if (_loc2_.FusionType == 0 || _loc2_.FusionRate == 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.fusion"));
        return;
      }
      if (StrengthDataManager.instance.autoFusion) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.fusion.donMoveGoods"));
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
        return;
      }
      if (_loc2_.Count > 1) {
        this._autoSplit = ($as(this.parent, StoreIIFusionBG)).isAutoSplit;
        if (false && StoreIIFusionBG.lastIndexFusion == -1) {
          StoreIIFusionBG.autoSplitSend(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, StoreIIFusionBG.getRemainIndexByEmpty(_loc2_.Count, $as(this.parent, StoreIIFusionBG)), _loc2_.Count, true, $as(this.parent, StoreIIFusionBG));
        }
        else {
          _loc3_ = ComponentFactory.Instance.creat("store.FusionSelectNumAlertFrame");
          _loc3_.goodsinfo = _loc2_;
          _loc3_.index = this.index;
          _loc3_.show(_loc2_.Count);
          _loc3_.addEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
          _loc3_.addEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
        }
      }
      else {
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, _loc2_.Count, true);
      }
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
  }

  _alerSell(param1: FusionSelectEvent): void {
    var _loc2_: FusionSelectNumAlertFrame = $as(param1.currentTarget, FusionSelectNumAlertFrame);
    SocketManager.Instance.out.sendMoveGoods(param1.info.BagType, param1.info.Place, BagInfo.STOREBAG, param1.index, param1.sellCount, true);
    _loc2_.removeEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
    _loc2_.removeEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  _alerNotSell(param1: FusionSelectEvent): void {
    var _loc2_: FusionSelectNumAlertFrame = $as(param1.currentTarget, FusionSelectNumAlertFrame);
    _loc2_.removeEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
    _loc2_.removeEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(FusionItemCell, "store.view.fusion.FusionItemCell", {
  fields(this: FusionItemCell) {
    this.bg ??= null;
    this.canMouseEvt ??= false;
    this._autoSplit ??= false;
    this.canMouseEvt = true;
  },
  describe: "a:bgVisible:Boolean:writeonly;a:mouseEvt:Boolean:writeonly",
});
