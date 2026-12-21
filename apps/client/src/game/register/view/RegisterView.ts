// Gerado de `register/view/RegisterView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { RegisterState } from "../RegisterState";
import { Event } from "@ddt/flash/events/Event";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { Point } from "@ddt/flash/geom/Point";
import { getQualifiedClassName } from "@ddt/flash/utils/functions";
import { RegisterEvent } from "../event/RegisterEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Sound } from "@ddt/flash/media/Sound";

export class RegisterView extends Sprite {
  declare _availableName: boolean;
  declare _background: DisplayObject;
  declare _buttonBoy: BaseButton;
  declare _buttonDisenableFilters: any[];
  declare _newEnterGame: SimpleBitmapButton;
  declare _oldEnterGame: SimpleBitmapButton;
  declare _buttonGirl: BaseButton;
  declare _inputNickName: FilterFrameText;
  declare _inputValidTF: TextFormat;
  declare _inputInvalidTF: TextFormat;
  declare _movie: MovieImage;
  declare _nickname: string;
  declare _nicknameState: FilterFrameText;
  declare _nicknameStateImg: ScaleFrameImage;
  declare _clearBtn: BaseButton;
  declare _nicknameDescription: Bitmap;
  declare _sex: boolean;
  declare _unavialabledFormat: TextFormat;
  declare _pleseInputFormat: TextFormat;
  declare _avialabledFormat: TextFormat;
  declare _defaultNicknameMsg: string;
  declare _defaultNicknameField: FilterFrameText;
  declare _inputBg: ScaleFrameImage;
  declare _boyShine: MovieImage;
  declare _girlShine: MovieImage;
  declare _sound: Sound;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  dispose(): void {
    this.removeEvent();
    if (Boolean(this._background)) {
      ObjectUtils.disposeObject(this._background);
      this._background = null;
    }
    if (Boolean(this._newEnterGame)) {
      ObjectUtils.disposeObject(this._newEnterGame);
      this._newEnterGame = null;
    }
    if (Boolean(this._oldEnterGame)) {
      ObjectUtils.disposeObject(this._oldEnterGame);
      this._oldEnterGame = null;
    }
    if (Boolean(this._buttonBoy)) {
      ObjectUtils.disposeObject(this._buttonBoy);
      this._buttonBoy = null;
    }
    if (Boolean(this._buttonGirl)) {
      ObjectUtils.disposeObject(this._buttonGirl);
      this._buttonGirl = null;
    }
    if (Boolean(this._clearBtn)) {
      ObjectUtils.disposeObject(this._clearBtn);
      this._clearBtn = null;
    }
    if (Boolean(this._nicknameStateImg)) {
      ObjectUtils.disposeObject(this._nicknameStateImg);
      this._nicknameStateImg = null;
    }
    if (Boolean(this._inputNickName)) {
      ObjectUtils.disposeObject(this._inputNickName);
      this._inputNickName = null;
    }
    if (Boolean(this._inputBg)) {
      ObjectUtils.disposeObject(this._inputBg);
      this._inputBg = null;
    }
    if (Boolean(this._nicknameState)) {
      ObjectUtils.disposeObject(this._nicknameState);
      this._nicknameState = null;
    }
    if (Boolean(this._boyShine)) {
      ObjectUtils.disposeObject(this._boyShine);
      this._boyShine = null;
    }
    if (Boolean(this._girlShine)) {
      ObjectUtils.disposeObject(this._girlShine);
      this._girlShine = null;
    }
    if (Boolean(this._movie)) {
      ObjectUtils.disposeObject(this._movie);
      this._movie = null;
    }
    this._buttonDisenableFilters = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  get nickname(): string {
    return this._inputNickName.text;
  }

  get sex(): boolean {
    return this._sex;
  }

  set sex(val: boolean) {
    if (this._sex != val) {
      this._sex = val;
      if (this._sex == RegisterState.Boy) {
        this._buttonBoy.enable = false;
        this._buttonGirl.enable = true;
      }
      else if (this._sex == RegisterState.Girl) {
        this._buttonBoy.enable = true;
        this._buttonGirl.enable = false;
      }
    }
  }

  __onAddToStage(evt: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
  }

  __onTextChange(evt: Event): void {
    this._inputNickName.setTextFormat(this._inputValidTF);
    this._inputBg.setFrame(1);
    if (this._nicknameState.text != this._defaultNicknameMsg) {
      this._nicknameState.text = this._defaultNicknameMsg;
      this._nicknameStateImg.visible = false;
      this._nicknameState.defaultTextFormat = this._unavialabledFormat;
      this._nicknameState.setTextFormat(this._pleseInputFormat, 0, this._nicknameState.length);
      if (this._nicknameState.numLines > 1) {
        this._nicknameState.height = 18 * this._nicknameState.numLines;
        this._nicknameState.y = 492;
      }
      else if (this._nicknameState.numLines == 1) {
        this._nicknameState.height = 18;
        this._nicknameState.y = 500;
      }
    }
    if (!this._inputNickName.text || StringUtils.trim(this._inputNickName.text) == "") {
      this._newEnterGame.enable = false;
      this._newEnterGame.filters = this._buttonDisenableFilters;
      this._oldEnterGame.enable = false;
      this._oldEnterGame.filters = this._buttonDisenableFilters;
      this._nicknameState.setTextFormat(this._pleseInputFormat, 0, this._nicknameState.length);
    }
    else {
      this._newEnterGame.enable = true;
      this._newEnterGame.filters = null;
      this._oldEnterGame.enable = true;
      this._oldEnterGame.filters = null;
    }
    this._clearBtn.visible = Boolean(this._inputNickName.text) && this._inputNickName.text != "";
  }

  addEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    this._newEnterGame.addEventListener(MouseEvent.CLICK, $m(this, "newenterGame"));
    this._oldEnterGame.addEventListener(MouseEvent.CLICK, $m(this, "oldenterGame"));
    this._clearBtn.addEventListener(MouseEvent.CLICK, $m(this, "clearTxt"));
    this._buttonBoy.addEventListener(MouseEvent.CLICK, $m(this, "chageSex"));
    this._buttonGirl.addEventListener(MouseEvent.CLICK, $m(this, "chageSex"));
    this._inputNickName.addEventListener(Event.CHANGE, $m(this, "__onTextChange"));
    this._inputNickName.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this._inputNickName.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
  }

