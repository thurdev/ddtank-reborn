// Gerado de `noviceactivity/NoviceActivityRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { NoviceActivityManager } from "./NoviceActivityManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { NoviceActivityRightAwardItem } from "./NoviceActivityRightAwardItem";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { NoviceActivityInfo } from "./NoviceActivityInfo";
import type { Event } from "@ddt/flash/events/Event";

export class NoviceActivityRightView extends Sprite {
  declare _bg: Bitmap;
  declare _title: string;
  declare _titleTxt: FilterFrameText;
  declare _detailTxt: FilterFrameText;
  declare _dateTxt: FilterFrameText;
  declare _conditionTitle: FilterFrameText;
  declare _awardTitle: FilterFrameText;
  declare _content: ScrollPanel;
  declare _vbox: VBox;
  declare _items: any[];
  declare _record: NoviceActivityInfo;
  declare _info: NoviceActivityInfo;
  declare _awards: any[];

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.novice.rightview.bg");
    this.addChild(this._bg);
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.rightview.titleTxt");
    this.addChild(this._titleTxt);
    this._detailTxt = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.rightview.detailTxt");
    this.addChild(this._detailTxt);
    this._dateTxt = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.rightview.dateTxt");
    this.addChild(this._dateTxt);
    this._dateTxt.text = this.createDateText(NoviceActivityManager.instance.startDate) + "-" + this.createDateText(NoviceActivityManager.instance.endDate);
    this._conditionTitle = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.rightview.itemtitleTxt");
    this.addChild(this._conditionTitle);
    this._conditionTitle.text = LanguageMgr.GetTranslation("noviceactivity.rightView.awardTitle.condition");
    PositionUtils.setPos(this._conditionTitle, "noviceactivity.rightview.conditiontitle.pos");
    this._awardTitle = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.rightview.itemtitleTxt");
    this.addChild(this._awardTitle);
    this._awardTitle.text = LanguageMgr.GetTranslation("noviceactivity.rightView.awardTitle.award");
    PositionUtils.setPos(this._awardTitle, "noviceactivity.rightview.awardtitle.pos");
    this._items = [];
    this._content = ComponentFactory.Instance.creatComponentByStylename("noviceactiviy.rightview.itemlist");
    this._vbox = new VBox();
    this._vbox.spacing = 6;
    this._content.setView(this._vbox);
    this._content.vScrollProxy = ScrollPanel.ON;
    this._content.hScrollProxy = ScrollPanel.OFF;
    this.addChild(this._content);
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  __updateViewItems(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: NoviceActivityRightAwardItem = null;
    if (this._items.length > 0) {
      _loc2_ = 0;
      while (_loc2_ < this._items.length) {
        _loc3_ = $as(this._items[_loc2_], NoviceActivityRightAwardItem);
        _loc3_.refreshBtn();
        _loc2_++;
      }
    }
  }

  addItem(): void {
    var _loc1_: number = 0;
    var _loc2_: NoviceActivityRightAwardItem = null;
    this._titleTxt.text = this._title;
    this._detailTxt.text = LanguageMgr.GetTranslation("noviceactivity.rightView.detailsTxt" + this._info.activityType);
    while (this._vbox.numChildren > 0 || this._items.length > 0) {
      this._vbox.disposeAllChildren();
      this._items.pop();
    }
    if (this._awards) {
      _loc1_ = 0;
      while (_loc1_ < this._awards.length) {
        _loc2_ = new NoviceActivityRightAwardItem();
        _loc2_.setInfo(_loc1_, this._info.activityType, this._record, this._awards[_loc1_]);
        this._vbox.addChild(_loc2_);
        this._items.push(_loc2_);
        _loc1_++;
      }
    }
  }

  setInfo(param1: NoviceActivityInfo, param2: NoviceActivityInfo): void {
    this._record = param1;
    this._info = param2;
    this._title = LanguageMgr.GetTranslation("noviceactivity.leftView.title.txt" + this._info.activityType);
    this._awards = this._info.awardList;
    this.addItem();
  }

  createDateText(param1: Date): string {
    return param1.getFullYear() + "." + (param1.getMonth() + 1) + "." + param1.getDate();
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._titleTxt) {
      ObjectUtils.disposeObject(this._titleTxt);
    }
    this._titleTxt = null;
    if (this._detailTxt) {
      ObjectUtils.disposeObject(this._detailTxt);
    }
    this._detailTxt = null;
    if (this._dateTxt) {
      ObjectUtils.disposeObject(this._dateTxt);
    }
    this._dateTxt = null;
    if (this._conditionTitle) {
      ObjectUtils.disposeObject(this._conditionTitle);
    }
    this._conditionTitle = null;
    if (this._awardTitle) {
      ObjectUtils.disposeObject(this._awardTitle);
    }
    this._awardTitle = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NoviceActivityRightView, "noviceactivity.NoviceActivityRightView", {
  implements: [Disposeable],
  fields(this: NoviceActivityRightView) {
    this._bg ??= null;
    this._title ??= null;
    this._titleTxt ??= null;
    this._detailTxt ??= null;
    this._dateTxt ??= null;
    this._conditionTitle ??= null;
    this._awardTitle ??= null;
    this._content ??= null;
    this._vbox ??= null;
    this._items ??= null;
    this._record ??= null;
    this._info ??= null;
    this._awards ??= null;
  },
});
