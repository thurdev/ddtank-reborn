// Gerado de `fightLib/view/LessonsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LessonButton } from "./LessonButton";
import { LevelButton } from "./LevelButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LessonType } from "../LessonType";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { FightLibInfo } from "../../ddt/data/fightLib/FightLibInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { FightLibGuideScripit } from "../script/FightLibGuideScripit";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FightLibAwardView } from "./FightLibAwardView";
import type { Event } from "@ddt/flash/events/Event";

export class LessonsView extends Sprite {
  declare _background: Bitmap;
  declare _measureButton: LessonButton;
  declare _twentyButton: LessonButton;
  declare _sixtyFiveButton: LessonButton;
  declare _highThrowButton: LessonButton;
  declare _highGapButton: LessonButton;
  declare _lassButton: LessonButton;
  declare _levelGroup: SelectedButtonGroup;
  declare _lowButton: LevelButton;
  declare _mediumButton: LevelButton;
  declare _highButton: LevelButton;
  declare _startButton: MovieClip;
  declare _cancelButton: MovieClip;
  declare _lessonType: number;
  declare _selectedLesson: LessonButton;
  declare _selectedLevel: LevelButton;
  declare _lessonButtons: LessonButton[];
  declare _levelButtons: LevelButton[];
  declare _sencondType: number;
  declare _guildMovie: MovieClip;
  declare _awardView: FightLibAwardView;

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
    this.updateLessonButtonState();
    this.updateLevelButtonState();
  }

  configUI(): void {
    this._background = ComponentFactory.Instance.creatBitmap("fightLib.lesson.background");
    this.addChild(this._background);
    this._measureButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.MeasureButton");
    this._measureButton.type = LessonType.Measure;
    this._lessonButtons.push(this._measureButton);
    this.addChild(this._measureButton);
    this._twentyButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.TwentyButton");
    this._twentyButton.type = LessonType.Twenty;
    this._lessonButtons.push(this._twentyButton);
    this.addChild(this._twentyButton);
    this._sixtyFiveButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.SixtyFiveButton");
    this._sixtyFiveButton.type = LessonType.SixtyFive;
    this._lessonButtons.push(this._sixtyFiveButton);
    this.addChild(this._sixtyFiveButton);
    this._highThrowButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.HighThrowButton");
    this._highThrowButton.type = LessonType.HighThrow;
    this._lessonButtons.push(this._highThrowButton);
    this.addChild(this._highThrowButton);
    this._highGapButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.HighGapButton");
    this._highGapButton.type = LessonType.HighGap;
    this._lessonButtons.push(this._highGapButton);
    this.addChild(this._highGapButton);
    this._lassButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lesson.LassButton");
    this.addChild(this._lassButton);
    this._lowButton = ComponentFactory.Instance.creatCustomObject("fightLib.lesson.LowButton");
    this.addChild(this._lowButton);
    this._mediumButton = ComponentFactory.Instance.creatCustomObject("fightLib.lesson.MediumButton");
    this.addChild(this._mediumButton);
    this._highButton = ComponentFactory.Instance.creatCustomObject("fightLib.lesson.HighButton");
    this.addChild(this._highButton);
    this._levelButtons.push(this._lowButton);
    this._levelButtons.push(this._mediumButton);
    this._levelButtons.push(this._highButton);
    this._startButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lessons.StartButton");
    this.addChild(this._startButton);
    this._cancelButton = ComponentFactory.Instance.creatCustomObject("fightLib.Lessons.CancelButton");
    this.addChild(this._cancelButton);
    this._awardView = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibAwardView");
    this.addChild(this._awardView);
    this._guildMovie = ComponentFactory.Instance.creatCustomObject("fightLib.Lessons.GuildMovie");
    this.addChild(this._guildMovie);
    this.updateLessonButtonState();
    this.updateLevelButtonState();
  }

  updateLast(): void {
    this.unSelectedAllLesson();
    this.unselectedAllLevel();
    if (FightLibManager.Instance.lastInfo != null) {
      switch (FightLibManager.Instance.lastInfo.id) {
        case LessonType.Measure:
          this.selectedLesson = this._measureButton;
          break;
        case LessonType.Twenty:
          this.selectedLesson = this._twentyButton;
          break;
        case LessonType.SixtyFive:
          this.selectedLesson = this._sixtyFiveButton;
          break;
        case LessonType.HighThrow:
          this.selectedLesson = this._highThrowButton;
          break;
        case LessonType.HighGap:
          this.selectedLesson = this._highGapButton;
          break;
        default:
          return;
      }
      switch (FightLibManager.Instance.lastInfo.difficulty) {
        case FightLibInfo.EASY:
          this.selectedLevel = this._lowButton;
          break;
        case FightLibInfo.NORMAL:
          this.selectedLevel = this._mediumButton;
          break;
        case FightLibInfo.DIFFICULT:
          this.selectedLevel = this._highButton;
          break;
        default:
          return;
      }
      this.updateModel();
      this.updateModelII();
      this.updateLevelButtonState();
      this.updateAward();
      return;
    }
  }

  updateSencondType(): void {
    if (FightLibManager.Instance.currentInfo && (FightLibManager.Instance.currentInfo.id == LessonType.Twenty || FightLibManager.Instance.currentInfo.id == LessonType.SixtyFive || FightLibManager.Instance.currentInfo.id == LessonType.HighThrow)) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._sencondType = 6;
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._sencondType = 5;
      }
      else {
        this._sencondType = 3;
      }
    }
    else if (FightLibManager.Instance.currentInfo && FightLibManager.Instance.currentInfo.id == LessonType.HighGap) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._sencondType = 5;
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._sencondType = 4;
      }
      else {
        this._sencondType = 3;
      }
    }
  }

  updateLessonButtonState(): void {
    if (FightLibManager.Instance.getFightLibInfoByID(LessonType.Measure)) {
      this._measureButton.enabled = FightLibManager.Instance.getFightLibInfoByID(LessonType.Measure).InfoCanPlay;
    }
    else {
      this._measureButton.enabled = false;
    }
    if (FightLibManager.Instance.getFightLibInfoByID(LessonType.Twenty)) {
      this._twentyButton.enabled = FightLibManager.Instance.getFightLibInfoByID(LessonType.Twenty).InfoCanPlay;
    }
    else {
      this._twentyButton.enabled = false;
    }
    if (FightLibManager.Instance.getFightLibInfoByID(LessonType.SixtyFive)) {
      this._sixtyFiveButton.enabled = FightLibManager.Instance.getFightLibInfoByID(LessonType.SixtyFive).InfoCanPlay;
    }
    else {
      this._sixtyFiveButton.enabled = false;
    }
    if (FightLibManager.Instance.getFightLibInfoByID(LessonType.HighThrow)) {
      this._highThrowButton.enabled = FightLibManager.Instance.getFightLibInfoByID(LessonType.HighThrow).InfoCanPlay;
    }
    else {
      this._highThrowButton.enabled = false;
    }
    if (FightLibManager.Instance.getFightLibInfoByID(LessonType.HighGap)) {
      this._highGapButton.enabled = FightLibManager.Instance.getFightLibInfoByID(LessonType.HighGap).InfoCanPlay;
    }
    else {
      this._highGapButton.enabled = false;
    }
  }

  updateLevelButtonState(): void {
    if (FightLibManager.Instance.currentInfo != null) {
      this._lowButton.enable = FightLibManager.Instance.currentInfo.easyCanPlay;
      this._mediumButton.enable = FightLibManager.Instance.currentInfo.normalCanPlay;
      this._highButton.enable = FightLibManager.Instance.currentInfo.difficultCanPlay;
    }
    else {
      this._lowButton.enable = this._mediumButton.enable = this._highButton.enable = false;
    }
  }

  updateAward(): void {
    if (FightLibManager.Instance.currentInfo != null && FightLibManager.Instance.currentInfo.difficulty > -1) {
      this._awardView.visible = true;
      this._awardView.setGiftAndExpNum(FightLibManager.Instance.currentInfo.getAwardGiftsNum(), FightLibManager.Instance.currentInfo.getAwardEXPNum(), FightLibManager.Instance.currentInfo.getAwardMedal());
      this._awardView.setAwardItems(FightLibManager.Instance.currentInfo.getAwardItems());
      this._awardView.geted = false;
      this.updateAwardGainedState();
    }
    else {
      this._awardView.visible = false;
    }
  }

  updateAwardGainedState(): void {
    if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
      if (FightLibManager.Instance.currentInfo.easyAwardGained) {
        this._awardView.geted = true;
      }
    }
    else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
      if (FightLibManager.Instance.currentInfo.normalAwardGained) {
        this._awardView.geted = true;
      }
    }
    else if (FightLibManager.Instance.currentInfo.difficultAwardGained) {
      this._awardView.geted = true;
    }
  }

  addEvent(): void {
    this._measureButton.addEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._twentyButton.addEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._sixtyFiveButton.addEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._highThrowButton.addEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._highGapButton.addEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._startButton.addEventListener(MouseEvent.CLICK, $m(this, "__start"));
    this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this._lowButton.addEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    this._mediumButton.addEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    this._highButton.addEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__update"));
    FightLibManager.Instance.addEventListener(FightLibManager.GAINAWARD, $m(this, "__gainAward"));
  }

  __gainAward(param1: Event): void {
  }

  __update(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("fightLibMission")) {
      this.updateLessonButtonState();
      this.updateLevelButtonState();
      this.updateAward();
    }
  }

  removeEvent(): void {
    this._measureButton.removeEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._twentyButton.removeEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._sixtyFiveButton.removeEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._highThrowButton.removeEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._highGapButton.removeEventListener(LessonButton.SelectedLesson, $m(this, "__selectLesson"));
    this._startButton.removeEventListener(MouseEvent.CLICK, $m(this, "__start"));
    this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this._lowButton.removeEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    this._mediumButton.removeEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    this._highButton.removeEventListener(MouseEvent.CLICK, $m(this, "__levelClick"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__update"));
    FightLibManager.Instance.removeEventListener(FightLibManager.GAINAWARD, $m(this, "__gainAward"));
  }

  __levelClick(param1: MouseEvent): void {
    var _loc2_: LevelButton = null;
    var _loc3_: LessonButton = null;
    SoundManager.instance.play("008");
    if (FightLibManager.Instance.currentInfo == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.fightLib.ChooseFightLibTypeView.selectFightLibInfo"));
      for (_loc3_ of $each(this._lessonButtons)) {
        _loc3_.shine = _loc3_.enabled == true;
      }
      return;
    }
    for (_loc2_ of $each(this._levelButtons)) {
      if (_loc2_.enable) {
        _loc2_.shine = false;
      }
    }
    this.unselectedAllLevel();
    this.selectedLevel = $as(param1.currentTarget, LevelButton);
    this.updateModelII();
    this.updateAward();
    this.updateSencondType();
    GameInSocketOut.sendGameRoomSetUp(FightLibManager.Instance.currentInfo.id, 5, false, "", "", this._sencondType, FightLibManager.Instance.currentInfo.difficulty, 0, false, 0);
    if (param1.currentTarget == this._lowButton && FightLibManager.Instance.script && $is(FightLibManager.Instance.script, FightLibGuideScripit)) {
      FightLibManager.Instance.script.continueScript();
      FightLibManager.Instance.script.dispose();
      FightLibManager.Instance.script = null;
    }
  }

  updateModelII(): void {
    if (this._lowButton.selected) {
      FightLibManager.Instance.currentInfo.difficulty = FightLibInfo.EASY;
    }
    else if (this._mediumButton.selected) {
      FightLibManager.Instance.currentInfo.difficulty = FightLibInfo.NORMAL;
    }
    else if (this._highButton.selected) {
      FightLibManager.Instance.currentInfo.difficulty = FightLibInfo.DIFFICULT;
    }
  }

  __selectLesson(param1: Event): void {
    var _loc4_: LessonButton = null;
    var _loc5_: LevelButton = null;
    var _loc2_: LessonButton = $as(param1.currentTarget, LessonButton);
    var _loc3_: number = _loc2_.type;
    SoundManager.instance.play("008");
    if (this._selectedLesson && this._selectedLesson.type == _loc3_) {
      return;
    }
    for (_loc4_ of $each(this._lessonButtons)) {
      if (_loc4_.enabled) {
        _loc4_.shine = false;
      }
    }
    for (_loc5_ of $each(this._levelButtons)) {
      if (_loc5_.enable) {
        _loc5_.shine = false;
      }
    }
    this.unSelectedAllLesson();
    this.unselectedAllLevel();
    this.selectedLesson = _loc2_;
    this.updateModel();
    this.updateLevelButtonState();
    if (_loc3_ == LessonType.Measure && FightLibManager.Instance.script && $is(FightLibManager.Instance.script, FightLibGuideScripit)) {
      FightLibManager.Instance.script.continueScript();
    }
  }

  unSelectedAllLesson(): void {
    var _loc1_: LessonButton = null;
    for (_loc1_ of $each(this._lessonButtons)) {
      _loc1_.selected = false;
    }
  }

  unselectedAllLevel(): void {
    this._lowButton.selected = this._mediumButton.selected = this._highButton.selected = false;
  }

  updateModel(): void {
    FightLibManager.Instance.currentInfoID = this.selectedLesson.type;
    FightLibManager.Instance.currentInfo.difficulty = -1;
    this.updateAward();
  }

  __start(param1: MouseEvent): void {
    var _loc2_: LessonButton = null;
    var _loc3_: LevelButton = null;
    SoundManager.instance.play("008");
    if (FightLibManager.Instance.currentInfo == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.fightLib.ChooseFightLibTypeView.selectFightLibInfo"));
      for (_loc2_ of $each(this._lessonButtons)) {
        _loc2_.shine = _loc2_.enabled == true;
      }
      return;
    }
    if (FightLibManager.Instance.currentInfo.difficulty < 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.fightLib.ChooseFightLibTypeView.selectDifficulty"));
      for (_loc3_ of $each(this._levelButtons)) {
        _loc3_.shine = _loc3_.enable == true;
      }
      return;
    }
    if (PlayerManager.Instance.Self.WeaponID <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      return;
    }
    this._startButton.visible = false;
    this._cancelButton.visible = true;
    GameInSocketOut.sendGameStart();
  }

  __cancel(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameInSocketOut.sendCancelWait();
    this._cancelButton.visible = false;
    this._startButton.visible = true;
  }

  hideShine(): void {
    var _loc1_: LessonButton = null;
    var _loc2_: LevelButton = null;
    for (_loc1_ of $each(this._lessonButtons)) {
      if (_loc1_.enabled) {
        _loc1_.shine = false;
      }
    }
    for (_loc2_ of $each(this._levelButtons)) {
      if (_loc2_.enable) {
        _loc2_.shine = false;
      }
    }
  }

  showShine(param1: number): void {
    param1 |= 0;
    var _loc2_: LessonButton = null;
    var _loc3_: LevelButton = null;
    if (param1 == 1) {
      for (_loc2_ of $each(this._lessonButtons)) {
        if (_loc2_.enabled) {
          _loc2_.shine = true;
        }
      }
    }
    else if (param1 == 2) {
      for (_loc3_ of $each(this._levelButtons)) {
        if (_loc3_.enable) {
          _loc3_.shine = true;
        }
      }
    }
  }

  getGuild(): MovieClip {
    return this._guildMovie;
  }

  dispose(): void {
    this.removeEvent();
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
      this._background = null;
    }
    if (this._awardView) {
      ObjectUtils.disposeObject(this._awardView);
      this._awardView = null;
    }
    if (this._cancelButton) {
      ObjectUtils.disposeObject(this._cancelButton);
      this._cancelButton = null;
    }
    if (this._guildMovie) {
      ObjectUtils.disposeObject(this._guildMovie);
      this._guildMovie = null;
    }
    if (this._highButton) {
      ObjectUtils.disposeObject(this._highButton);
      this._highButton = null;
    }
    if (this._highGapButton) {
      ObjectUtils.disposeObject(this._highGapButton);
      this._highGapButton = null;
    }
    if (this._highThrowButton) {
      ObjectUtils.disposeObject(this._highThrowButton);
      this._highThrowButton = null;
    }
    if (this._lassButton) {
      ObjectUtils.disposeObject(this._lassButton);
      this._lassButton = null;
    }
    if (this._lowButton) {
      ObjectUtils.disposeObject(this._lowButton);
      this._lowButton = null;
    }
    if (this._measureButton) {
      ObjectUtils.disposeObject(this._measureButton);
      this._measureButton = null;
    }
    if (this._mediumButton) {
      ObjectUtils.disposeObject(this._mediumButton);
      this._mediumButton = null;
    }
    if (this._sixtyFiveButton) {
      ObjectUtils.disposeObject(this._sixtyFiveButton);
      this._sixtyFiveButton = null;
    }
    if (this._startButton) {
      ObjectUtils.disposeObject(this._startButton);
      this._startButton = null;
    }
    if (this._twentyButton) {
      ObjectUtils.disposeObject(this._twentyButton);
      this._twentyButton = null;
    }
    this._selectedLesson = null;
    this._selectedLevel = null;
  }

  set selectedLesson(param1: LessonButton) {
    var _loc2_: LessonButton = this._selectedLesson;
    this._selectedLesson = param1;
    this._selectedLesson.selected = true;
    if (_loc2_ && _loc2_ != this._selectedLesson) {
      _loc2_.selected = false;
    }
  }

  get selectedLesson(): LessonButton {
    return this._selectedLesson;
  }

  set selectedLevel(param1: LevelButton) {
    var _loc2_: LevelButton = this._selectedLevel;
    this._selectedLevel = param1;
    this._selectedLevel.selected = true;
    if (_loc2_ && _loc2_ != this._selectedLevel) {
      _loc2_.selected = false;
    }
  }

  get selectedLevel(): LevelButton {
    return this._selectedLevel;
  }

}
$class(LessonsView, "fightLib.view.LessonsView", {
  implements: [Disposeable],
  fields(this: LessonsView) {
    this._background ??= null;
    this._measureButton ??= null;
    this._twentyButton ??= null;
    this._sixtyFiveButton ??= null;
    this._highThrowButton ??= null;
    this._highGapButton ??= null;
    this._lassButton ??= null;
    this._levelGroup ??= null;
    this._lowButton ??= null;
    this._mediumButton ??= null;
    this._highButton ??= null;
    this._startButton ??= null;
    this._cancelButton ??= null;
    this._lessonType ??= 0;
    this._selectedLesson ??= null;
    this._selectedLevel ??= null;
    this._lessonButtons ??= null;
    this._levelButtons ??= null;
    this._sencondType = 3;
    this._guildMovie ??= null;
    this._awardView ??= null;
    this._lessonButtons = [];
    this._levelButtons = [];
  },
  describe: "a:selectedLesson:fightLib.view::LessonButton:readwrite;a:selectedLevel:fightLib.view::LevelButton:readwrite",
});
