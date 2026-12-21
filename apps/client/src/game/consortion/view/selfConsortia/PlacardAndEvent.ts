// Gerado de `consortion/view/selfConsortia/PlacardAndEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ConsortiaDutyManager } from "../../../ddt/manager/ConsortiaDutyManager";
import { ConsortiaDutyType } from "../../../ddt/data/ConsortiaDutyType";
import { EventListItem } from "./EventListItem";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ConsortiaInfo } from "../../../ddt/data/ConsortiaInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { TextArea } from "../../../com/pickgliss/ui/text/TextArea";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { ListPanel } from "../../../com/pickgliss/ui/controls/ListPanel";
import type { ConsortiaTaskView } from "./consortiaTask/ConsortiaTaskView";
import type { ConsortionPollFrame } from "./ConsortionPollFrame";
import type { ConsortiaEventInfo } from "../../../ddt/data/ConsortiaEventInfo";

export class PlacardAndEvent extends Sprite {
  declare _taskBtn: SelectedButton;
  declare _placardBtn: SelectedButton;
  declare _eventBtn: SelectedButton;
  declare _weekOffer: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _BG: Scale9CornerImage;
  declare _placard: TextArea;
  declare _editBtn: TextButton;
  declare _cancelBtn: TextButton;
  declare _vote: BaseButton;
  declare _vbox: VBox;
  declare _eventPanel: ScrollPanel;
  declare _lastPlacard: string;
  declare _weekOfferList: ListPanel;
  declare _myTaskView: ConsortiaTaskView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.BG");
    this._taskBtn = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.taskBtn");
    this._placardBtn = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.placard");
    this._eventBtn = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.event");
    this._weekOffer = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.weekOffer");
    this._placard = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.placardText");
    this._editBtn = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.edit");
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.cancel");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.eventVbox");
    this._eventPanel = ComponentFactory.Instance.creatComponentByStylename("placardAndEvent.eventPanel");
    this._vote = ComponentFactory.Instance.creatComponentByStylename("consortion.placardAndEvent.vote");
    this._weekOfferList = ComponentFactory.Instance.creatComponentByStylename("weekOfferList.list");
    this._myTaskView = ComponentFactory.Instance.creatCustomObject("ConsortiaTaskView");
    this.addChild(this._BG);
    this.addChild(this._taskBtn);
    this.addChild(this._placardBtn);
    this.addChild(this._eventBtn);
    this.addChild(this._weekOffer);
    this.addChild(this._placard);
    this.addChild(this._editBtn);
    this.addChild(this._cancelBtn);
    this.addChild(this._eventPanel);
    this.addChild(this._vote);
    this.addChild(this._myTaskView);
    this._eventPanel.setView(this._vbox);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._placardBtn);
    this._btnGroup.addSelectItem(this._eventBtn);
    this._btnGroup.addSelectItem(this._weekOffer);
    this._btnGroup.addSelectItem(this._taskBtn);
    this._btnGroup.selectIndex = 3;
    this._editBtn.text = LanguageMgr.GetTranslation("ok");
    this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    this.showPlacardOrEvent(this._btnGroup.selectIndex);
  }

  initEvent(): void {
    this._taskBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._placardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._eventBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._weekOffer.addEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._vote.addEventListener(MouseEvent.CLICK, $m(this, "__voteHandler"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__groupChangeHandler"));
    this._editBtn.addEventListener(MouseEvent.CLICK, $m(this, "__editHandler"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._placard.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__isClearHandler"));
    this._placard.textField.addEventListener(Event.CHANGE, $m(this, "__inputHandler"));
    PlayerManager.Instance.Self.consortiaInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__placardChangeHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__rightChangeHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.EVENT_LIST_CHANGE, $m(this, "__eventChangeHandler"));
  }

  removeEvent(): void {
    this._taskBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._placardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._eventBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this._vote.removeEventListener(MouseEvent.CLICK, $m(this, "__voteHandler"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__groupChangeHandler"));
    this._editBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__editHandler"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._placard.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__isClearHandler"));
    this._placard.textField.removeEventListener(Event.CHANGE, $m(this, "__inputHandler"));
    PlayerManager.Instance.Self.consortiaInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__placardChangeHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__rightChangeHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.EVENT_LIST_CHANGE, $m(this, "__eventChangeHandler"));
  }

  __voteHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: ConsortionPollFrame = ComponentFactory.Instance.creatComponentByStylename("consortionPollFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    ConsortionModelControl.Instance.loadPollList(PlayerManager.Instance.Self.ConsortiaID);
  }

  upPlacard(): void {
    var _loc1_: string = PlayerManager.Instance.Self.consortiaInfo.Placard;
    this._placard.text = _loc1_ == "" ? LanguageMgr.GetTranslation("tank.consortia.myconsortia.systemWord") : _loc1_;
    this._lastPlacard = this._placard.text;
    this._editBtn.enable = this._cancelBtn.enable = false;
    this._vote.visible = PlayerManager.Instance.Self.consortiaInfo.IsVoting;
    this._placard.editable = this._editBtn.visible = this._cancelBtn.visible = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._4_Notice) && this._btnGroup.selectIndex == 0;
  }

  __btnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __groupChangeHandler(param1: Event): void {
    this.showPlacardOrEvent(this._btnGroup.selectIndex);
  }

  showPlacardOrEvent(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case 0:
        if (this.contains(this._weekOfferList)) {
          this.removeChild(this._weekOfferList);
        }
        this._placard.visible = this._editBtn.visible = this._cancelBtn.visible = true;
        this._eventPanel.visible = false;
        this._myTaskView.visible = false;
        this.upPlacard();
        break;
      case 1:
        if (this.contains(this._weekOfferList)) {
          this.removeChild(this._weekOfferList);
        }
        this._placard.visible = this._editBtn.visible = this._cancelBtn.visible = false;
        this._eventPanel.visible = true;
        this._vote.visible = false;
        this._myTaskView.visible = false;
        ConsortionModelControl.Instance.loadEventList($m(ConsortionModelControl.Instance, "eventListComplete"), PlayerManager.Instance.Self.ConsortiaID);
        break;
      case 2:
        this._placard.visible = this._editBtn.visible = this._cancelBtn.visible = false;
        this._eventPanel.visible = false;
        this._vote.visible = false;
        this._myTaskView.visible = false;
        this.addChild(this._weekOfferList);
        this._weekOfferList.vectorListModel.clear();
        this._weekOfferList.vectorListModel.appendAll(ConsortionModelControl.Instance.model.memberList.list);
        this._weekOfferList.vectorListModel.elements.sortOn("LastWeekRichesOffer", 2 | 1 | 16);
        this._weekOfferList.list.updateListView();
        break;
      case 3:
        if (this.contains(this._weekOfferList)) {
          this.removeChild(this._weekOfferList);
        }
        this._placard.visible = this._editBtn.visible = this._cancelBtn.visible = false;
        this._eventPanel.visible = false;
        this._vote.visible = false;
        this._myTaskView.visible = true;
    }
  }

  __eventChangeHandler(param1: ConsortionEvent): void {
    var _loc5_: EventListItem = null;
    this._vbox.disposeAllChildren();
    var _loc2_: ConsortiaEventInfo[] = ConsortionModelControl.Instance.model.eventList;
    var _loc3_: number = _loc2_.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new EventListItem();
      _loc5_.info = _loc2_[_loc4_];
      this._vbox.addChild(_loc5_);
      _loc4_++;
    }
    this._eventPanel.invalidateViewport();
  }

  __editHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: ByteArray = new ByteArray();
    _loc2_.writeUTF(StringHelper.trim(this._placard.textField.text));
    if (_loc2_.length > 300) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaAfficheFrame.long"));
      return;
    }
    if (FilterWordManager.isGotForbiddenWords(this._placard.textField.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaAfficheFrame"));
      return;
    }
    var _loc3_: string = FilterWordManager.filterWrod(this._placard.textField.text);
    _loc3_ = StringHelper.trim(_loc3_);
    SocketManager.Instance.out.sendConsortiaUpdatePlacard(_loc3_);
    this._cancelBtn.enable = false;
    this._editBtn.enable = false;
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._placard.text = this._lastPlacard;
    this._cancelBtn.enable = false;
    this._editBtn.enable = false;
  }

  __isClearHandler(param1: MouseEvent): void {
    if (this._placard.editable) {
      this._placard.text = this._placard.text == LanguageMgr.GetTranslation("tank.consortia.myconsortia.systemWord") ? "" : this._placard.text;
    }
  }

  __inputHandler(param1: Event): void {
    this._cancelBtn.enable = true;
    this._editBtn.enable = true;
    StringHelper.checkTextFieldLength(this._placard.textField, 200);
  }

  __placardChangeHandler(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(ConsortiaInfo.PLACARD) || param1.changedProperties.get(ConsortiaInfo.IS_VOTING)) {
      this.upPlacard();
    }
  }

  __rightChangeHandler(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Right")) {
      this.upPlacard();
    }
  }

  dispose(): void {
    this.removeEvent();
    this._vbox.disposeAllChildren();
    if (this._taskBtn) {
      ObjectUtils.disposeObject(this._taskBtn);
    }
    this._taskBtn = null;
    if (this._myTaskView) {
      ObjectUtils.disposeObject(this._myTaskView);
    }
    this._myTaskView = null;
    ObjectUtils.disposeAllChildren(this);
    this._placardBtn = null;
    this._eventBtn = null;
    this._BG = null;
    this._placard = null;
    this._editBtn = null;
    this._cancelBtn = null;
    this._vbox = null;
    this._vote = null;
    this._eventPanel = null;
    this._weekOfferList = null;
    this._weekOffer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlacardAndEvent, "consortion.view.selfConsortia.PlacardAndEvent", {
  implements: [Disposeable],
  fields(this: PlacardAndEvent) {
    this._taskBtn ??= null;
    this._placardBtn ??= null;
    this._eventBtn ??= null;
    this._weekOffer ??= null;
    this._btnGroup ??= null;
    this._BG ??= null;
    this._placard ??= null;
    this._editBtn ??= null;
    this._cancelBtn ??= null;
    this._vote ??= null;
    this._vbox ??= null;
    this._eventPanel ??= null;
    this._lastPlacard ??= null;
    this._weekOfferList ??= null;
    this._myTaskView ??= null;
  },
});
