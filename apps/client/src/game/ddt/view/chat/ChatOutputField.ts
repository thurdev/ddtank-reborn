// Gerado de `ddt/view/chat/ChatOutputField.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { GoodTip } from "../tips/GoodTip";
import { CardBoxTipPanel } from "../tips/CardBoxTipPanel";
import { CardsTipPanel } from "../tips/CardsTipPanel";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Helpers } from "../../utils/Helpers";
import { Point } from "@ddt/flash/geom/Point";
import { EquipType } from "../../data/EquipType";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatFormats } from "./ChatFormats";
import { Event } from "@ddt/flash/events/Event";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ChatManager } from "../../manager/ChatManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { IMView } from "../../../im/IMView";
import { ChatEvent } from "./ChatEvent";
import { IMController } from "../../../im/IMController";
import { IMEManager } from "../../manager/IMEManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../manager/ItemManager";
import { SocketManager } from "../../manager/SocketManager";
import { EffortManager } from "../../manager/EffortManager";
import { StateManager } from "../../manager/StateManager";
import { StateType } from "../../states/StateType";
import { LanternRiddlesManager } from "../../../lanternriddles/LanternRiddlesManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { BagAndInfoManager } from "../../../bagAndInfo/BagAndInfoManager";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { ChatNamePanel } from "./ChatNamePanel";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { CardInfo } from "../../../cardSystem/data/CardInfo";

export class ChatOutputField extends Sprite {
  declare _contentField: TextField;
  declare _nameTip: ChatNamePanel;
  declare _goodTip: GoodTip;
  declare _cardboxTip: CardBoxTipPanel;
  declare _cardTipPnl: CardsTipPanel;
  declare _goodTipPos: Sprite;
  declare _srcollRect: Rectangle;
  declare _tipStageClickCount: number;
  declare isStyleChange: boolean;
  declare t_text: string;
  declare _functionEnabled: boolean;

  static readonly GAME_STYLE: string = "GAME_STYLE";
  static readonly GAME_WIDTH: number = 288;
  static readonly GAME_HEIGHT: number = 106;
  static readonly NORMAL_WIDTH: number = 420;
  static readonly NORMAL_HEIGHT: number = 128;
  static readonly NORMAL_STYLE: string = "NORMAL_STYLE";
  static _style: string = "";

  constructor() {
    super();
    $init(this);
    this.style = ChatOutputField.NORMAL_STYLE;
  }

  set functionEnabled(param1: boolean) {
    this._functionEnabled = param1;
  }

  set contentWidth(param1: number) {
    param1 = +param1;
    this._contentField.width = param1;
    this.updateScrollRect(param1, ChatOutputField.NORMAL_HEIGHT);
  }

  set contentHeight(param1: number) {
    param1 = +param1;
    this._contentField.height = param1;
    this.updateScrollRect(ChatOutputField.NORMAL_WIDTH, param1);
  }

  isBottom(): boolean {
    return this._contentField.scrollV == this._contentField.maxScrollV;
  }

  get scrollOffset(): number {
    return this._contentField.maxScrollV - this._contentField.scrollV;
  }

  set scrollOffset(param1: number) {
    param1 |= 0;
    this._contentField.scrollV = this._contentField.maxScrollV - param1;
    this.onScrollChanged();
  }