  __focusIn(evt: FocusEvent): void {
    this._clearBtn.visible = Boolean(this._inputNickName.text) && this._inputNickName.text != "";
    this._defaultNicknameField.visible = false;
  }

  __focusOut(evt: FocusEvent): void {
    var arr: any[] = null;
    var isClickClearBtn: boolean = false;
    var img: DisplayObject = null;
    var name: string = null;
    if (StringUtils.trim(this._inputNickName.text) != "") {
      arr = this.stage.getObjectsUnderPoint(new Point(this.stage.mouseX, this.stage.mouseY));
      isClickClearBtn = false;
      for (img of $each(arr)) {
        if ($is(img, Bitmap)) {
          name = getQualifiedClassName(img["bitmapData"]);
          if (name == "asset.choicefigure::deleteAsset") {
            isClickClearBtn = true;
            break;
          }
        }
      }
      if (!isClickClearBtn) {
        this.dispatchEvent(new Event(RegisterEvent.CheckNickName));
      }
    }
    this._defaultNicknameField.visible = this._inputNickName.text == null || this._inputNickName.text == "";
  }

  chageSex(evt: MouseEvent): void {
    this._sound.play();
    if (evt.currentTarget == this._buttonBoy) {
      if (this._sex != RegisterState.Boy) {
        this._sex = RegisterState.Boy;
        this._buttonBoy.enable = false;
        this._buttonGirl.enable = true;
        this._boyShine.visible = true;
        this._girlShine.visible = false;
        this._movie.movie.gotoAndPlay("boy");
        this.dispatchEvent(new Event(RegisterEvent.ChageSex));
      }
    }
    else if (evt.currentTarget == this._buttonGirl) {
      if (this._sex != RegisterState.Girl) {
        this._sex = RegisterState.Girl;
        this._buttonBoy.enable = true;
        this._buttonGirl.enable = false;
        this._boyShine.visible = false;
        this._girlShine.visible = true;
        this._movie.movie.gotoAndPlay("girl");
        this.dispatchEvent(new Event(RegisterEvent.ChageSex));
      }
    }
  }

  enterGame(evt: MouseEvent): void {
  }

  newenterGame(evt: MouseEvent): void {
    this._newEnterGame.enable = false;
    this._oldEnterGame.enable = false;
    this._sound.play();
    this.dispatchEvent(new Event(RegisterEvent.NewEnterGame));
  }

