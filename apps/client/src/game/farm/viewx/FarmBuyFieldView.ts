// Gerado de `farm/viewx/FarmBuyFieldView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FarmModelController } from "../FarmModelController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class FarmBuyFieldView extends Sprite {
  declare _bg1: MutipleImage;
  declare _bg2: ScaleBitmapImage;
  declare _titleBg: Bitmap;
  declare _title: FilterFrameText;
  declare _close: SimpleBitmapButton;
  declare _cancel: TextButton;
  declare _ok: TextButton;
  declare _timeTitle: FilterFrameText;
  declare _bg3: Scale9CornerImage;
  declare _week: SelectedCheckButton;
  declare _month: SelectedCheckButton;
  declare _all: SelectedCheckButton;
  declare _bg4: Bitmap;
  declare _needTxt: FilterFrameText;
  declare _money: FilterFrameText;
  declare _group: SelectedButtonGroup;
  declare _fieldId: number;
  declare _moneyNum: number;
  declare _moneyConfirm: BaseAlerFrame;
  declare _isBand: boolean;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._fieldId = param1;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("farm.buyFieldView.bg");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("farm.buyFieldView.bg2");
    this._titleBg = ComponentFactory.Instance.creatBitmap("assets.farm.titleSmall");
    PositionUtils.setPos(this._titleBg, "farm.buyView.titlePos");
    this._title = ComponentFactory.Instance.creatComponentByStylename("farm.buyFieldView.titleText");
    this._title.text = LanguageMgr.GetTranslation("ddt.farm.spreadTitle");
    this._close = ComponentFactory.Instance.creatComponentByStylename("farm.closeBtn");
    PositionUtils.setPos(this._close, "farm.buyView.closePos");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("farm.buyFieldView.cancel");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("farm.buyFieldView.ok");
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._timeTitle = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.timeTitle");
    this._timeTitle.text = LanguageMgr.GetTranslation("ddt.farm.spreadTime");
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.bg3");
    this._week = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.week");
    this._week.text = LanguageMgr.GetTranslation("ddt.farm.spreadTime1");
    this._month = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.month");
    this._month.text = LanguageMgr.GetTranslation("ddt.farm.spreadTime2");
    this._all = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.all");
    this._all.text = LanguageMgr.GetTranslation("ddt.farm.spreadTime3");
    this._bg4 = ComponentFactory.Instance.creatBitmap("asset.spread.showFeeBg");
    PositionUtils.setPos(this._bg4, "farm.buyView.bg4Pos");
    this._needTxt = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.needText");
    this._needTxt.text = LanguageMgr.GetTranslation("ddt.farm.spread.payMoney");
    this._money = ComponentFactory.Instance.creatComponentByStylename("farm.buyview.money");
    this._group = new SelectedButtonGroup();
    this._group.addSelectItem(this._week);
    this._group.addSelectItem(this._month);
    this._group.selectIndex = 1;
    this._all.selected = false;
    this.addChild(this._bg1);
    this.addChild(this._bg2);
    this.addChild(this._titleBg);
    this.addChild(this._title);
    this.addChild(this._close);
    this.addChild(this._cancel);
    this.addChild(this._ok);
    this.addChild(this._bg3);
    this.addChild(this._week);
    this.addChild(this._month);
    this.addChild(this._all);
    this.addChild(this._bg4);
    this.addChild(this._needTxt);
    this.addChild(this._money);
    this.addChild(this._timeTitle);
    this._isBand = false;
    this.upMoney();
  }

  addEvent(): void {
    this._close.addEventListener(MouseEvent.CLICK, $m(this, "__close"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__close"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__ok"));
    this._group.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._all.addEventListener(Event.SELECT, $m(this, "__all"));
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
  }

  removeEvent(): void {
    this._close.removeEventListener(MouseEvent.CLICK, $m(this, "__close"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__close"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__ok"));
    this._all.removeEventListener(Event.SELECT, $m(this, "__all"));
    this._group.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
  }

  __onKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.dispose();
      param1.stopImmediatePropagation();
    }
  }

  upMoney(): void {
    var _loc1_: string = null;
    if (this._all.selected) {
      this._moneyNum = this._group.selectIndex == 0 ? int(int(this.getallField().length * FarmModelController.instance.model.payFieldMoneyToWeek)) : int(int(this.getallField().length * FarmModelController.instance.model.payFieldMoneyToMonth));
    }
    else {
      this._moneyNum = this._group.selectIndex == 0 ? int(int(FarmModelController.instance.model.payFieldMoneyToWeek)) : int(int(FarmModelController.instance.model.payFieldMoneyToMonth));
    }
    _loc1_ = "money";
    this._money.text = this._moneyNum + LanguageMgr.GetTranslation(_loc1_);
  }

  __all(param1: Event): void {
    SoundManager.instance.play("008");
    this.upMoney();
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.upMoney();
  }

  __ok(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._isBand && PlayerManager.Instance.Self.Gift < this._moneyNum) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.lijinbuzu"));
      return;
    }
    if (!this._isBand && PlayerManager.Instance.Self.Money < this._moneyNum) {
      LeavePageManager.showFillFrame();
      return;
    }
    var _loc2_: any[] = new Array();
    if (this._all.selected) {
      _loc2_ = this.getallField();
    }
    else {
      _loc2_.push(this._fieldId);
    }
    var _loc3_: number = this._group.selectIndex == 0 ? int(int(FarmModelController.instance.model.payFieldTimeToWeek)) : int(int(FarmModelController.instance.model.payFieldTimeToMonth));
    FarmModelController.instance.payField(_loc2_, _loc3_, this._isBand);
    this.dispose();
  }

  __moneyConfirmHandler(param1: FrameEvent): void {
    this._moneyConfirm.removeEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler"));
    this._moneyConfirm.dispose();
    this._moneyConfirm = null;
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        LeavePageManager.leaveToFillPath();
    }
  }

  getallField(): any[] {
    var _loc1_: any[] = _loc1_ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    var _loc2_: number = 0;
    while (_loc2_ < FarmModelController.instance.model.fieldsInfo.length) {
      if (FarmModelController.instance.model.fieldsInfo[_loc2_].isDig) {
        _loc1_.splice(_loc1_.indexOf(_loc2_), 1);
      }
      _loc2_++;
    }
    return _loc1_;
  }

  __close(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg1) {
      ObjectUtils.disposeObject(this._bg1);
    }
    this._bg1 = null;
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
    }
    this._bg2 = null;
    if (this._titleBg) {
      ObjectUtils.disposeObject(this._titleBg);
    }
    this._titleBg = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._close) {
      ObjectUtils.disposeObject(this._close);
    }
    this._close = null;
    if (this._cancel) {
      ObjectUtils.disposeObject(this._cancel);
    }
    this._cancel = null;
    if (this._ok) {
      ObjectUtils.disposeObject(this._ok);
    }
    this._ok = null;
    if (this._timeTitle) {
      ObjectUtils.disposeObject(this._timeTitle);
    }
    this._timeTitle = null;
    if (this._bg3) {
      ObjectUtils.disposeObject(this._bg3);
    }
    this._bg3 = null;
    if (this._week) {
      ObjectUtils.disposeObject(this._week);
    }
    this._week = null;
    if (this._month) {
      ObjectUtils.disposeObject(this._month);
    }
    this._month = null;
    if (this._all) {
      ObjectUtils.disposeObject(this._all);
    }
    this._all = null;
    if (this._bg4) {
      ObjectUtils.disposeObject(this._bg4);
    }
    this._bg4 = null;
    if (this._needTxt) {
      ObjectUtils.disposeObject(this._needTxt);
    }
    this._needTxt = null;
    if (this._money) {
      ObjectUtils.disposeObject(this._money);
    }
    this._money = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmBuyFieldView, "farm.viewx.FarmBuyFieldView", {
  implements: [Disposeable],
  fields(this: FarmBuyFieldView) {
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._titleBg ??= null;
    this._title ??= null;
    this._close ??= null;
    this._cancel ??= null;
    this._ok ??= null;
    this._timeTitle ??= null;
    this._bg3 ??= null;
    this._week ??= null;
    this._month ??= null;
    this._all ??= null;
    this._bg4 ??= null;
    this._needTxt ??= null;
    this._money ??= null;
    this._group ??= null;
    this._fieldId ??= 0;
    this._moneyNum ??= 0;
    this._moneyConfirm ??= null;
    this._isBand ??= false;
  },
});
