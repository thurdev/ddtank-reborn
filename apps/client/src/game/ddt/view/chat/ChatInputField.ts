// Gerado de `ddt/view/chat/ChatInputField.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { ChatFormats } from "./ChatFormats";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { PathManager } from "../../manager/PathManager";
import { SoundManager } from "../../manager/SoundManager";
import { ChatEvent } from "./ChatEvent";
import { ChatManager } from "../../manager/ChatManager";
import { Event } from "@ddt/flash/events/Event";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { DebugManager } from "../../manager/DebugManager";
import { IMEManager } from "../../manager/IMEManager";
import { Helpers } from "../../utils/Helpers";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../utils/FilterWordManager";
import type { Point } from "@ddt/flash/geom/Point";

export class ChatInputField extends Sprite {
  declare CHANNEL_KEY_SET: any[];
  declare _channel: number;
  declare _currentHistoryOffset: number;
  declare _inputField: TextField;
  declare _maxInputWidth: number;
  declare _nameTextField: TextField;
  declare _privateChatName: string;
  declare _userID: number;
  declare _privateChatInfo: any;

  static readonly INPUT_MAX_CHAT: number = 100;
  static readonly CHANNEL_SET: any[] = [0, 1, 2, 3, 4, 5, 15];

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  get channel(): number {
    return this._channel;
  }

  set channel(param1: number) {
    param1 |= 0;
    if (this._channel == param1) {
      return;
    }
    this._channel = param1;
    this.setPrivateChatName("");
    this.setTextFormat(ChatFormats.getTextFormatByChannel(this._channel));
  }

  isFocus(): boolean {
    var _loc1_: boolean = false;
    if (StageReferance.stage) {
      _loc1_ = StageReferance.stage.focus == this._inputField;
    }
    return _loc1_;
  }

  set maxInputWidth(param1: number) {
    param1 = +param1;
    this._maxInputWidth = param1;
    this.updatePosAndSize();
  }

  get privateChatName(): string {
    return this._privateChatName;
  }

  get privateUserID(): number {
    return this._userID;
  }

  get privateChatInfo(): any {
    return this._privateChatInfo;
  }

  sendCurrnetText(): void {
    var _loc6_: number = 0;
    var _loc7_: string[] = null;
    var _loc8_: string = null;
    var _loc9_: string = null;
    var _loc1_: RegExp = /\/\S*\s?/;
    var _loc2_: any[] = _loc1_.exec(this._inputField.text);
    var _loc3_: string = this._inputField.text.toLocaleLowerCase();
    var _loc4_: boolean = false;
    var _loc5_: boolean = false;
    if (!PathManager.CROSSBUGGlLEBTNEnable()) {
      this.CHANNEL_KEY_SET = ["d", "x", "w", "g", "p", "s"];
    }
    if (_loc3_.indexOf("/") == 0) {
      _loc6_ = 0;
      while (_loc6_ < this.CHANNEL_KEY_SET.length) {
        if (_loc3_.indexOf("/" + this.CHANNEL_KEY_SET[_loc6_]) == 0) {
          _loc4_ = true;
          SoundManager.instance.play("008");
          this._inputField.text = _loc3_.substring(2);
          this.dispatchEvent(new ChatEvent(ChatEvent.INPUT_CHANNEL_CHANNGED, ChatInputField.CHANNEL_SET[_loc6_]));
        }
        _loc6_++;
      }
      if (!_loc4_) {
        _loc7_ = ChatManager.Instance.model.customFastReply;
        _loc6_ = 0;
        while (_loc6_ < 5) {
          if (_loc3_.indexOf("/" + String(_loc6_ + 1)) == 0 && (_loc3_.length == 2 || _loc3_.charAt(2) == " ")) {
            _loc5_ = true;
            if (_loc7_.length > _loc6_) {
              this._inputField.text = _loc7_[_loc6_];
            }
            else {
              this._inputField.text = "";
            }
            break;
          }
          _loc6_++;
        }
      }
      if (_loc2_ && !_loc4_ && !_loc5_) {
        _loc8_ = String(_loc2_[0]).replace(" ", "");
        _loc8_ = _loc8_.replace("/", "");
        if (_loc8_ == "") {
          return;
        }
        this._inputField.text = this._inputField.text.replace(_loc1_, "");
        this.dispatchEvent(new ChatEvent(ChatEvent.CUSTOM_SET_PRIVATE_CHAT_TO, { "channel": ChatInputField.CHANNEL_SET[2], "nickName": _loc8_ }));
        return;
      }
    }
    if (_loc3_.substr(0, 2) != "/" + this.CHANNEL_KEY_SET[2]) {
      _loc9_ = this.parasMsgs(this._inputField.text);
      this._inputField.text = "";
      if (_loc9_ == "") {
        return;
      }
      this.dispatchEvent(new ChatEvent(ChatEvent.INPUT_TEXT_CHANGED, _loc9_));
    }
  }

