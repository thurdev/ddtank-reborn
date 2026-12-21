// Gerado de `cardSystem/view/UpGradeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { CardCell } from "../elements/CardCell";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { CardInfo } from "../data/CardInfo";
import { SetsUpgradeRuleInfo } from "../data/SetsUpgradeRuleInfo";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { EquipType } from "../../ddt/data/EquipType";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CardControl } from "../CardControl";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class UpGradeFrame extends Frame {
  declare _BG: Bitmap;
  declare _card: CardCell;
  declare _cardNumBG: Bitmap;
  declare _progressBar: MovieClip;
  declare _progressBarMask: Sprite;
  declare _upGradeBtn: TextButton;
  declare _cardInfo: CardInfo;
  declare _helpBtn: BaseButton;
  declare _leftCardNumText: FilterFrameText;
  declare _progressText: FilterFrameText;
  declare _ruleText: FilterFrameText;
  declare _progressMoive: MovieClip;
  declare _upgradeRuleArr: SetsUpgradeRuleInfo[];
  declare _levelBmp: Bitmap;
  declare _level: FilterFrameText;
  declare _helpFrame: Frame;
  declare _okBtn: TextButton;
  declare _content: Bitmap;
  declare _ruleInfo: SetsUpgradeRuleInfo;
  declare _lastGP: number;
  declare _lastLevel: number;
  declare upgradeMovie: MovieClip;
  declare _soundControl: SoundTransform;

  static readonly PROGRESS_HEIGHT: number = 29;
  static readonly PROGRESS_WIDTH: number = 158;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.cardSystem.UpGradeFrame.title");
    this._BG = ComponentFactory.Instance.creatBitmap("asset.upgradeFrame.bg");
    this._card = new CardCell(ComponentFactory.Instance.creatBitmap("asset.upgradeFrame.cardBG"));
    this._card.setContentSize(120, 175);
    this._card.starVisible = false;
    PositionUtils.setPos(this._card, "upgradeFrame.cellPos");
    this._cardNumBG = ComponentFactory.Instance.creatBitmap("asset.upgradeFrame.cardNum");
    this._progressBar = $as(ClassUtils.CreatInstance("asset.upgradeFrame.progressBG"), MovieClip);
    PositionUtils.setPos(this._progressBar, "upgradeFrame.progressPos");
    this._progressBarMask = new Sprite();
    this._progressBarMask.graphics.beginFill(16777215, 1);
    this._progressBarMask.graphics.drawRect(0, 0, UpGradeFrame.PROGRESS_WIDTH, UpGradeFrame.PROGRESS_HEIGHT);
    this._progressBarMask.graphics.endFill();
    PositionUtils.setPos(this._progressBarMask, "upgradeFrame.progressMaskPos");
    this._progressBar.mask = this._progressBarMask;
    this._upGradeBtn = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.button");
    this._upGradeBtn.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.okLabel");
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.helpBtn");
    this._leftCardNumText = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.leftNum");
    this._progressText = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.progeressTxt");
    this._ruleText = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.ruleTxt");
    this._progressMoive = $as(ClassUtils.CreatInstance("asset.upgradeFrame.progressBarfalsh"), MovieClip);
    PositionUtils.setPos(this._progressMoive, "upgradeFrame.progressMoivePos");
    this._levelBmp = ComponentFactory.Instance.creatBitmap("asset.upgradeFrame.level");
    this._level = ComponentFactory.Instance.creatComponentByStylename("cardSystem.level.big");
    PositionUtils.setPos(this._level, "cardSystem.upgrade.level.pos");
    this.addToContent(this._BG);
    this.addToContent(this._card);
    this.addToContent(this._cardNumBG);
    this.addToContent(this._progressBar);
    this.addToContent(this._progressBarMask);
    this.addToContent(this._upGradeBtn);
    this.addToContent(this._helpBtn);
    this.addToContent(this._leftCardNumText);
    this.addToContent(this._progressText);
    this.addToContent(this._ruleText);
    this.addToContent(this._progressMoive);
    this.addToContent(this._levelBmp);
    this.addToContent(this._level);
    this._progressMoive.visible = false;
    this._progressBar["arrow"].visible = false;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._upGradeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__upGradeHandler"));
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upDateHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    this._progressMoive.addEventListener(Event.COMPLETE, $m(this, "__progressPlayOver"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._upGradeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__upGradeHandler"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upDateHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    this._progressMoive.removeEventListener(Event.COMPLETE, $m(this, "__progressPlayOver"));
  }

  __progressPlayOver(param1: Event): void {
    this._progressMoive.visible = false;
  }

  __helpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._helpFrame == null) {
      this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.helpFrame");
      this._okBtn = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.helpFrame.OK");
      this._content = ComponentFactory.Instance.creatBitmap("asset.upgradeFrame.content");
      this._okBtn.text = LanguageMgr.GetTranslation("ok");
      this._helpFrame.titleText = LanguageMgr.GetTranslation("ddt.cardSystem.upgrade.explain");
      this._helpFrame.addToContent(this._okBtn);
      this._helpFrame.addToContent(this._content);
      this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
    }
    LayerManager.Instance.addToLayer(this._helpFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __helpFrameRespose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.disposeHelpFrame();
    }
  }

  disposeHelpFrame(): void {
    this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
    this._helpFrame.dispose();
    this._okBtn = null;
    this._content = null;
    this._helpFrame = null;
  }

  __closeHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.disposeHelpFrame();
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __upDateHandler(param1: DictionaryEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    if (_loc2_.TemplateID != this._cardInfo.TemplateID) {
      return;
    }
    if (_loc2_.CardGP - this._lastGP == 0) {
      return;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.upgradeFrame.upSuccess", _loc2_.CardGP - this._lastGP), 0, true);
    this.cardInfo = _loc2_;
    this._progressMoive.visible = true;
    this._progressMoive.gotoAndPlay(1);
    this._progressBar.gotoAndPlay(1);
    this._progressBar["arrow"].visible = true;
  }

  __upGradeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._cardInfo.Count < this._ruleInfo.UpdateCardCount) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.UpGradeFrame.moreCards"));
      return;
    }
    if (this._cardInfo.Level >= EquipType.CardMaxLv) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.upgradeFrame.isMaxLevel"));
      return;
    }
    SocketManager.Instance.out.sendUpGradeCard(this._cardInfo.Place);
  }

  set cardInfo(param1: CardInfo) {
    this._cardInfo = param1;
    this._upgradeRuleArr = CardControl.Instance.model.upgradeRuleVec;
    var _loc2_: number = 0;
    while (_loc2_ < this._upgradeRuleArr.length) {
      if (($as(this._upgradeRuleArr[_loc2_], SetsUpgradeRuleInfo)).Level == param1.Level + 1) {
        this._ruleInfo = this._upgradeRuleArr[_loc2_];
        break;
      }
      _loc2_++;
    }
    this.upView();
  }

  upView(): void {
    this._level.text = this._cardInfo.Level < 10 ? "0" + this._cardInfo.Level : this._cardInfo.Level.toString();
    if (this._lastLevel != -1 && this._lastLevel + 1 == this._cardInfo.Level) {
      if (this.upgradeMovie == null) {
        this.upgradeMovie = $as(ClassUtils.CreatInstance("asset.upgradeFrame.upSuccess.movie"), MovieClip);
        LayerManager.Instance.addToLayer(this.upgradeMovie, LayerManager.STAGE_TOP_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
        this._soundControl = new SoundTransform();
        if (SoundManager.instance.allowSound) {
          this._soundControl.volume = 1;
        }
        else {
          this._soundControl.volume = 0;
        }
        this.upgradeMovie.soundTransform = this._soundControl;
        this.upgradeMovie.addEventListener(Event.COMPLETE, $m(this, "__playOver"));
        this._upGradeBtn.enable = false;
      }
      PositionUtils.setPos(this.upgradeMovie, "upgradeFrame.upSuccessMoivePos");
    }
    this._card.cardInfo = this._cardInfo;
    this._leftCardNumText.htmlText = LanguageMgr.GetTranslation("ddt.cardSystem.upgradeFrame.ownCardNum", this._cardInfo.Count);
    if (this._cardInfo.Level == 0) {
      this._progressText.text = this._cardInfo.CardGP + "/" + this._ruleInfo.Exp;
      this._progressBarMask.width = UpGradeFrame.PROGRESS_WIDTH * this._cardInfo.CardGP / this._ruleInfo.Exp;
    }
    else if (this._cardInfo.Level < EquipType.CardMaxLv) {
      this._progressText.text = String(this._cardInfo.CardGP - this._upgradeRuleArr[this._cardInfo.Level - 1].Exp) + "/" + String(this._ruleInfo.Exp - this._upgradeRuleArr[this._cardInfo.Level - 1].Exp);
      this._progressBarMask.width = UpGradeFrame.PROGRESS_WIDTH * (this._cardInfo.CardGP - this._upgradeRuleArr[this._cardInfo.Level - 1].Exp) / (this._upgradeRuleArr[this._cardInfo.Level].Exp - this._upgradeRuleArr[this._cardInfo.Level - 1].Exp);
    }
    else {
      this._progressText.visible = false;
      this._progressBarMask.width = 0;
    }
    this._ruleText.htmlText = LanguageMgr.GetTranslation("ddt.cardSystem.upgradeFrame.rule", this._ruleInfo.Level > EquipType.CardMaxLv ? EquipType.CardMaxLv : this._ruleInfo.Level, this._ruleInfo.UpdateCardCount, this._ruleInfo.MinExp, this._ruleInfo.MaxExp);
    this._lastGP = this._cardInfo.CardGP;
    this._lastLevel = this._cardInfo.Level;
  }

  __playOver(param1: Event): void {
    this.upgradeMovie.removeEventListener(Event.COMPLETE, $m(this, "__playOver"));
    this._soundControl.volume = 0;
    this.upgradeMovie.soundTransform = this._soundControl;
    this._soundControl = null;
    if (this.upgradeMovie) {
      ObjectUtils.disposeObject(this.upgradeMovie);
    }
    this.upgradeMovie = null;
    this._upGradeBtn.enable = true;
  }

  dispose(): void {
    if (this.upgradeMovie) {
      this.upgradeMovie.removeEventListener(Event.COMPLETE, $m(this, "__playOver"));
      ObjectUtils.disposeObject(this.upgradeMovie);
    }
    this.removeEvent();
    super.dispose();
    this._cardInfo = null;
    this._upgradeRuleArr = null;
    this._upGradeBtn = null;
    this.upgradeMovie = null;
    this._BG = null;
    this._card = null;
    this._cardNumBG = null;
    this._progressBar = null;
    this._upGradeBtn = null;
    this._helpBtn = null;
    this._leftCardNumText = null;
    this._progressText = null;
    this._ruleText = null;
    this._progressMoive = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(UpGradeFrame, "cardSystem.view.UpGradeFrame", {
  fields(this: UpGradeFrame) {
    this._BG ??= null;
    this._card ??= null;
    this._cardNumBG ??= null;
    this._progressBar ??= null;
    this._progressBarMask ??= null;
    this._upGradeBtn ??= null;
    this._cardInfo ??= null;
    this._helpBtn ??= null;
    this._leftCardNumText ??= null;
    this._progressText ??= null;
    this._ruleText ??= null;
    this._progressMoive ??= null;
    this._upgradeRuleArr ??= null;
    this._levelBmp ??= null;
    this._level ??= null;
    this._helpFrame ??= null;
    this._okBtn ??= null;
    this._content ??= null;
    this._ruleInfo ??= null;
    this._lastGP = -1;
    this._lastLevel = -1;
    this.upgradeMovie ??= null;
    this._soundControl ??= null;
  },
  describe: "a:cardInfo:cardSystem.data::CardInfo:writeonly",
});