  setChats(param1: any[]): void {
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_ += param1[_loc3_].htmlMessage;
      _loc3_++;
    }
    this._contentField.htmlText = _loc2_;
  }

  toBottom(): void {
    Helpers.delayCall($m(this, "__delayCall"));
    this._contentField.scrollV = int(int.MAX_VALUE);
    this.onScrollChanged();
  }

  get goodTipPos(): Point {
    return new Point(this._goodTipPos.x, this._goodTipPos.y);
  }

  showLinkGoodsInfo(param1: ItemTemplateInfo, param2: number = 0, param3: CardInfo = null): void {
    param2 >>>= 0;
    if (param1.CategoryID == EquipType.CARDBOX) {
      if (this._cardboxTip == null) {
        this._cardboxTip = new CardBoxTipPanel();
      }
      this._cardboxTip.tipData = param1;
      this.setTipPos(this._cardboxTip);
      StageReferance.stage.addChild(this._cardboxTip);
    }
    else if (param1.CategoryID == EquipType.CARDEQUIP) {
      if (!this._cardTipPnl) {
        this._cardTipPnl = new CardsTipPanel();
      }
      this._cardTipPnl.tipData = param3;
      this.setTipPos(this._cardTipPnl);
      StageReferance.stage.addChild(this._cardTipPnl);
    }
    else {
      if (this._goodTip == null) {
        this._goodTip = new GoodTip();
      }
      this._goodTip.showTip(param1);
      this.setTipPos(this._goodTip);
      StageReferance.stage.addChild(this._goodTip);
    }
    if (this._nameTip && this._nameTip.parent) {
      this._nameTip.parent.removeChild(this._nameTip);
    }
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
    this._tipStageClickCount = param2;
  }

  setTipPos(param1: any): void {
    param1.x = this._goodTipPos.x;
    param1.y = this._goodTipPos.y - param1.height - 10;
    if (param1.y < 0) {
      param1.y = 10;
    }
  }

  set style(param1: string) {
    if (ChatOutputField._style != param1) {
      ChatOutputField._style = param1;
      this.disposeView();
      this.initView();
      this.initEvent();
      switch (param1) {
        case ChatOutputField.NORMAL_STYLE:
          this._contentField.styleSheet = ChatFormats.styleSheet;
          this._contentField.width = ChatOutputField.NORMAL_WIDTH;
          this._contentField.height = ChatOutputField.NORMAL_HEIGHT;
          break;
        case ChatOutputField.GAME_STYLE:
          this._contentField.styleSheet = ChatFormats.gameStyleSheet;
          this._contentField.width = ChatOutputField.GAME_WIDTH;
          this._contentField.height = ChatOutputField.GAME_HEIGHT;
      }
      this._contentField.htmlText = this.t_text || "";
    }
  }

  __delayCall(): void {
    this._contentField.scrollV = this._contentField.maxScrollV;
    this.onScrollChanged();
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__delayCall"));
  }

  __onScrollChanged(param1: Event): void {
    this.onScrollChanged();
  }

  __onTextClicked(param1: TextEvent): void {
    var _loc2_: any = null;
    var _loc4_: Point = null;
    var _loc6_: any[] = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: string = null;
    var _loc10_: number = 0;
    var _loc11_: RegExp = null;
    var _loc12_: string = null;
    var _loc13_: any = null;
    var _loc14_: Rectangle = null;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: Point = null;
    var _loc18_: number = 0;
    var _loc19_: Point = null;
    var _loc20_: ItemTemplateInfo = null;
    var _loc21_: ItemTemplateInfo = null;
    var _loc22_: CardInfo = null;
    SoundManager.instance.play("008");
    this.__stageClickHandler();
    _loc2_ = {};
    var _loc3_: any[] = param1.text.split("|");
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_.length) {
      if (_loc3_[_loc5_].indexOf(":")) {
        _loc6_ = _loc3_[_loc5_].split(":");
        $dset(_loc2_, _loc6_[0], _loc6_[1]);
      }
      _loc5_++;
    }
    if (int(_loc2_.clicktype) == ChatFormats.CLICK_CHANNEL) {
      ChatManager.Instance.inputChannel = int(_loc2_.channel);
      ChatManager.Instance.output.functionEnabled = true;
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_USERNAME) {
      _loc7_ = PlayerManager.Instance.Self.ZoneID;
      _loc8_ = int(_loc2_.zoneID);
      if (_loc8_ > 0 && _loc8_ != _loc7_) {
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("core.crossZone.PrivateChatToUnable"));
        return;
      }
      if (IMView.IS_SHOW_SUB) {
        this.dispatchEvent(new ChatEvent(ChatEvent.NICKNAME_CLICK_TO_OUTSIDE, _loc2_.tagname));
      }
      if (IMController.Instance.isFriend(String(_loc2_.tagname))) {
        IMEManager.enable();
        ChatManager.Instance.output.functionEnabled = true;
        ChatManager.Instance.privateChatTo(_loc2_.tagname);
      }
      else {
        if (this._nameTip == null) {
          this._nameTip = ComponentFactory.Instance.creatCustomObject("chat.NamePanel");
        }
        _loc9_ = String(_loc2_.tagname);
        _loc10_ = _loc9_.indexOf("$");
        if (_loc10_ > -1) {
          _loc9_ = _loc9_.substr(0, _loc10_);
        }
        _loc11_ = new RegExp(_loc9_, "g");
        _loc12_ = this._contentField.text;
        _loc13_ = _loc11_.exec(_loc12_);
        while (_loc13_ != null) {
          _loc15_ = int(_loc13_.index);
          _loc16_ = _loc15_ + String(_loc2_.tagname).length;
          _loc17_ = this._contentField.globalToLocal(new Point(StageReferance.stage.mouseX, StageReferance.stage.mouseY));
          _loc18_ = this._contentField.getCharIndexAtPoint(_loc17_.x, _loc17_.y);
          if (_loc18_ >= _loc15_ && _loc18_ <= _loc16_) {
            this._contentField.setSelection(_loc15_, _loc16_);
            _loc14_ = this._contentField.getCharBoundaries(_loc16_);
            _loc19_ = this._contentField.localToGlobal(new Point(_loc14_.x, _loc14_.y));
            this._nameTip.x = _loc19_.x + _loc14_.width;
            this._nameTip.y = _loc19_.y - this._nameTip.getHeight - (this._contentField.scrollV - 1) * 18;
            break;
          }
          _loc13_ = _loc11_.exec(_loc12_);
        }
        this._nameTip.playerName = String(_loc2_.tagname);
        if (this._goodTip && this._goodTip.parent) {
          this._goodTip.parent.removeChild(this._goodTip);
        }
        if (this._cardTipPnl && this._cardTipPnl.parent) {
          this._cardTipPnl.parent.removeChild(this._cardTipPnl);
        }
        this._nameTip.setVisible = true;
        ChatManager.Instance.privateChatTo(_loc2_.tagname);
      }
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_GOODS) {
      _loc4_ = this._contentField.localToGlobal(new Point(this._contentField.mouseX, this._contentField.mouseY));
      this._goodTipPos.x = _loc4_.x;
      this._goodTipPos.y = _loc4_.y;
      _loc20_ = ItemManager.Instance.getTemplateById(_loc2_.templeteIDorItemID);
      _loc20_.BindType = _loc2_.isBind == "true" ? int(int(0)) : int(int(1));
      this.showLinkGoodsInfo(_loc20_);
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_INVENTORY_GOODS) {
      _loc7_ = PlayerManager.Instance.Self.ZoneID;
      _loc8_ = int(_loc2_.zoneID);
      if (_loc8_ > 0 && _loc8_ != _loc7_) {
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("core.crossZone.ViewGoodInfoUnable"));
        return;
      }
      _loc4_ = this._contentField.localToGlobal(new Point(this._contentField.mouseX, this._contentField.mouseY));
      this._goodTipPos.x = _loc4_.x;
      this._goodTipPos.y = _loc4_.y;
      if (_loc2_.key != "null") {
        if (_loc2_.type == String(20) || _loc2_.type == String(18)) {
          _loc22_ = ChatManager.Instance.model.getLinkCardInfo(_loc2_.key);
        }
        else {
          _loc21_ = ChatManager.Instance.model.getLink(_loc2_.key);
        }
      }
      else {
        _loc21_ = ChatManager.Instance.model.getLink(_loc2_.templeteIDorItemID);
      }
      if (_loc21_ || _loc22_) {
        if (_loc21_) {
          this.showLinkGoodsInfo(_loc21_);
        }
        if (_loc22_) {
          this.showLinkGoodsInfo(_loc22_.templateInfo, 0, _loc22_);
        }
      }
      else if (_loc2_.key != "null") {
        if (_loc2_.type == String(20) || _loc2_.type == String(18)) {
          SocketManager.Instance.out.sendGetLinkGoodsInfo(4, String(_loc2_.key));
        }
        else {
          SocketManager.Instance.out.sendGetLinkGoodsInfo(3, String(_loc2_.key));
        }
      }
      else {
        SocketManager.Instance.out.sendGetLinkGoodsInfo(2, String(_loc2_.templeteIDorItemID));
      }
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_DIFF_ZONE) {
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.view.chatFormat.cross"));
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_EFFORT) {
      if (!EffortManager.Instance.getMainFrameVisible()) {
        EffortManager.Instance.isSelf = true;
        EffortManager.Instance.switchVisible();
      }
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_LANTERN_BEGIN) {
      if (StateManager.currentStateType == StateType.MAIN) {
        if (LanternRiddlesManager.instance.isBegin) {
          LanternRiddlesManager.instance.show();
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("lanternRiddles.view.activityExpired"));
        }
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("lanternRiddles.view.openTips"));
      }
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_TIME_GIFTPACK) {
      if (StateManager.currentStateType == StateType.MAIN || StateManager.currentStateType == StateType.ROOM_LIST) {
        BagAndInfoManager.Instance.showBagAndInfo();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wonderfulActivity.getRewardTip"));
      }
    }
  }

  __stageClickHandler(param1: MouseEvent = null): void {
    if (param1) {
      param1.stopImmediatePropagation();
      param1.stopPropagation();
    }
    if (this._tipStageClickCount > 0) {
      if (this._goodTip && this._goodTip.parent) {
        this._goodTip.parent.removeChild(this._goodTip);
      }
      if (this._cardTipPnl && this._cardTipPnl.parent) {
        this._cardTipPnl.parent.removeChild(this._cardTipPnl);
      }
      if (this._cardboxTip && this._cardboxTip.parent) {
        this._cardboxTip.parent.removeChild(this._cardboxTip);
      }
      if (StageReferance.stage) {
        StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
      }
    }
    else {
      ++this._tipStageClickCount;
    }
  }

  disposeView(): void {
    if (this._contentField) {
      this.t_text = this._contentField.htmlText;
      this.removeChild(this._contentField);
    }
  }

  initEvent(): void {
    this._contentField.addEventListener(Event.SCROLL, $m(this, "__onScrollChanged"));
    this._contentField.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
  }

  initView(): void {
    this._contentField = new TextField();
    this._contentField.multiline = true;
    this._contentField.wordWrap = true;
    this._contentField.filters = [new GlowFilter(0, 1, 4, 4, 8)];
    this._contentField.mouseWheelEnabled = false;
    Helpers.setTextfieldFormat(this._contentField, { "size": 12 });
    this.updateScrollRect(ChatOutputField.NORMAL_WIDTH, ChatOutputField.NORMAL_HEIGHT);
    this.addChild(this._contentField);
  }

  onScrollChanged(): void {
    this.dispatchEvent(new ChatEvent(ChatEvent.SCROLL_CHANG));
  }

  updateScrollRect(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this._srcollRect = new Rectangle(0, 0, param1, param2);
    this._contentField.scrollRect = this._srcollRect;
  }

}
$class(ChatOutputField, "ddt.view.chat.ChatOutputField", {
  fields(this: ChatOutputField) {
    this._contentField ??= null;
    this._nameTip ??= null;
    this._goodTip ??= null;
    this._cardboxTip ??= null;
    this._cardTipPnl ??= null;
    this._goodTipPos ??= null;
    this._srcollRect ??= null;
    this._tipStageClickCount = 0;
    this.isStyleChange = false;
    this.t_text ??= null;
    this._functionEnabled ??= false;
    this._goodTipPos = new Sprite();
  },
  describe: "a:functionEnabled:Boolean:writeonly;a:contentWidth:Number:writeonly;a:contentHeight:Number:writeonly;a:scrollOffset:int:readwrite",
});