  oldenterGame(evt: MouseEvent): void {
    this._newEnterGame.enable = false;
    this._oldEnterGame.enable = false;
    this._sound.play();
    this.dispatchEvent(new Event(RegisterEvent.OldEnterGame));
  }

  onDown(evt: MouseEvent): void {
  }

  onup(evt: MouseEvent): void {
  }

  clearTxt(evt: MouseEvent): void {
    this._sound.play();
    this._inputNickName.text = "";
    this._inputBg.setFrame(1);
    this._clearBtn.visible = false;
    this._inputNickName.setFocus();
    this.__onTextChange(null);
  }

  initView(): void {
    this._buttonDisenableFilters = ComponentFactory.Instance.creatFilters("filter.register.ButtonDisenable");
    this._avialabledFormat = ComponentFactory.Instance.model.getSet("choicefigure.AvialableNickname");
    this._unavialabledFormat = ComponentFactory.Instance.model.getSet("choicefigure.UnavialableNickname");
    this._pleseInputFormat = ComponentFactory.Instance.model.getSet("choicefigure.inputNickname");
    this._inputValidTF = ComponentFactory.Instance.model.getSet("choicefigure.StyleNickname");
    this._inputInvalidTF = ComponentFactory.Instance.model.getSet("choicefigure.StyleNicknameUnvaialabel");
    this._background = ComponentFactory.Instance.creatBitmap("asset.choicefigure.rightBackground");
    this.addChild(this._background);
    this._movie = ComponentFactory.Instance.creat("asset.chociefigure.selectMovie");
    this._movie.mouseChildren = this._movie.mouseEnabled = false;
    this.addChild(this._movie);
    this._newEnterGame = ComponentFactory.Instance.creat("choicefigure.ButtonEnterGame.new");
    this._newEnterGame.enable = false;
    this.addChild(this._newEnterGame);
    this._oldEnterGame = ComponentFactory.Instance.creat("choicefigure.ButtonEnterGame.old");
    this._oldEnterGame.enable = false;
    this.addChild(this._oldEnterGame);
    this._buttonBoy = ComponentFactory.Instance.creat("choicefigure.ButtonBoy");
    this.addChild(this._buttonBoy);
    this._buttonGirl = ComponentFactory.Instance.creat("choicefigure.ButtonGirl");
    this.addChild(this._buttonGirl);
    this._inputBg = ComponentFactory.Instance.creatComponentByStylename("choicefigure.inputBgAsset");
    this._inputBg.setFrame(1);
    this.addChild(this._inputBg);
    this._inputNickName = ComponentFactory.Instance.creat("choicefigure.InputNickName");
    this._inputNickName.text = "";
    this.addChild(this._inputNickName);
    this._defaultNicknameField = ComponentFactory.Instance.creat("choicefigure.InputTipName");
    this._defaultNicknameField.type = TextFieldType.DYNAMIC;
    this._defaultNicknameField.visible = this._defaultNicknameField.mouseEnabled = false;
    this.addChild(this._defaultNicknameField);
    this._nicknameState = ComponentFactory.Instance.creat("choicefigure.NicknameAvailable");
    this.addChild(this._nicknameState);
    this._clearBtn = ComponentFactory.Instance.creat("choicefigure.clearBtn");
    this.addChild(this._clearBtn);
    this._clearBtn.visible = false;
    this._nicknameStateImg = ComponentFactory.Instance.creat("choicefigure.checkNameStateAsset");
    this.addChild(this._nicknameStateImg);
    this._nicknameStateImg.visible = false;
    this._nicknameState.defaultTextFormat = this._unavialabledFormat;
    this._defaultNicknameMsg = this._nicknameState.text;
    this._nicknameState.setTextFormat(this._pleseInputFormat);
    if (!this._inputNickName.text || StringUtils.trim(this._inputNickName.text) == "") {
      this._newEnterGame.enable = false;
      this._newEnterGame.filters = this._buttonDisenableFilters;
      this._oldEnterGame.enable = false;
      this._oldEnterGame.filters = this._buttonDisenableFilters;
    }
    else {
      this._newEnterGame.enable = true;
      this._newEnterGame.filters = null;
      this._oldEnterGame.enable = true;
      this._oldEnterGame.filters = null;
    }
    this._boyShine = ComponentFactory.Instance.creat("asset.chociefigure.selectBoyShine");
    this._girlShine = ComponentFactory.Instance.creat("asset.chociefigure.selectGirlShine");
    this._boyShine.mouseChildren = this._boyShine.mouseEnabled = this._girlShine.mouseChildren = this._girlShine.mouseEnabled = false;
    this.addChild(this._boyShine);
    this.addChild(this._girlShine);
    this._boyShine.visible = this._girlShine.visible = false;
    if (this._sex == RegisterState.Boy) {
      this._buttonBoy.enable = false;
      this._buttonGirl.enable = true;
      this._boyShine.visible = true;
      this._movie.movie.gotoAndPlay("boyState");
    }
    else if (this._sex == RegisterState.Girl) {
      this._movie.movie.gotoAndPlay("girlState");
      this._buttonBoy.enable = true;
      this._buttonGirl.enable = false;
      this._girlShine.visible = true;
    }
    this._sound = ComponentFactory.Instance.creat("asset.choicefigure.click");
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    this._newEnterGame.removeEventListener(MouseEvent.CLICK, $m(this, "newenterGame"));
    this._oldEnterGame.removeEventListener(MouseEvent.CLICK, $m(this, "oldenterGame"));
    this._clearBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clearTxt"));
    this._buttonBoy.removeEventListener(MouseEvent.CLICK, $m(this, "chageSex"));
    this._buttonGirl.removeEventListener(MouseEvent.CLICK, $m(this, "chageSex"));
    this._inputNickName.removeEventListener(Event.CHANGE, $m(this, "__onTextChange"));
    this._inputNickName.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this._inputNickName.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
  }

