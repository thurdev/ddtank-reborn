// Gerado de `ddt/view/chat/ChatPrivateFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { FriendListPlayer } from "../../data/player/FriendListPlayer";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { PlayerManager } from "../../manager/PlayerManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../manager/SoundManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ChatManager } from "../../manager/ChatManager";
import { ChatInputView } from "./ChatInputView";
import type { ComboBox } from "../../../com/pickgliss/ui/controls/ComboBox";
import type { TextField } from "@ddt/flash/text/TextField";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { VectorListModel } from "../../../com/pickgliss/ui/controls/list/VectorListModel";

export class ChatPrivateFrame extends BaseAlerFrame {
  declare _friendList: any[];
  declare _comBox: ComboBox;
  declare _textField: TextField;

  constructor() {
    super();
  }

  init(): void {
    var _loc4_: FriendListPlayer = null;
    super.init();
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    this._comBox = ComponentFactory.Instance.creat("chat.FriendListCombo");
    this._textField = ComponentFactory.Instance.creatCustomObject("chat.PrivateFrameComboText");
    var _loc1_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("chat.PrivateFrameText");
    _loc1_.text = LanguageMgr.GetTranslation("tank.view.scenechatII.PrivateChatIIView.nick");
    var _loc2_: VectorListModel = this._comBox.listPanel.vectorListModel;
    this._friendList = PlayerManager.Instance.onlineFriendList;
    this._comBox.snapItemHeight = this._friendList.length < 4;
    this._comBox.selctedPropName = "text";
    this._comBox.beginChanges();
    var _loc3_: number = 0;
    while (_loc3_ < this._friendList.length) {
      _loc4_ = $as(this._friendList[_loc3_], FriendListPlayer);
      _loc2_.append(_loc4_.NickName);
      _loc3_++;
    }
    this._comBox.listPanel.list.updateListView();
    this._comBox.commitChanges();
    this._comBox.textField = this._textField;
    this._textField.maxChars = 15;
    this._textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._comBox.button.addEventListener(MouseEvent.CLICK, $m(this, "__playSound"));
    this._comBox.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__comChange"));
    this.addToContent(_loc1_);
    this.addToContent(this._comBox);
    this.addToContent(this._comBox.textField);
  }

  __setFocus(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    StageReferance.stage.focus = this._comBox.textField;
  }

  __comChange(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
    }
  }

  __playSound(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  addChildren(): void {
    super.addChildren();
    this.setChildIndex(this._container, this.numChildren - 1);
  }

  get currentFriend(): string {
    return this._textField.text;
  }

  dispose(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    if (ChatManager.Instance.input.inputField.privateChatName == "") {
      ChatManager.Instance.inputChannel = ChatInputView.CURRENT;
    }
    this._friendList = null;
    this._textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._comBox.button.removeEventListener(MouseEvent.CLICK, $m(this, "__playSound"));
    this._comBox.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__comChange"));
    this._comBox.dispose();
    this._comBox = null;
    this._textField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ChatPrivateFrame, "ddt.view.chat.ChatPrivateFrame", {
  fields(this: ChatPrivateFrame) {
    this._friendList ??= null;
    this._comBox ??= null;
    this._textField ??= null;
  },
  describe: "a:currentFriend:String:readonly",
});
