// Gerado de `shop/view/ShopPresentClearingFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ChatFriendListPanel } from "../../ddt/view/chat/ChatFriendListPanel";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { Point } from "@ddt/flash/geom/Point";
import { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { NameInputDropListTarget } from "../../ddt/view/NameInputDropListTarget";
import type { DropList } from "../../com/pickgliss/ui/controls/list/DropList";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";

export class ShopPresentClearingFrame extends Frame {
  declare _BG: Scale9CornerImage;
  declare _BG1: ScaleBitmapImage;
  declare _BG2: Bitmap;
  declare _BG3: Bitmap;
  declare _giftTitle: Bitmap;
  declare _chooseFriendBtn: BaseButton;
  declare _nameInput: NameInputDropListTarget;
  declare _dropList: DropList;
  declare _friendList: ChatFriendListPanel;
  declare _buyMoneyBtn: BaseButton;
  declare _presentBtn: BaseButton;
  declare _textArea: TextArea;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  get nameInput(): NameInputDropListTarget {
    return this._nameInput;
  }

  get presentBtn(): BaseButton {
    return this._presentBtn;
  }

  get textArea(): TextArea {
    return this._textArea;
  }

  initView(): void {
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("shop.view.present");
    this._BG = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.background");
    this._BG1 = ComponentFactory.Instance.creatComponentByStylename("core.shop.ShopPresentClearingFrameBg1");
    this._BG1.x = 25;
    this._BG1.y = 85;
    this._BG1.width = 393;
    this._BG1.height = 205;
    this._BG2 = ComponentFactory.Instance.creatBitmap("asset.shop.ShopPresentClearingFrameInputTextBg");
    this._BG2.x = 33;
    this._BG2.y = 93;
    this._BG3 = ComponentFactory.Instance.creatBitmap("asset.clearingInterface.btnBG");
    this._giftTitle = ComponentFactory.Instance.creatBitmap("asset.clearingInterface.giftTitle");
    this._chooseFriendBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.chooseFriend");
    this._nameInput = ComponentFactory.Instance.creatCustomObject("ClearingInterface.nameInput");
    this._dropList = ComponentFactory.Instance.creatComponentByStylename("droplist.SimpleDropList");
    this._dropList.targetDisplay = this._nameInput;
    this._dropList.x = this._nameInput.x;
    this._dropList.y = this._nameInput.y + this._nameInput.height;
    this._friendList = new ChatFriendListPanel();
    this._friendList.setup($m(this, "selectName"));
    this._textArea = ComponentFactory.Instance.creatComponentByStylename("shop.PresentClearingTextArea");
    this._textArea.maxChars = 300;
    this._buyMoneyBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.buyMoney");
    this._presentBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.present");
    this.addToContent(this._BG);
    this.addToContent(this._BG1);
    this.addToContent(this._BG2);
    this.addToContent(this._BG3);
    this.addToContent(this._giftTitle);
    this.addToContent(this._chooseFriendBtn);
    this.addToContent(this._nameInput);
    this.addToContent(this._textArea);
    this.addToContent(this._buyMoneyBtn);
    this.addToContent(this._presentBtn);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  selectName(param1: string, param2: number = 0): void {
    param2 |= 0;
    this.setName(param1);
    this._friendList.setVisible = false;
  }

  setName(param1: string): void {
    this._nameInput.text = param1;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._nameInput.addEventListener(Event.CHANGE, $m(this, "__onReceiverChange"));
    this._chooseFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showFramePanel"));
    this._buyMoneyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buyMoney"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__hideDropList"));
  }

  __buyMoney(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    LeavePageManager.leaveToFillPath();
  }

  __showFramePanel(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: Point = this._chooseFriendBtn.localToGlobal(new Point(0, 0));
    this._friendList.x = _loc2_.x - 95;
    this._friendList.y = _loc2_.y + this._chooseFriendBtn.height;
    this._friendList.setVisible = true;
    LayerManager.Instance.addToLayer(this._friendList, LayerManager.GAME_DYNAMIC_LAYER);
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._nameInput) {
      this._nameInput.removeEventListener(Event.CHANGE, $m(this, "__onReceiverChange"));
    }
    if (this._chooseFriendBtn) {
      this._chooseFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showFramePanel"));
    }
    if (this._buyMoneyBtn) {
      this._buyMoneyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__buyMoney"));
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__hideDropList"));
  }

  __hideDropList(param1: Event): void {
    if ($is(param1.target, FilterFrameText)) {
      return;
    }
    if (this._dropList && this._dropList.parent) {
      this._dropList.parent.removeChild(this._dropList);
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._dropList) {
      this._dropList = null;
    }
    if (this._friendList) {
      ObjectUtils.disposeObject(this._friendList);
    }
    this._friendList = null;
    this._BG = null;
    this._BG2 = null;
    this._BG3 = null;
    this._giftTitle = null;
    this._chooseFriendBtn = null;
    this._nameInput = null;
    this._dropList = null;
    this._buyMoneyBtn = null;
    this._presentBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

  __onReceiverChange(param1: Event): void {
    if (this._nameInput.text == "") {
      this._dropList.dataList = null;
      return;
    }
    var _loc2_: any[] = PlayerManager.Instance.onlineFriendList.concat(PlayerManager.Instance.offlineFriendList).concat(ConsortionModelControl.Instance.model.onlineConsortiaMemberList).concat(ConsortionModelControl.Instance.model.offlineConsortiaMemberList);
    this._dropList.dataList = this.filterSearch(this.filterRepeatInArray(_loc2_), this._nameInput.text);
  }

  filterRepeatInArray(param1: any[]): any[] {
    var _loc4_: number = 0;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (_loc3_ == 0) {
        _loc2_.push(param1[_loc3_]);
      }
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        if (_loc2_[_loc4_].NickName == param1[_loc3_].NickName) {
          break;
        }
        if (_loc4_ == _loc2_.length - 1) {
          _loc2_.push(param1[_loc3_]);
        }
        _loc4_++;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  filterSearch(param1: any[], param2: string): any[] {
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (param1[_loc4_].NickName.indexOf(param2) != -1) {
        _loc3_.push(param1[_loc4_]);
      }
      _loc4_++;
    }
    return _loc3_;
  }

}
$class(ShopPresentClearingFrame, "shop.view.ShopPresentClearingFrame", {
  fields(this: ShopPresentClearingFrame) {
    this._BG ??= null;
    this._BG1 ??= null;
    this._BG2 ??= null;
    this._BG3 ??= null;
    this._giftTitle ??= null;
    this._chooseFriendBtn ??= null;
    this._nameInput ??= null;
    this._dropList ??= null;
    this._friendList ??= null;
    this._buyMoneyBtn ??= null;
    this._presentBtn ??= null;
    this._textArea ??= null;
  },
  describe: "a:nameInput:ddt.view::NameInputDropListTarget:readonly;a:presentBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:textArea:com.pickgliss.ui.text::TextArea:readonly",
});
