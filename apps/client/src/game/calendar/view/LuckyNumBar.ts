// Gerado de `calendar/view/LuckyNumBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { CalendarEvent } from "../CalendarEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PlayerPropertyType } from "../../ddt/data/player/PlayerPropertyType";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ComboBox } from "../../com/pickgliss/ui/controls/ComboBox";
import type { CalendarModel } from "../CalendarModel";
import type { Event } from "@ddt/flash/events/Event";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class LuckyNumBar extends Sprite {
  declare _back: DisplayObject;
  declare _title: DisplayObject;
  declare _backInner: DisplayObject;
  declare _gridBack: DisplayObject;
  declare _crntNumField: FilterFrameText;
  declare _myNumField: FilterFrameText;
  declare _numBox: ComboBox;
  declare _model: CalendarModel;
  declare _myLuckyNum: number;
  declare _luckyShine: DisplayObject;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.LuckyNumBack");
    this.addChild(this._back);
    this._backInner = ComponentFactory.Instance.creatComponentByStylename("Calendar.LuckNumBackInner");
    this.addChild(this._backInner);
    this._gridBack = ComponentFactory.Instance.creat("Calendar.LuckyNum.Grid");
    this.addChild(this._gridBack);
    this._title = ComponentFactory.Instance.creat("Calendar.LuckyNum.Title");
    this.addChild(this._title);
    this._crntNumField = ComponentFactory.Instance.creatComponentByStylename("Calendar.LuckyNumField");
    this.addChild(this._crntNumField);
    this._myNumField = ComponentFactory.Instance.creatComponentByStylename("Calendar.MyNumField");
    this.addChild(this._myNumField);
    this.__luckyNumChanged(null);
    this.updateMyLuckyNum();
    this._numBox = ComponentFactory.Instance.creatComponentByStylename("LuckyNumbox");
    this._numBox.tipData = LanguageMgr.GetTranslation("tank.calendar.LuckyNumBar.ChooseNote");
    this.addChild(this._numBox);
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      this._numBox.listPanel.vectorListModel.append(_loc1_);
      _loc1_++;
    }
    this._numBox.listPanel.list.updateListView();
    var _loc2_: Date = PlayerManager.Instance.Self.lastLuckyNumDate;
    var _loc3_: Date = TimeManager.Instance.Now();
    if (!(_loc2_.fullYear < _loc3_.fullYear || _loc2_.month < _loc3_.month || _loc3_.date - _loc2_.date >= 1)) {
      this._numBox.textField.text = PlayerManager.Instance.Self.luckyNum >= 0 ? PlayerManager.Instance.Self.luckyNum.toString() : "";
    }
    this._numBox.commitChanges();
    if (PlayerManager.Instance.Self.lastLuckNum >= 0 && this._model.luckyNum >= 0 && PlayerManager.Instance.Self.lastLuckNum == this._model.luckyNum) {
      this._luckyShine = this.addChild(ComponentFactory.Instance.creat("LuckyShine"));
    }
  }

  addEvent(): void {
    this._numBox.listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this._model.addEventListener(CalendarEvent.LuckyNumChanged, $m(this, "__luckyNumChanged"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyChanged"));
  }

  updateMyLuckyNum(): void {
    this._myNumField.text = PlayerManager.Instance.Self.lastLuckNum >= 0 ? PlayerManager.Instance.Self.lastLuckNum.toString() : "";
  }

  __selfPropertyChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerPropertyType.LastLuckyNum)) {
      this.updateMyLuckyNum();
    }
  }

  __luckyNumChanged(param1: Event): void {
    this._crntNumField.text = isNaN(this._model.luckyNum) || this._model.luckyNum < 0 ? "" : String(this._model.luckyNum);
  }

  removeEvent(): void {
    this._numBox.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this._model.removeEventListener(CalendarEvent.LuckyNumChanged, $m(this, "__luckyNumChanged"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyChanged"));
  }

  __itemClick(param1: ListItemEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (int(this._numBox.listPanel.vectorListModel.get(param1.index)) != this._model.myLuckyNum) {
      if (!PlayerManager.Instance.Self.bagLocked) {
        this._myLuckyNum = int(this._numBox.listPanel.vectorListModel.get(param1.index));
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.calendar.LuckyNumBar.PayNote", this._myLuckyNum), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__payNoteResponse"));
      }
      else {
        BaglockedManager.Instance.show();
      }
    }
  }

  __payNoteResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__payNoteResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.Money < 99) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
        return;
      }
      SocketManager.Instance.out.sendUserLuckyNum(this._myLuckyNum, true);
      PlayerManager.Instance.Self.luckyNum = this._myLuckyNum;
      PlayerManager.Instance.Self.lastLuckyNumDate = new Date();
      if (this._numBox) {
        this._numBox.textField.text = this._myLuckyNum.toString();
      }
    }
  }

  __poorManResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._luckyShine);
    this._luckyShine = null;
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._backInner);
    this._backInner = null;
    ObjectUtils.disposeObject(this._gridBack);
    this._gridBack = null;
    ObjectUtils.disposeObject(this._gridBack);
    this._gridBack = null;
    ObjectUtils.disposeObject(this._myNumField);
    this._myNumField = null;
    ObjectUtils.disposeObject(this._numBox);
    this._numBox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LuckyNumBar, "calendar.view.LuckyNumBar", {
  implements: [Disposeable],
  fields(this: LuckyNumBar) {
    this._back ??= null;
    this._title ??= null;
    this._backInner ??= null;
    this._gridBack ??= null;
    this._crntNumField ??= null;
    this._myNumField ??= null;
    this._numBox ??= null;
    this._model ??= null;
    this._myLuckyNum ??= 0;
    this._luckyShine ??= null;
  },
});
