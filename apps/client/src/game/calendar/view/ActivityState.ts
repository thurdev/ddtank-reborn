// Gerado de `calendar/view/ActivityState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ICalendar } from "./ICalendar";
import { GoodsExchangeView } from "./goodsExchange/GoodsExchangeView";
import { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { CalendarManager } from "../CalendarManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { ActivityDetail } from "./ActivityDetail";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { CalendarModel } from "../CalendarModel";

export class ActivityState extends Sprite {
  declare _back: DisplayObject;
  declare _scrollList: ScrollPanel;
  declare _content: VBox;
  declare _detail: ActivityDetail;
  declare _goodsExchange: GoodsExchangeView;
  declare _titleField: FilterFrameText;
  declare _buttonBack: DisplayObject;
  declare _getButton: BaseButton;
  declare _backButton: BaseButton;
  declare _piccBtn: BaseButton;
  declare _activityInfo: ActiveEventsInfo;

  static readonly PICC_PRICE: number = 10000;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.StateBack");
    this.addChild(this._back);
    this._titleField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.TitleField");
    this.addChild(this._titleField);
    this._detail = ComponentFactory.Instance.creatCustomObject("ActivityDetail");
    this._buttonBack = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.ButtonBack");
    this.addChild(this._buttonBack);
    this._getButton = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.GetButton");
    this.addChild(this._getButton);
    this._backButton = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.BackButton");
    this.addChild(this._backButton);
    this._piccBtn = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.piccBtn");
    this.addChild(this._piccBtn);
    this._content = ComponentFactory.Instance.creatComponentByStylename("calendar.view.ActivityState.vbox");
    this._content.addChild(this._detail);
    this._scrollList = ComponentFactory.Instance.creatComponentByStylename("Calendar.ActivityDetailList");
    this._scrollList.setView(this._content);
    this.addChild(this._scrollList);
  }

  addEvent(): void {
    this._getButton.addEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    this._backButton.addEventListener(MouseEvent.CLICK, $m(this, "__back"));
    this._piccBtn.addEventListener(MouseEvent.CLICK, $m(this, "__piccHandler"));
    this._detail.getInputField().textField.addEventListener(Event.CHANGE, $m(this, "__inputChanged"));
  }

  __piccHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ActivityState.confirm.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    var _loc3_: BaseAlerFrame = null;
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.Money >= ActivityState.PICC_PRICE) {
        SocketManager.Instance.out.sendPicc(this._activityInfo.ActiveID, ActivityState.PICC_PRICE);
      }
      else {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc3_.moveEnable = false;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
      }
    }
    ObjectUtils.disposeObject(_loc2_);
  }

  __poorManResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(_loc2_);
  }

  __inputChanged(param1: Event): void {
    if (this._detail.getInputField().text != "" && this._detail.getInputField().text != null) {
      this._getButton.enable = true;
    }
    else {
      this._getButton.enable = false;
    }
  }

  __back(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    CalendarManager.getInstance().closeActivity();
  }

  __getAward(param1: MouseEvent): void {
    var _loc2_: BaseLoader = null;
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._activityInfo.ActiveType == ActiveEventsInfo.COMMON) {
      if (this._detail.getInputField().text == "" && this._activityInfo.HasKey == 1) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.movement.MovementRightView.pass"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
        _loc3_.info.showCancel = false;
        return;
      }
      _loc2_ = CalendarManager.getInstance().reciveActivityAward(this._activityInfo, this._detail.getInputField().text);
      _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
      _loc2_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__activityLoadComplete"));
    }
    else {
      this._goodsExchange.sendGoods();
    }
    this._getButton.enable = !this._activityInfo.isAttend;
    this._detail.getInputField().text = "";
  }

  __activityLoadComplete(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.currentTarget, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__activityLoadComplete"));
    this._getButton.enable = !this._activityInfo.isAttend;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.currentTarget, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__activityLoadComplete"));
    this._getButton.enable = !this._activityInfo.isAttend;
  }

  setData(param1: any = null): void {
    this._activityInfo = $as(param1, ActiveEventsInfo);
    if (this._activityInfo) {
      this._piccBtn.visible = false;
      this._titleField.text = this._activityInfo.Title;
      this._detail.setData(this._activityInfo);
      this._content.height = this._detail.height;
      if (this._activityInfo.HasKey == 1 || this._activityInfo.HasKey == 2 || this._activityInfo.HasKey == 3 || this._activityInfo.HasKey == 6) {
        this._getButton.visible = true;
        this._getButton.enable = !this._activityInfo.isAttend;
      }
      else {
        this._getButton.visible = false;
      }
      if (this._activityInfo.ActiveType == ActiveEventsInfo.COMMON || this._activityInfo.ActiveType == ActiveEventsInfo.PICC) {
        this.hideGoodsExchangeView();
        if (this._activityInfo.ActiveType == ActiveEventsInfo.PICC) {
          this._getButton.visible = false;
          this._piccBtn.visible = true;
        }
      }
      else {
        this.showGoodsExchangeView();
      }
    }
    this._scrollList.invalidateViewport();
  }

  showGoodsExchangeView(): void {
    if (!this._goodsExchange) {
      this._goodsExchange = new GoodsExchangeView();
      PositionUtils.setPos(this._goodsExchange, "CalendarGrid.GoodsExchangeView.GoodsExchangeViewPos");
      this._goodsExchange.setData(this._activityInfo);
      this._content.addChild(this._goodsExchange);
    }
    else {
      this._goodsExchange.setData(this._activityInfo);
    }
  }

  hideGoodsExchangeView(): void {
    if (this._goodsExchange) {
      ObjectUtils.disposeObject(this._goodsExchange);
      this._goodsExchange = null;
    }
  }

  removeEvent(): void {
    this._getButton.removeEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    this._backButton.removeEventListener(MouseEvent.CLICK, $m(this, "__back"));
    this._piccBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__piccHandler"));
    this._detail.getInputField().textField.removeEventListener(Event.CHANGE, $m(this, "__inputChanged"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._piccBtn);
    this._piccBtn = null;
    ObjectUtils.disposeObject(this._titleField);
    this._titleField = null;
    ObjectUtils.disposeObject(this._buttonBack);
    this._buttonBack = null;
    ObjectUtils.disposeObject(this._getButton);
    this._getButton = null;
    ObjectUtils.disposeObject(this._backButton);
    this._backButton = null;
    ObjectUtils.disposeObject(this._detail);
    this._detail = null;
    ObjectUtils.disposeObject(this._scrollList);
    this._scrollList = null;
    ObjectUtils.disposeObject(this._goodsExchange);
    this._goodsExchange = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ActivityState, "calendar.view.ActivityState", {
  implements: [ICalendar],
  fields(this: ActivityState) {
    this._back ??= null;
    this._scrollList ??= null;
    this._content ??= null;
    this._detail ??= null;
    this._goodsExchange ??= null;
    this._titleField ??= null;
    this._buttonBack ??= null;
    this._getButton ??= null;
    this._backButton ??= null;
    this._piccBtn ??= null;
    this._activityInfo ??= null;
  },
});
