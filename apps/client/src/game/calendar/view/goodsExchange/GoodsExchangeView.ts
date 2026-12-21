// Gerado de `calendar/view/goodsExchange/GoodsExchangeView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ICalendar } from "../ICalendar";
import { ActiveEventsInfo } from "../../../activeEvents/data/ActiveEventsInfo";
import { GoodsExchangeCell } from "./GoodsExchangeCell";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SendGoodsExchangeInfo } from "./SendGoodsExchangeInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { BagCalendarFrame } from "./BagCalendarFrame";
import type { Event } from "@ddt/flash/events/Event";

export class GoodsExchangeView extends Sprite {
  declare _titleText: FilterFrameText;
  declare _explainText: FilterFrameText;
  declare _openBagBtn: SimpleBitmapButton;
  declare _deliverGoodsBtn: SimpleBitmapButton;
  declare _cellList: SimpleTileList;
  declare _info: ActiveEventsInfo;
  declare _cells: GoodsExchangeCell[];
  declare _bag: BagCalendarFrame;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._titleText = UICreatShortcut.creatTextAndAdd("CalendarGrid.GoodsExchangeView.TitleFFT", LanguageMgr.GetTranslation("calendar.view.GoodsExchangeView.title"), this);
    this._explainText = UICreatShortcut.creatTextAndAdd("CalendarGrid.GoodsExchangeView.explainFFT", LanguageMgr.GetTranslation("calendar.view.GoodsExchangeView.explain"), this);
    this._openBagBtn = UICreatShortcut.creatAndAdd("Calendar.GoodsExchangeView.openBagButton", this);
    this._cellList = ComponentFactory.Instance.creat("Calendar.GoodsExchangeView.CellList", [2]);
    this.addChild(this._cellList);
    this._bag = ComponentFactory.Instance.creat("CalendarGrid.GoodsExchangeView.GoodsBagFrame");
    this._bag.titleText = LanguageMgr.GetTranslation("calendar.view.goodsExchange.BagFrame.Choose");
    this._bag.moveEnable = true;
    this._bag.bagView.isNeedCard(false);
    this._bag.bagView.cellDoubleClickEnable = false;
    this._bag.graySortBtn();
    this._bag.bagView.trieveBtnEnable = false;
    this._cells = [];
  }

  initEvent(): void {
    this._openBagBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onOpenBagClick"));
    this._cellList.addEventListener(MouseEvent.CLICK, $m(this, "__onCellListClick"));
  }

  removeEvent(): void {
    if (this._openBagBtn) {
      this._openBagBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onOpenBagClick"));
    }
    if (this._cellList) {
      this._cellList.removeEventListener(MouseEvent.CLICK, $m(this, "__onCellListClick"));
    }
  }

  __onCellListClick(param1: MouseEvent): void {
    if (!this._bag.isShow) {
      SoundManager.instance.play("008");
      this._bag.show();
    }
  }

  __onOpenBagClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._bag.isShow) {
      this._bag.show();
    }
    else {
      this._bag.hide();
    }
  }

  createCell(): void {
    var _loc2_: GoodsExchangeCell = null;
    this.cleanCell();
    var _loc1_: number = 0;
    while (_loc1_ < this._info.goodsExchangeInfos.length) {
      _loc2_ = new GoodsExchangeCell();
      _loc2_.goodsExchangeInfo = this._info.goodsExchangeInfos[_loc1_];
      this._cellList.addChild(_loc2_);
      this._cells.push(_loc2_);
      _loc1_++;
    }
    this.updatePos();
  }

  updatePos(): void {
    this._openBagBtn.x = this._cellList.x + this._cellList.width + PositionUtils.creatPoint("CalendarGrid.GoodsExchangeView.Pos").x;
    this._openBagBtn.y = this._cellList.y + this._cellList.height - this._openBagBtn.height + PositionUtils.creatPoint("CalendarGrid.GoodsExchangeView.Pos").y;
    this._explainText.y = this._cellList.y + this._cellList.height + PositionUtils.creatPoint("CalendarGrid.GoodsExchangeView.Pos").y;
  }

  __cellInfoChange(param1: Event): void {
  }

  setData(param1: any = null): void {
    this._info = $as(param1, ActiveEventsInfo);
    this.update();
  }

  update(): void {
    this.createCell();
  }

  cleanCell(): void {
    var _loc1_: GoodsExchangeCell = null;
    for (_loc1_ of $each(this._cells)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    this._cells = [];
  }

  sendGoods(): void {
    var _loc3_: SendGoodsExchangeInfo = null;
    var _loc1_: SendGoodsExchangeInfo[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < this._cells.length) {
      _loc3_ = new SendGoodsExchangeInfo();
      if (!this._cells[_loc2_].info) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("calendar.view.goodsExchange.warningIII"));
        return;
      }
      _loc3_.id = this._cells[_loc2_].info.TemplateID;
      _loc3_.place = this._cells[_loc2_].place;
      _loc3_.bagType = this._cells[_loc2_].itemInfo.BagType;
      if (this._cells[_loc2_].itemInfo.BagType > 51) {
        SocketManager.Instance.out.sendErrorMsg("BagType sendGoods: " + this._cells[_loc2_].itemInfo.BagType);
      }
      _loc1_.push(_loc3_);
      _loc2_++;
    }
    SocketManager.Instance.out.sendGoodsExchange(_loc1_, this._info.ActiveID);
  }

  dispose(): void {
    this.cleanCell();
    this.removeEvent();
    ObjectUtils.disposeObject(this._titleText);
    this._titleText = null;
    ObjectUtils.disposeObject(this._explainText);
    this._explainText = null;
    ObjectUtils.disposeObject(this._openBagBtn);
    this._openBagBtn = null;
    ObjectUtils.disposeObject(this._cellList);
    this._cellList = null;
    ObjectUtils.disposeObject(this._bag);
    this._bag = null;
  }

}
$class(GoodsExchangeView, "calendar.view.goodsExchange.GoodsExchangeView", {
  implements: [Disposeable, ICalendar],
  fields(this: GoodsExchangeView) {
    this._titleText ??= null;
    this._explainText ??= null;
    this._openBagBtn ??= null;
    this._deliverGoodsBtn ??= null;
    this._cellList ??= null;
    this._info ??= null;
    this._cells ??= null;
    this._bag ??= null;
  },
});
