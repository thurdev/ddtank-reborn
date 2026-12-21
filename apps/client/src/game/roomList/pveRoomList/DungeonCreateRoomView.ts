// Gerado de `roomList/pveRoomList/DungeonCreateRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { RoomListCreateRoomView } from "../pvpRoomList/RoomListCreateRoomView";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class DungeonCreateRoomView extends RoomListCreateRoomView {
  declare _bossBtn: SimpleBitmapButton;
  declare _dungeonBtn: SimpleBitmapButton;

  constructor() {
    super();
  }

  initContainer(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.titleText");
    this.info = this._alertInfo;
    this._roomModelBitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.roomModelText");
    this.addToContent(this._roomModelBitmap);
    this._createRoomBitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.CreateRoomText");
    this.addToContent(this._createRoomBitmap);
    this._textBG = ComponentFactory.Instance.creat("roomList.pvpRoomList.textBg");
    this._textBG.setFrame(2);
    this.addToContent(this._textBG);
    this._explainTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.ExplainText");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215);
    _loc1_.graphics.drawRect(this._explainTxt.x, this._explainTxt.y, this._explainTxt.width, this._explainTxt.height);
    _loc1_.graphics.endFill();
    this.addToContent(_loc1_);
    this._explainTxt.text = RoomListCreateRoomView.PREWORD[int(Math.random() * RoomListCreateRoomView.PREWORD.length)];
    this.addToContent(this._explainTxt);
    this._passTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.passText");
    this._passTxt.text = "";
    this._passTxt.textField.restrict = "0-9 A-Z a-z";
    this._passTxt.visible = false;
    this.addToContent(this._passTxt);
    this._bossBtn = ComponentFactory.Instance.creat("roomList.pveRoomList.BOSSBtn");
    this.addToContent(this._bossBtn);
    this._dungeonBtn = ComponentFactory.Instance.creat("roomList.pveRoomList.dungeonBtn");
    this._dungeonBtn.addEventListener(MouseEvent.CLICK, $m(this, "__dungeonBtnClick"));
    this.addToContent(this._dungeonBtn);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomList.bg_01");
    this.addToContent(this._bg);
    this._textbg = ComponentFactory.Instance.creatBitmap("asset.DungeonList.explainText_1");
    this.addToContent(this._textbg);
    this._checkBox = ComponentFactory.Instance.creat("roomList.pvpRoomList.simpleSelectBtn");
    this.addToContent(this._checkBox);
    this._passBtn = ComponentFactory.Instance.creat("roomList.pvpRoomList.passBtn");
    this.addToContent(this._passBtn);
  }

  __passBtnClick(param1: MouseEvent): void {
    super.__passBtnClick(param1);
    if (this._checkBox.selected == true) {}
  }

  __dungeonBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  hide(): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  submit(): void {
    if (FilterWordManager.IsNullorEmpty(this._explainTxt.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.name"));
      SoundManager.instance.play("008");
    }
    else if (FilterWordManager.isGotForbiddenWords(this._explainTxt.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.string"));
      SoundManager.instance.play("008");
    }
    else if (this._checkBox.selected && FilterWordManager.IsNullorEmpty(this._passTxt.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.set"));
      SoundManager.instance.play("008");
    }
    else {
      GameInSocketOut.sendCreateRoom(this._explainTxt.text, 4, 2, !!this._checkBox.selected ? this._passTxt.text : "");
      this.hide();
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bossBtn);
    this._bossBtn = null;
    ObjectUtils.disposeObject(this._dungeonBtn);
    this._dungeonBtn = null;
    super.dispose();
  }

}
$class(DungeonCreateRoomView, "roomList.pveRoomList.DungeonCreateRoomView", {
  fields(this: DungeonCreateRoomView) {
    this._bossBtn ??= null;
    this._dungeonBtn ??= null;
  },
});
