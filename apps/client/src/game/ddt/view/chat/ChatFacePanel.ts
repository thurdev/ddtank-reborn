// Gerado de `ddt/view/chat/ChatFacePanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { ChatBasePanel } from "./ChatBasePanel";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../manager/PathManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class ChatFacePanel extends ChatBasePanel {
  declare _bg: Bitmap;
  declare _faceBtns: BaseButton[];
  declare _inGame: boolean;
  declare _selected: number;

  static readonly MAX_FACE_CNT: number = 49;
  static readonly COLUMN_LENGTH: number = 10;
  static readonly FACE_SPAN: number = 25;

  constructor(param1: boolean = false) {
    super();
    this._inGame = param1;
  }

  dispose(): void {
    var _loc1_: BaseButton = null;
    this.removeChild(this._bg);
    for (_loc1_ of $each(this._faceBtns)) {
      _loc1_.dispose();
    }
    this._faceBtns = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get selected(): number {
    return this._selected;
  }

  __itemClick(param1: MouseEvent): void {
    var _loc2_: string = ($as(param1.target, BaseButton)).backStyle;
    SoundManager.instance.play("008");
    this._selected = int(_loc2_.slice(_loc2_.length - 2));
    this.dispatchEvent(new Event(Event.SELECT));
  }

  init(): void {
    var _loc2_: number = 0;
    var _loc6_: BaseButton = null;
    var _loc1_: Point = null;
    _loc2_ = 0;
    _loc6_ = null;
    super.init();
    this._bg = ComponentFactory.Instance.creat("asset.chat.FacePanelBg");
    this.addChild(this._bg);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("chat.FacePanelFacePos");
    _loc2_ = 0;
    var _loc3_: number = 0;
    var _loc4_: any[] = PathManager.solveChatFaceDisabledList();
    var _loc5_: number = 1;
    while (_loc5_ < ChatFacePanel.MAX_FACE_CNT) {
      if (!(_loc4_ && _loc4_.indexOf(String(_loc5_)) > -1)) {
        if (_loc3_ == ChatFacePanel.COLUMN_LENGTH) {
          _loc3_ = 0;
          _loc2_++;
        }
        _loc6_ = new BaseButton();
        _loc6_.beginChanges();
        _loc6_.backStyle = "asset.chat.FaceBtn_" + (_loc5_ < 10 ? "0" + String(_loc5_) : String(_loc5_));
        _loc6_.tipStyle = "core.ChatFaceTips";
        _loc6_.tipDirctions = "4";
        _loc6_.tipGapV = 5;
        _loc6_.tipGapH = -5;
        _loc6_.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChatFacePannel.face" + String(_loc5_));
        _loc6_.commitChanges();
        _loc6_.x = _loc3_ * ChatFacePanel.FACE_SPAN + _loc1_.x;
        _loc6_.y = _loc2_ * ChatFacePanel.FACE_SPAN + _loc1_.y;
        _loc6_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
        this._faceBtns.push(_loc6_);
        this.addChild(_loc6_);
        _loc3_++;
      }
      _loc5_++;
    }
  }

}
$class(ChatFacePanel, "ddt.view.chat.ChatFacePanel", {
  fields(this: ChatFacePanel) {
    this._bg ??= null;
    this._faceBtns ??= null;
    this._inGame ??= false;
    this._selected ??= 0;
    this._faceBtns = [];
  },
  describe: "a:selected:int:readonly",
});