  setFocus(): void {
    if (StageReferance.stage) {
      this.setTextFocus();
    }
    else {
      this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    }
  }

  setInputText(param1: string): void {
    if (param1.indexOf("&lt;") > -1 || param1.indexOf("&gt;") > -1) {
      this._inputField.htmlText = param1;
    }
    else {
      this._inputField.text = param1;
    }
    this._inputField.setTextFormat(ChatFormats.getTextFormatByChannel(this._channel));
  }

  setPrivateChatName(param1: string, param2: number = 0, param3: any = null): void {
    param2 |= 0;
    var _loc4_: string = null;
    this.setTextFocus();
    if (this._privateChatName == param1) {
      return;
    }
    this._privateChatName = param1;
    this._userID = param2;
    this._privateChatInfo = param3;
    if (this._privateChatName != "") {
      _loc4_ = "";
      _loc4_ = this._privateChatName;
      this._nameTextField.htmlText = LanguageMgr.GetTranslation("tank.view.chat.ChatInput.usernameField.text", _loc4_);
    }
    else {
      this._nameTextField.text = "";
    }
    this.updatePosAndSize();
  }

  __onAddToStage(param1: Event): void {
    this.setTextFocus();
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
  }

  __onFieldKeyDown(param1: KeyboardEvent): void {
    if (this.isFocus()) {
      param1.stopImmediatePropagation();
      param1.stopPropagation();
      if (param1.keyCode == Keyboard.UP) {
        --this.currentHistoryOffset;
        if (this.getHistoryChat(this.currentHistoryOffset) != "") {
          this._inputField.htmlText = this.getHistoryChat(this.currentHistoryOffset);
          this._inputField.setTextFormat(ChatFormats.getTextFormatByChannel(this._channel));
          this._inputField.addEventListener(Event.ENTER_FRAME, $m(this, "__setSelectIndexSync"));
        }
      }
      else if (param1.keyCode == Keyboard.DOWN) {
        ++this.currentHistoryOffset;
        this._inputField.text = this.getHistoryChat(this.currentHistoryOffset);
      }
    }
    if (param1.keyCode == Keyboard.ENTER && !ChatManager.Instance.chatDisabled) {
      if (this._inputField.text.substr(0, 1) == "#") {
        DebugManager.getInstance().handle(this._inputField.text);
        this._inputField.text = "";
      }
      else if (this._inputField.text != "" && this.parasMsgs(this._inputField.text) != "" && ChatManager.Instance.input.parent != null) {
        if (this.isFocus()) {
          if (ChatManager.Instance.state != ChatManager.CHAT_SHOP_STATE) {
            SoundManager.instance.play("008");
            this.sendCurrnetText();
            this._currentHistoryOffset = ChatManager.Instance.model.resentChats.length;
          }
        }
        else if (this.canUseKeyboardSetFocus()) {
          this.setFocus();
        }
      }
      else {
        ChatManager.Instance.switchVisible();
        if (this.canUseKeyboardSetFocus()) {
          ChatManager.Instance.setFocus();
        }
        if (ChatManager.Instance.visibleSwitchEnable) {
          SoundManager.instance.play("008");
        }
      }
    }
    if (ChatManager.Instance.input.parent != null) {
      if (ChatManager.Instance.visibleSwitchEnable) {
        IMEManager.enable();
      }
    }
  }

  canUseKeyboardSetFocus(): boolean {
    if (!ChatManager.Instance.focusFuncEnabled) {
      return false;
    }
    if (ChatManager.Instance.input.parent != null && (ChatManager.Instance.state == ChatManager.CHAT_GAME_STATE || ChatManager.Instance.state == ChatManager.CHAT_GAMEOVER_STATE)) {
      return true;
    }
    if (ChatManager.Instance.input.parent != null && StageReferance.stage.focus == null) {
      return true;
    }
    return false;
  }