  set niccknameAvailable(val: boolean) {
    this._availableName = val;
    if (this._availableName) {
      this._nicknameState.defaultTextFormat = this._avialabledFormat;
      this._nicknameState.setTextFormat(this._avialabledFormat, 0, this._nicknameState.length);
      this._nicknameStateImg.visible = true;
      this._inputBg.setFrame(1);
      this._inputNickName.setTextFormat(this._inputValidTF);
    }
    else {
      this._inputNickName.setTextFormat(this._inputInvalidTF);
      this._nicknameState.defaultTextFormat = this._unavialabledFormat;
      this._nicknameState.setTextFormat(this._unavialabledFormat, 0, this._nicknameState.length);
      this._inputBg.setFrame(2);
      this._nicknameStateImg.visible = false;
    }
  }

  get nicknameAvailable(): boolean {
    return this._availableName;
  }

  get chknameMsg(): string {
    return this._nicknameState.text;
  }

  set chknameMsg(val: string) {
    this._nicknameState.text = val;
    if (this._nicknameState.numLines > 1) {
      this._nicknameState.height = 18 * this._nicknameState.numLines;
      this._nicknameState.y = 492;
    }
    else if (this._nicknameState.numLines == 1) {
      this._nicknameState.height = 18;
      this._nicknameState.y = 500;
    }
  }

  setFocus(): void {
    this.__focusOut(null);
    StageReferance.stage.focus = null;
  }

}
$class(RegisterView, "register.view.RegisterView", {
  implements: [Disposeable],
  fields(this: RegisterView) {
    this._availableName ??= false;
    this._background ??= null;
    this._buttonBoy ??= null;
    this._buttonDisenableFilters ??= null;
    this._newEnterGame ??= null;
    this._oldEnterGame ??= null;
    this._buttonGirl ??= null;
    this._inputNickName ??= null;
    this._inputValidTF ??= null;
    this._inputInvalidTF ??= null;
    this._movie ??= null;
    this._nickname ??= null;
    this._nicknameState ??= null;
    this._nicknameStateImg ??= null;
    this._clearBtn ??= null;
    this._nicknameDescription ??= null;
    this._sex = false;
    this._unavialabledFormat ??= null;
    this._pleseInputFormat ??= null;
    this._avialabledFormat ??= null;
    this._defaultNicknameMsg ??= null;
    this._defaultNicknameField ??= null;
    this._inputBg ??= null;
    this._boyShine ??= null;
    this._girlShine ??= null;
    this._sound ??= null;
  },
  describe: "a:nickname:String:readonly;a:sex:Boolean:readwrite;a:niccknameAvailable:Boolean:writeonly;a:nicknameAvailable:Boolean:readonly;a:chknameMsg:String:readwrite",
});
