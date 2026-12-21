// Gerado de `quest/QuestRewardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../shop/view/ShopItemCell";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TweenLite } from "../com/greensock/TweenLite";
import { Quad } from "../com/greensock/easing/Quad";
import { TaskMainFrame } from "./TaskMainFrame";
import { SoundManager } from "../ddt/manager/SoundManager";
import { TaskManager } from "../ddt/manager/TaskManager";
import { RewardSelectedEvent } from "./RewardSelectedEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { Event } from "@ddt/flash/events/Event";

export class QuestRewardCell extends Sprite {
  declare NAME_AREA_HEIGHT: number;
  declare quantityTxt: FilterFrameText;
  declare nameTxt: FilterFrameText;
  declare bgStyle1: ScaleFrameImage;
  declare bgStyle2: ScaleFrameImage;
  declare shine: Bitmap;
  declare item: ShopItemCell;
  declare _info: InventoryItemInfo;

  constructor() {
    super();
    $init(this);
    this.bgStyle1 = ComponentFactory.Instance.creatComponentByStylename("rewardCell.BGStyle1");
    this.addChild(this.bgStyle1);
    this.bgStyle2 = ComponentFactory.Instance.creatComponentByStylename("rewardCell.BGStyle2");
    this.addChild(this.bgStyle2);
    this.shine = ComponentFactory.Instance.creat("asset.core.quest.QuestRewardCellBGShine");
    this.shine.visible = false;
    this.addChild(this.shine);
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 43, 43);
    _loc1_.graphics.endFill();
    this.item = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this.item.cellSize = 40;
    PositionUtils.setPos(this.item, "quest.rewardCellPos2");
    this.addChild(this.item);
    this.quantityTxt = ComponentFactory.Instance.creat("BagCellCountText");
    PositionUtils.setPos(this.quantityTxt, "quest.rewardCellPos");
    this.addChild(this.quantityTxt);
    this.nameTxt = ComponentFactory.Instance.creat("core.quest.QuestItemRewardName");
    this.addChild(this.nameTxt);
    this.item.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.item.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
  }

  get _shine(): Bitmap {
    return this.shine;
  }

  __overHandler(param1: MouseEvent): void {
    TweenLite.to(this.item, 0.25, { "x": -23, "y": -24, "scaleX": 1.6, "scaleY": 1.6, "ease": $m(Quad, "easeOut") });
    TweenLite.to(this.quantityTxt, 0.25, { "y": 34, "alpha": 0 });
  }

  __outHandler(param1: MouseEvent): void {
    TweenLite.to(this.item, 0.25, { "x": -3, "y": -4, "scaleX": 1, "scaleY": 1, "ease": $m(Quad, "easeOut") });
    TweenLite.to(this.quantityTxt, 0.25, { "y": 29, "alpha": 1 });
  }

  set taskType(param1: number) {
    param1 |= 0;
    this.bgStyle1.visible = param1 == TaskMainFrame.NORMAL ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this.bgStyle2.visible = !this.bgStyle1.visible;
  }

  set opitional(param1: boolean) {
    if (this.bgStyle1.visible) {
      this.bgStyle1.setFrame(!!param1 ? int(int(2)) : int(int(1)));
    }
    else {
      this.bgStyle2.setFrame(!!param1 ? int(int(2)) : int(int(1)));
    }
  }

  set info(param1: InventoryItemInfo) {
    if (param1 == null) {
      return;
    }
    this.item.info = param1;
    if (param1.Count > 1) {
      this.quantityTxt.text = param1.Count.toString();
    }
    else {
      this.quantityTxt.text = "";
    }
    this._info = param1;
    this.itemName = param1.Name;
  }

  get info(): InventoryItemInfo {
    return this._info;
  }

  __setItemName(param1: Event): void {
    this.itemName = this._info.Name;
  }

  set itemName(param1: string) {
    this.nameTxt.text = param1;
    this.nameTxt.y = (this.NAME_AREA_HEIGHT - this.nameTxt.textHeight) / 2;
  }

  set selected(param1: boolean) {
    if (!this.shine.visible && param1) {
      SoundManager.instance.play("008");
    }
    this.shine.visible = param1;
    TaskManager.itemAwardSelected = this.info.TemplateID;
  }

  initSelected(): void {
    this.shine.visible = true;
    TaskManager.itemAwardSelected = this.info.TemplateID;
  }

  get selected(): boolean {
    return this.shine.visible;
  }

  canBeSelected(): void {
    this.buttonMode = true;
    this.addEventListener(MouseEvent.CLICK, $m(this, "__selected"));
  }

  __selected(param1: MouseEvent): void {
    this.dispatchEvent(new RewardSelectedEvent(this));
  }

  dispose(): void {
    this._info = null;
    this.item.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.item.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    TweenLite.killTweensOf(this.item);
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__selected"));
    if (this.quantityTxt) {
      ObjectUtils.disposeObject(this.quantityTxt);
    }
    this.quantityTxt = null;
    if (this.nameTxt) {
      ObjectUtils.disposeObject(this.nameTxt);
    }
    this.nameTxt = null;
    if (this.bgStyle1) {
      ObjectUtils.disposeObject(this.bgStyle1);
    }
    this.bgStyle1 = null;
    if (this.bgStyle2) {
      ObjectUtils.disposeObject(this.bgStyle2);
    }
    this.bgStyle2 = null;
    if (this.shine) {
      ObjectUtils.disposeObject(this.shine);
    }
    this.shine = null;
    if (this.item) {
      ObjectUtils.disposeObject(this.item);
    }
    this.item = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuestRewardCell, "quest.QuestRewardCell", {
  implements: [Disposeable],
  fields(this: QuestRewardCell) {
    this.NAME_AREA_HEIGHT = 44;
    this.quantityTxt ??= null;
    this.nameTxt ??= null;
    this.bgStyle1 ??= null;
    this.bgStyle2 ??= null;
    this.shine ??= null;
    this.item ??= null;
    this._info ??= null;
  },
  describe: "a:_shine:flash.display::Bitmap:readonly;a:taskType:int:writeonly;a:opitional:Boolean:writeonly;a:info:ddt.data.goods::InventoryItemInfo:readwrite;a:itemName:String:writeonly;a:selected:Boolean:readwrite",
});
