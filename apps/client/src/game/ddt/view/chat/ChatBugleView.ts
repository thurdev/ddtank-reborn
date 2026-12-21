// Gerado de `ddt/view/chat/ChatBugleView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ChatManager } from "../../manager/ChatManager";
import { ChatEvent } from "./ChatEvent";
import { ChatData } from "./ChatData";
import { Helpers } from "../../utils/Helpers";
import { ItemManager } from "../../manager/ItemManager";
import { ChatInputView } from "./ChatInputView";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ChatFormats } from "./ChatFormats";
import { StateManager } from "../../manager/StateManager";
import { StateType } from "../../states/StateType";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SharedManager } from "../../manager/SharedManager";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class ChatBugleView extends Sprite {
  declare _scrollTimer: Timer;
  declare _showTimer: Timer;
  declare _isplaying: boolean;
  declare _bugleList: any[];
  declare _currentBugle: string;
  declare _currentBugleType: number;
  declare _currentBigBugleType: number;
  declare _buggleTypeMc: ScaleFrameImage;
  declare _bg: Bitmap;
  declare _contentTxt: FilterFrameText;
  declare _animationTxt: FilterFrameText;
  declare _bigBugleAnimations: MovieClip[];
  declare _fieldRect: Rectangle;
  declare _scrollCounter: number;

  static readonly BIG_BUGLE: number = 1;
  static readonly SMALL_BUGLE: number = 2;
  static readonly ADMIN_NOTICE: number = 3;
  static readonly DEFY_AFFICHE: number = 3;
  static readonly CROSS_BUGLE: number = 4;
  static readonly CROSS_NOTICE: number = 5;
  static readonly MOVE_STEP: number = 3;
  static _instance: ChatBugleView = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): ChatBugleView {
    if (ChatBugleView._instance == null) {
      ChatBugleView._instance = new ChatBugleView();
    }
    return ChatBugleView._instance;
  }

  setup(): void {
    this._bigBugleAnimations = [];
    this._bg = ComponentFactory.Instance.creatBitmap("asset.chat.BugleViewBg");
    this._buggleTypeMc = ComponentFactory.Instance.creatComponentByStylename("chat.BugleViewType");
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("chat.BugleViewText");
    this._animationTxt = ComponentFactory.Instance.creatComponentByStylename("chat.BugleAnimationText");
    PositionUtils.setPos(this, "chat.BugleViewPos");
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._bigBugleAnimations.push(ComponentFactory.Instance.creat("chat.BugleAnimation_" + _loc1_.toString()));
      PositionUtils.setPos(this._bigBugleAnimations[_loc1_], "chat.BugleAnimationPos_" + _loc1_.toString());
      _loc1_++;
    }
    this._scrollTimer = new Timer(32);
    this._showTimer = new Timer(16000);
    this._isplaying = false;
    this._bugleList = [];
    this._currentBugleType = -1;
    this.addChild(this._bg);
    this.addChild(this._buggleTypeMc);
    this.addChild(this._contentTxt);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.initEvent();
  }

  initEvent(): void {
    this._showTimer.addEventListener(TimerEvent.TIMER, $m(this, "__showTimer"));
    ChatManager.Instance.model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__onAddChat"));
  }

  __onAddChat(param1: ChatEvent): void {
    var _loc7_: number = 0;
    var _loc8_: any = null;
    var _loc9_: number = NaN;
    var _loc10_: number = 0;
    var _loc11_: ItemTemplateInfo = null;
    var _loc12_: number = 0;
    if (ChatManager.Instance.state == ChatManager.CHAT_WEDDINGROOM_STATE || ChatManager.Instance.state == ChatManager.CHAT_HOTSPRING_ROOM_VIEW || ChatManager.Instance.state == ChatManager.CHAT_TRAINER_STATE || ChatManager.Instance.state == ChatManager.CHAT_LITTLEGAME || ChatManager.Instance.isInGame) {
      return;
    }
    var _loc2_: ChatData = $as(param1.data, ChatData);
    var _loc3_: string = "";
    var _loc4_: string = _loc2_.msg.replace("&lt;", "<").replace("&gt;", ">");
    _loc4_ = Helpers.deCodeString(_loc4_);
    if (_loc2_.link) {
      _loc7_ = 0;
      _loc2_.link.sortOn("index");
      for (_loc8_ of $each(_loc2_.link)) {
        _loc9_ = Number(_loc8_.ItemID);
        _loc10_ = int(_loc8_.TemplateID);
        _loc11_ = ItemManager.Instance.getTemplateById(_loc10_);
        _loc12_ = uint(_loc8_.index + _loc7_);
        _loc4_ = _loc4_.substring(0, _loc12_) + "[" + _loc11_.Name + "]" + _loc4_.substring(_loc12_);
        _loc7_ += _loc11_.Name.length;
      }
    }
    var _loc5_: number = ChatBugleView.BIG_BUGLE;
    var _loc6_: number = ChatData.B_BUGGLE_TYPE_NORMAL;
    if (_loc2_.channel == ChatInputView.SMALL_BUGLE) {
      _loc5_ = ChatBugleView.SMALL_BUGLE;
      _loc3_ = "[" + _loc2_.sender + LanguageMgr.GetTranslation("tank.view.common.BuggleView.small") + _loc4_;
    }
    else if (_loc2_.channel == ChatInputView.BIG_BUGLE) {
      _loc5_ = ChatBugleView.BIG_BUGLE;
      if (_loc2_.bigBuggleType != ChatData.B_BUGGLE_TYPE_NORMAL) {
        _loc6_ = _loc2_.bigBuggleType;
        _loc3_ = "[" + _loc2_.sender + "]:" + _loc4_;
      }
      else {
        _loc6_ = ChatData.B_BUGGLE_TYPE_NORMAL;
        _loc3_ = "[" + _loc2_.sender + LanguageMgr.GetTranslation("tank.view.common.BuggleView.big") + _loc4_;
      }
    }
    else if (_loc2_.channel == ChatInputView.CROSS_BUGLE) {
      _loc5_ = ChatBugleView.CROSS_BUGLE;
      _loc3_ = "[" + _loc2_.sender + LanguageMgr.GetTranslation("tank.view.common.BuggleView.cross") + _loc4_;
    }
    else if (_loc2_.channel == ChatInputView.CROSS_NOTICE) {
      _loc5_ = ChatBugleView.ADMIN_NOTICE;
      _loc3_ = _loc4_;
    }
    else if (_loc2_.channel == ChatInputView.DEFY_AFFICHE) {
      _loc5_ = ChatBugleView.DEFY_AFFICHE;
      _loc3_ = _loc4_;
    }
    else {
      if (!(_loc2_.channel == ChatInputView.SYS_NOTICE || _loc2_.channel == ChatInputView.SYS_TIP)) {
        return;
      }
      if (!(_loc2_.type == 1 || _loc2_.type == 3 || _loc2_.type == 9)) {
        return;
      }
      _loc5_ = ChatBugleView.ADMIN_NOTICE;
      _loc3_ = _loc4_;
    }
    this._bugleList.push(new ChatBugleData(_loc3_, _loc5_, _loc6_));
    this.checkPlay();
  }

  __scrollTimer(param1: TimerEvent): void {
    if (this._isplaying) {
      if (this.parent == null) {
        this.show();
      }
    }
    var _loc2_: boolean = this._fieldRect.x + this._fieldRect.width < this._contentTxt.textWidth;
    if (!_loc2_) {
      if (this._currentBugleType != ChatBugleView.ADMIN_NOTICE && this._scrollCounter < 2) {
        this.checkScrollTimer();
        this._isplaying = true;
      }
      else {
        this._scrollCounter = 0;
        this._isplaying = false;
        this._scrollTimer.stop();
        this.checkPlay();
      }
    }
    else if (this._contentTxt.text != "") {
      if (_loc2_) {
        this._fieldRect.x += ChatBugleView.MOVE_STEP;
      }
      else {
        this._isplaying = false;
      }
      this._contentTxt.scrollRect = this._fieldRect;
    }
  }

  __showTimer(param1: TimerEvent): void {
    this._isplaying = false;
    this._showTimer.stop();
    this.checkPlay();
  }

  checkPlay(): void {
    var _loc2_: string = null;
    var _loc1_: ChatBugleData = null;
    _loc2_ = null;
    if (this._isplaying) {
      return;
    }
    if (this._bugleList.length > 0) {
      _loc1_ = this._bugleList.splice(0, 1)[0];
      _loc2_ = _loc1_.content;
      this._currentBugleType = _loc1_.BugleType;
      this._currentBigBugleType = _loc1_.subBugleType;
      if (this._animationTxt.parent) {
        this._animationTxt.parent.removeChild(this._animationTxt);
      }
      this.removeAllBuggleAnimations();
      this._buggleTypeMc.setFrame(this._currentBugleType);
      this.addChild(this._bg);
      this.addChild(this._buggleTypeMc);
      this.addChild(this._contentTxt);
      if (this._currentBugleType == ChatBugleView.BIG_BUGLE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.BIG_BUGLE));
        if (this._currentBigBugleType != ChatData.B_BUGGLE_TYPE_NORMAL) {
          if (this._contentTxt.parent) {
            this._contentTxt.parent.removeChild(this._contentTxt);
          }
          if (this._buggleTypeMc.parent) {
            this._buggleTypeMc.parent.removeChild(this._buggleTypeMc);
          }
          if (this._bg.parent) {
            this._bg.parent.removeChild(this._bg);
          }
          this._animationTxt.textColor = uint(ChatFormats.getColorByBigBuggleType(this._currentBigBugleType - 1));
          this._animationTxt.x = this._bigBugleAnimations[this._currentBigBugleType - 1].x;
          this._animationTxt.y = this._bigBugleAnimations[this._currentBigBugleType - 1].y;
          this._bigBugleAnimations[this._currentBigBugleType - 1].play();
          this.addChild(this._bigBugleAnimations[this._currentBigBugleType - 1]);
          this.addChild(this._animationTxt);
          this._animationTxt.text = _loc2_;
          this._isplaying = true;
          this.checkNeedTimer();
          this.show();
          return;
        }
      }
      else if (this._currentBugleType == ChatBugleView.SMALL_BUGLE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.SMALL_BUGLE));
      }
      else if (this._currentBugleType == ChatBugleView.ADMIN_NOTICE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.ADMIN_NOTICE));
      }
      else if (this._currentBugleType == ChatBugleView.DEFY_AFFICHE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.DEFY_AFFICHE));
      }
      else if (this._currentBugleType == ChatBugleView.CROSS_BUGLE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.CROSS_BUGLE));
      }
      else if (this._currentBugleType == ChatBugleView.CROSS_NOTICE) {
        this._contentTxt.textColor = uint(ChatFormats.getColorByChannel(ChatInputView.CROSS_NOTICE));
      }
      this._contentTxt.text = "\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t" + _loc2_ + "\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t";
      this._scrollCounter = 0;
      this.checkScrollTimer();
      this._isplaying = true;
      this.show();
    }
    else {
      this.hide();
    }
  }

  checkScrollTimer(): void {
    this._scrollTimer.stop();
    this._scrollTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__scrollTimer"));
    this._fieldRect = new Rectangle(0, 0, 875, this._contentTxt.height);
    this._contentTxt.scrollRect = this._fieldRect;
    if (this._fieldRect.width < this._contentTxt.textWidth) {
      this._scrollTimer.addEventListener(TimerEvent.TIMER, $m(this, "__scrollTimer"));
      this._scrollTimer.start();
    }
    ++this._scrollCounter;
  }

  checkNeedTimer(): void {
    this._showTimer.start();
  }

  show(): void {
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.SHOP || StateManager.currentStateType == StateType.HOT_SPRING_ROOM && ChatManager.Instance.state == ChatManager.CHAT_HOTSPRING_ROOM_VIEW) {
      return;
    }
    if (StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.LODING_TRAINER) {
      return;
    }
    if (StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW || StateManager.currentStateType == StateType.WORLDBOSS_ROOM) {
      return;
    }
    this.updatePos();
    if (this._currentBugleType == ChatBugleView.ADMIN_NOTICE) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, false, 0, false);
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
      return;
    }
    if (SharedManager.Instance.showTopMessageBar) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, false, 0, false);
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
    }
    else {
      this.hide();
    }
  }

  updatePos(): void {
    if (StateManager.currentStateType == StateType.MAIN && this._currentBigBugleType == ChatData.B_BUGGLE_TYPE_NORMAL) {
      this.x = 100;
    }
    else {
      this.x = 0;
    }
  }

  removeAllBuggleAnimations(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._bigBugleAnimations.length) {
      if (this._bigBugleAnimations[_loc1_].parent) {
        this._bigBugleAnimations[_loc1_].parent.removeChild(this._bigBugleAnimations[_loc1_]);
      }
      this._bigBugleAnimations[_loc1_].stop();
      _loc1_++;
    }
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.removeAllBuggleAnimations();
    if (this._animationTxt.parent) {
      this._animationTxt.parent.removeChild(this._animationTxt);
    }
  }

}
$class(ChatBugleView, "ddt.view.chat.ChatBugleView", {
  fields(this: ChatBugleView) {
    this._scrollTimer ??= null;
    this._showTimer ??= null;
    this._isplaying ??= false;
    this._bugleList ??= null;
    this._currentBugle ??= null;
    this._currentBugleType ??= 0;
    this._currentBigBugleType ??= 0;
    this._buggleTypeMc ??= null;
    this._bg ??= null;
    this._contentTxt ??= null;
    this._animationTxt ??= null;
    this._bigBugleAnimations ??= null;
    this._fieldRect ??= null;
    this._scrollCounter = 0;
  },
});

class ChatBugleData {
  declare content: string;
  declare BugleType: number;
  declare subBugleType: number;

  constructor(param1: string, param2: number, param3: number) {
    param2 |= 0; param3 |= 0;
    $init(this);
    this.content = param1;
    this.BugleType = param2;
    this.subBugleType = param3;
  }

}
$class(ChatBugleData, "ddt.view.chat.ChatBugleData", {
  fields(this: ChatBugleData) {
    this.content ??= null;
    this.BugleType ??= 0;
    this.subBugleType ??= 0;
  },
  describe: "v:content:String;v:BugleType:int;v:subBugleType:int",
});