  __onInputFieldChange(param1: Event): void {
    if (this._inputField.text) {
      this._inputField.text = this._inputField.text.replace("\n", "").replace("\r", "");
    }
  }

  __setSelectIndexSync(param1: Event): void {
    this._inputField.removeEventListener(Event.ENTER_FRAME, $m(this, "__setSelectIndexSync"));
    this._inputField.setSelection(this._inputField.text.length, this._inputField.text.length);
  }

  get currentHistoryOffset(): number {
    return this._currentHistoryOffset;
  }

  set currentHistoryOffset(param1: number) {
    param1 |= 0;
    if (param1 < 0) {
      param1 = 0;
    }
    if (param1 > ChatManager.Instance.model.resentChats.length - 1) {
      param1 = ChatManager.Instance.model.resentChats.length - 1;
    }
    this._currentHistoryOffset = param1;
  }

  getHistoryChat(param1: number): string {
    param1 |= 0;
    if (param1 == -1) {
      return "";
    }
    return Helpers.deCodeString(ChatManager.Instance.model.resentChats[param1].msg);
  }

  initView(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("chat.InputFieldTextFieldStartPos");
    this._nameTextField = new TextField();
    this._nameTextField.type = TextFieldType.DYNAMIC;
    this._nameTextField.mouseEnabled = false;
    this._nameTextField.selectable = false;
    this._nameTextField.autoSize = TextFieldAutoSize.LEFT;
    this._nameTextField.x = _loc1_.x;
    this._nameTextField.y = _loc1_.y;
    this.addChild(this._nameTextField);
    this._inputField = new TextField();
    this._inputField.type = TextFieldType.INPUT;
    this._inputField.autoSize = TextFieldAutoSize.NONE;
    this._inputField.multiline = false;
    this._inputField.wordWrap = false;
    this._inputField.maxChars = ChatInputField.INPUT_MAX_CHAT;
    this._inputField.x = _loc1_.x;
    this._inputField.y = _loc1_.y;
    this._inputField.height = 20;
    this.addChild(this._inputField);
    this._inputField.addEventListener(Event.CHANGE, $m(this, "__onInputFieldChange"));
    this.setTextFormat(new TextFormat("Arial", 12, 65280));
    this.updatePosAndSize();
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onFieldKeyDown"), false, int.MAX_VALUE);
  }

  parasMsgs(param1: string): string {
    var _loc2_: string = param1;
    _loc2_ = StringHelper.trim(_loc2_);
    _loc2_ = FilterWordManager.filterWrod(_loc2_);
    return StringHelper.rePlaceHtmlTextField(_loc2_);
  }

  setTextFocus(): void {
    StageReferance.stage.focus = this._inputField;
    this._inputField.setSelection(this._inputField.text.length, this._inputField.text.length);
  }

  setTextFormat(param1: TextFormat): void {
    this._nameTextField.defaultTextFormat = param1;
    this._nameTextField.setTextFormat(param1);
    this._inputField.defaultTextFormat = param1;
    this._inputField.setTextFormat(param1);
  }

  updatePosAndSize(): void {
    this._inputField.x = 70 + this._nameTextField.textWidth;
    if (this._nameTextField.textWidth > this._maxInputWidth) {
      return;
    }
    this._inputField.width = this._maxInputWidth - this._nameTextField.textWidth;
  }

}
$class(ChatInputField, "ddt.view.chat.ChatInputField", {
  fields(this: ChatInputField) {
    this.CHANNEL_KEY_SET ??= null;
    this._channel = -1;
    this._currentHistoryOffset = 0;
    this._inputField ??= null;
    this._maxInputWidth = 300;
    this._nameTextField ??= null;
    this._privateChatName ??= null;
    this._userID ??= 0;
    this._privateChatInfo ??= null;
    this.CHANNEL_KEY_SET = ["d", "x", "w", "g", "p", "s", "k"];
  },
  describe: "a:channel:int:readwrite;a:maxInputWidth:Number:writeonly;a:privateChatName:String:readonly;a:privateUserID:int:readonly;a:privateChatInfo:Object:readonly",
});
