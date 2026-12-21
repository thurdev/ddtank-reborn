// Gerado de `game/objects/GamePlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre, int } from "@ddt/flash/as3";
import { GameTurnedLiving } from "./GameTurnedLiving";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { DailyLeagueLevel } from "../../ddt/view/common/DailyLeagueLevel";
import { FaceContainer } from "../../ddt/view/FaceContainer";
import { Point } from "@ddt/flash/geom/Point";
import { ExpMovie } from "../../ddt/view/ExpMovie";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";
import { GamePetMovie } from "./GamePetMovie";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { TombView } from "./TombView";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Player } from "../model/Player";
import { Event } from "@ddt/flash/events/Event";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { RoomManager } from "../../room/RoomManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../GameManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { NewTitleManager } from "../../newTitle/NewTitleManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ChatEvent } from "../../ddt/view/chat/ChatEvent";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LocalPlayer } from "../model/LocalPlayer";
import { SelfSkipAction } from "../actions/SelfSkipAction";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SkillType } from "./SkillType";
import { AnimationLevel } from "../animations/AnimationLevel";
import { BaseSetCenterAnimation } from "../animations/BaseSetCenterAnimation";
import { RevertAction } from "../actions/SkillActions/RevertAction";
import { ResolveHurtAction } from "../actions/SkillActions/ResolveHurtAction";
import { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { RoomInfo } from "../../room/model/RoomInfo";
import { PlayerWalkAction } from "../actions/PlayerWalkAction";
import { PlayerFallingAction } from "../actions/PlayerFallingAction";
import { GameEvent } from "../../ddt/events/GameEvent";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { Helpers } from "../../ddt/utils/Helpers";
import { setTimeout } from "@ddt/flash/utils/functions";
import { PlayerAction } from "../../ddt/command/PlayerAction";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { StringObject } from "../../road7th/data/StringObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GameInfo } from "../model/GameInfo";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import type { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { FightBuffInfo } from "../../ddt/data/FightBuffInfo";
import type { Living } from "../model/Living";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Map } from "../../phy/maps/Map";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_GameLocalPlayer from "./GameLocalPlayer";
let GameLocalPlayer!: typeof $lazy_GameLocalPlayer.GameLocalPlayer; type GameLocalPlayer = $lazy_GameLocalPlayer.GameLocalPlayer;
$late(() => { GameLocalPlayer = $cls("game.objects.GameLocalPlayer"); });
import type * as $lazy_PrepareShootAction from "../actions/PrepareShootAction";
let PrepareShootAction!: typeof $lazy_PrepareShootAction.PrepareShootAction; type PrepareShootAction = $lazy_PrepareShootAction.PrepareShootAction;
$late(() => { PrepareShootAction = $cls("game.actions.PrepareShootAction"); });
import type * as $lazy_ShootBombAction from "../actions/ShootBombAction";
let ShootBombAction!: typeof $lazy_ShootBombAction.ShootBombAction; type ShootBombAction = $lazy_ShootBombAction.ShootBombAction;
$late(() => { ShootBombAction = $cls("game.actions.ShootBombAction"); });
import type * as $lazy_PlayerBeatAction from "../actions/PlayerBeatAction";
let PlayerBeatAction!: typeof $lazy_PlayerBeatAction.PlayerBeatAction; type PlayerBeatAction = $lazy_PlayerBeatAction.PlayerBeatAction;
$late(() => { PlayerBeatAction = $cls("game.actions.PlayerBeatAction"); });
import type * as $lazy_GhostMoveAction from "../actions/GhostMoveAction";
let GhostMoveAction!: typeof $lazy_GhostMoveAction.GhostMoveAction; type GhostMoveAction = $lazy_GhostMoveAction.GhostMoveAction;
$late(() => { GhostMoveAction = $cls("game.actions.GhostMoveAction"); });

export class GamePlayer extends GameTurnedLiving {
  declare _player: Sprite;
  declare _attackPlayerCite: MovieClip;
  declare _levelIcon: LevelIcon;
  declare _leagueRank: DailyLeagueLevel;
  declare _consortiaName: FilterFrameText;
  declare _facecontainer: FaceContainer;
  declare _ballpos$GamePlayer: Point;
  declare _expView: ExpMovie;
  declare _resolveHurtMovie: MovieClipWrapper;
  declare _currentPetSkill: PetSkillTemplateInfo;
  declare _petMovie: GamePetMovie;
  declare UsedPetSkill: DictionaryData;
  declare _danderFire: MovieClip;
  declare isShootPrepared: boolean;
  declare _character: ShowCharacter;
  declare _body: GameCharacter;
  declare _weaponMovie: MovieClip;
  declare _currentWeaponMovie: MovieClip;
  declare _currentWeaponMovieAction: string;
  declare _tomb: TombView;
  declare labelMapping: Dictionary;
  declare _newTitle: Bitmap;

  constructor(_arg_1: Player, _arg_2: ShowCharacter, _arg_3: GameCharacter = null) {
    var $pre__character: ShowCharacter = null;
    $pre__character = _arg_2;
    var $pre__body: GameCharacter = null;
    $pre__body = _arg_3;
    super(...$pre(new.target, { "_character": $pre__character, "_body": $pre__body }, [_arg_1]) as [any]);
    this.initBuff();
    this._ballpos$GamePlayer = new Point(30, -20);
    if (_arg_1.currentPet) {
      this._petMovie = new GamePetMovie(_arg_1.currentPet.petInfo, this);
      this._petMovie.addEventListener(GamePetMovie.PlayEffect, $m(this, "__playPlayerEffect"));
    }
  }

  __playPlayerEffect(_arg_1: Event): void {
    if (ModuleLoader.hasDefinition(this._currentPetSkill.EffectClassLink)) {
      this.showEffect(this._currentPetSkill.EffectClassLink);
    }
  }

  get facecontainer(): FaceContainer {
    return this._facecontainer;
  }

  set facecontainer(_arg_1: FaceContainer) {
    this._facecontainer = _arg_1;
  }

  initView(): void {
    var _local_1: GameInfo = null;
    var _local_2: SelfInfo = null;
    var _loc33_: any = null;
    var _loc22_: any = null;
    this.bodyHeight = 55;
    super.initView();
    this._player = new Sprite();
    this._player.y = -3;
    this.addChild(this._player);
    this._nickName.x = -19;
    this._body.x = 0;
    this._body.doAction(this.getAction("stand"));
    this._player.addChild($as(this._body, DisplayObject));
    this._player.mouseChildren = this._player.mouseEnabled = false;
    this._chatballview = new ChatBallPlayer();
    this._attackPlayerCite = $as(ClassUtils.CreatInstance("asset.game.AttackCiteAsset"), MovieClip);
    this._attackPlayerCite.y = -75;
    this._attackPlayerCite.mouseChildren = this._attackPlayerCite.mouseEnabled = false;
    if (this.player.isAttacking && !RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this._attackPlayerCite.gotoAndStop(this._info.team);
      this.removeChild(this._attackPlayerCite);
    }
    if (RoomManager.Instance.current.isLeagueRoom) {
      this._leagueRank = new DailyLeagueLevel();
      this._leagueRank.size = DailyLeagueLevel.SIZE_SMALL;
      this._leagueRank.leagueFirst = this.player.playerInfo.DailyLeagueFirst;
      this._leagueRank.score = int(this.player.playerInfo.DailyLeagueLastScore);
      PositionUtils.setPos(this._leagueRank, "game.gamePlayer.leagueRankPos");
      this.addChild(this._leagueRank);
    }
    else {
      this._levelIcon = new LevelIcon();
      this._levelIcon.setInfo(this.player.playerInfo.Grade, this.player.playerInfo.Repute, this.player.playerInfo.WinCount, this.player.playerInfo.TotalCount, this.player.playerInfo.FightPower, this.player.playerInfo.Offer, true);
      this._levelIcon.setSize(LevelIcon.SIZE_BIG);
      this._levelIcon.x = -52;
      this._levelIcon.y = this._bloodStripBg.y - 5;
      this.addChild(this._levelIcon);
    }
    if (this.player.playerInfo.ConsortiaName || this.player.playerInfo.honor) {
      this._consortiaName = ComponentFactory.Instance.creatComponentByStylename("GameLiving.ConsortiaName");
      this._consortiaName.text = this.player.playerInfo.showDesignation;
      if (this.player.playerInfo.ConsortiaID != 0) {
        _local_1 = GameManager.Instance.Current;
        _local_2 = PlayerManager.Instance.Self;
        if (_local_2.ConsortiaID == 0 || _local_2.ConsortiaID == this.player.playerInfo.ConsortiaID && _local_2.ZoneID == this.player.playerInfo.ZoneID || _local_1 && _local_1.gameMode == 2) {
          this._consortiaName.setFrame(3);
        }
        else {
          this._consortiaName.setFrame(2);
        }
      }
      else {
        this._consortiaName.setFrame(1);
      }
      this._consortiaName.x = this._nickName.x;
      this._consortiaName.y = this._nickName.y + this._nickName.height / 2 + 5;
      this.addChild(this._consortiaName);
    }
    this._expView = new ExpMovie();
    this.addChild(this._expView);
    this._expView.y = -60;
    this._expView.x = -50;
    this._expView.scaleX = this._expView.scaleY = 1.5;
    this._facecontainer = new FaceContainer();
    this.addChild(this._facecontainer);
    this._facecontainer.y = -100;
    this._facecontainer.setNickName(this._nickName.text);
    if (this._body.wing && !this._info.playerInfo.wingHide) {
      this.addWing();
    }
    else {
      this.removeWing();
    }
    this._propArray = new Array();
    this.__dirChanged(null);
    if (PlayerManager.Instance.Self.IsShowNewTitle == true) {
      if (this.player.playerInfo.honor != "" && (StateManager.currentStateType == "fighting" || StateManager.currentStateType == "dungeonRoom")) {
        _loc33_ = NewTitleManager.instance.getTitleByName(this.player.playerInfo.honor);
        if (_loc33_ && _loc33_.Show != "0" && _loc33_.Pic != "0") {
          _loc22_ = LoaderManager.Instance.creatLoader(PathManager.solvePath("image/title/" + _loc33_.Pic + "/icon.png"), 0);
          _loc22_.addEventListener("complete", $m(this, "__onComplete"));
          LoaderManager.Instance.startLoad(_loc22_, true);
        }
      }
    }
  }

  __onComplete(evt: LoaderEvent): void {
    var _loc3_: BaseLoader = evt.loader;
    _loc3_.removeEventListener("complete", $m(this, "__onComplete"));
    var _loc2_: Bitmap = _loc3_.content;
    if (_loc2_ && this.isLiving) {
      this._newTitle = _loc2_;
      this._newTitle.x = -_loc2_.width / 2;
      this._newTitle.y = this._player.y - this._player.height - this._newTitle.height + 20;
      this.addChild(this._newTitle);
      this._facecontainer && this.addChild(this._facecontainer);
    }
  }

  initListener(): void {
    super.initListener();
    this.player.addEventListener(LivingEvent.ADD_STATE, $m(this, "__addState"));
    this.player.addEventListener(LivingEvent.POS_CHANGED, $m(this, "__posChanged"));
    this.player.addEventListener(LivingEvent.USING_ITEM, $m(this, "__usingItem"));
    this.player.addEventListener(LivingEvent.USING_SPECIAL_SKILL, $m(this, "__usingSpecialKill"));
    this.player.addEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__danderChanged"));
    this.player.addEventListener(LivingEvent.PLAYER_MOVETO, $m(this, "__playerMoveTo"));
    this.player.addEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
    this.player.addEventListener(LivingEvent.PET_BEAT, $m(this, "__petBeat"));
    ChatManager.Instance.model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.addEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    this._info.addEventListener(LivingEvent.BOX_PICK, $m(this, "__boxPickHandler"));
  }

  removeListener(): void {
    super.removeListener();
    this.player.removeEventListener(LivingEvent.ADD_STATE, $m(this, "__addState"));
    this.player.removeEventListener(LivingEvent.POS_CHANGED, $m(this, "__posChanged"));
    this.player.removeEventListener(LivingEvent.USING_ITEM, $m(this, "__usingItem"));
    this.player.removeEventListener(LivingEvent.USING_SPECIAL_SKILL, $m(this, "__usingSpecialKill"));
    this.player.removeEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__danderChanged"));
    this.player.removeEventListener(LivingEvent.PLAYER_MOVETO, $m(this, "__playerMoveTo"));
    this.player.removeEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
    this.player.removeEventListener(LivingEvent.PET_BEAT, $m(this, "__petBeat"));
    if (this._weaponMovie) {
      this._weaponMovie.addEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
    }
    ChatManager.Instance.model.removeEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.removeEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    this._info.removeEventListener(LivingEvent.BOX_PICK, $m(this, "__boxPickHandler"));
  }

  __usePetSkill(_arg_1: LivingEvent): void {
    var _local_2: PetSkillTemplateInfo = PetSkillManager.getSkillByID(_arg_1.value);
    if (_local_2 == null) {
      throw new Error("找不到技能，技能ID为：" + _arg_1.value);
    }
    if (_local_2.isActiveSkill) {
      switch (_local_2.BallType) {
        case PetSkillTemplateInfo.BALL_TYPE_0:
          this.usePetSkill(_local_2);
          break;
        case PetSkillTemplateInfo.BALL_TYPE_1:
          if (GameManager.Instance.Current.selfGamePlayer.team == this.info.team) {
            GameManager.Instance.Current.selfGamePlayer.soulPropEnabled = false;
          }
          break;
        case PetSkillTemplateInfo.BALL_TYPE_2:
          if (GameManager.Instance.Current.selfGamePlayer.team == this.info.team) {
            GameManager.Instance.Current.selfGamePlayer.soulPropEnabled = false;
          }
          this.usePetSkill(_local_2, $m(this, "skipSelfTurn"));
          break;
        case PetSkillTemplateInfo.BALL_TYPE_3:
          this.usePetSkill(_local_2);
      }
      this.UsedPetSkill.add(_local_2.ID, _local_2);
      SoundManager.instance.play("039");
    }
  }

  initBuff(): void {
    var _local_1: number = 0;
    var _local_2: FightBuffInfo = null;
    if (this._info) {
      this._info.turnBuffs = this._info.outTurnBuffs;
      this._buffBar.update(this._info.turnBuffs);
      if (this._info.turnBuffs.length > 0) {
        this._buffBar.x = 5 - this._buffBar.width / 2;
        this._buffBar.y = this.bodyHeight * -1 - 23;
        this.addChild(this._buffBar);
      }
      else if (this._buffBar.parent) {
        this._buffBar.parent.removeChild(this._buffBar);
      }
      _local_1 = 0;
      while (_local_1 < this._info.turnBuffs.length) {
        _local_2 = this._info.turnBuffs[_local_1];
        _local_2.execute(this.info);
        _local_1++;
      }
    }
  }

  skipSelfTurn(): void {
    this.hidePetMovie();
    if ($is(this.info, LocalPlayer)) {
      this.act(new SelfSkipAction((this.info as LocalPlayer)));
    }
  }

  usePetSkill(_arg_1: PetSkillTemplateInfo, _arg_2: Function = null): void {
    this._currentPetSkill = _arg_1;
    this.playPetMovie(_arg_1.Action, this._info.pos, _arg_2);
  }

  __petBeat(_arg_1: LivingEvent): void {
    var _local_2: string = _arg_1.paras[0];
    var _local_3: Point = _arg_1.paras[1];
    var _local_4: any[] = _arg_1.paras[2];
    this.playPetMovie(_local_2, _local_3, $m(this, "updateHp"), [_local_4]);
  }

  updateHp(_arg_1: any[]): void {
    var _local_2: any = null;
    var _local_3: Living = null;
    var _local_4: number = 0;
    var _local_5: number = 0;
    var _local_6: number = 0;
    for (_local_2 of $each(_arg_1)) {
      _local_3 = _local_2.target;
      _local_4 = int(_local_2.hp);
      _local_5 = int(_local_2.damage);
      _local_6 = int(_local_2.dander);
      _local_3.updateBlood(_local_4, 3, _local_5);
      if ($is(_local_3, Player)) {
        (_local_3 as Player).dander = _local_6;
      }
    }
    if (this._petMovie) {
      this._petMovie.hide();
    }
  }

  playPetMovie(_arg_1: string, _arg_2: Point, _arg_3: Function = null, _arg_4: any[] = null): void {
    if (!this._petMovie) {
      return;
    }
    this._petMovie.show(_arg_2.x, _arg_2.y);
    this._petMovie.direction = this.info.direction;
    if (_arg_3 == null) {
      this._petMovie.doAction(_arg_1, $m(this, "hidePetMovie"));
    }
    else {
      this._petMovie.doAction(_arg_1, _arg_3, _arg_4);
    }
  }

  hidePetMovie(): void {
    if (this._petMovie) {
      this._petMovie.hide();
    }
  }

  get movie(): Sprite {
    return this._player;
  }

  __boxPickHandler(_arg_1: LivingEvent): void {
    if (PlayerManager.Instance.Self.FightBag.itemNumber > 3) {
      ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("tank.game.gameplayer.proplist.full"));
    }
  }

  __applySkill(_arg_1: LivingEvent): void {
    var _local_2: any[] = _arg_1.paras;
    var _local_3: number = int(_local_2[0]);
    switch (_local_3) {
      case SkillType.ResolveHurt:
        this.applyResolveHurt(_local_2[1]);
        return;
      case SkillType.Revert:
        this.applyRevert(_local_2[1]);
        return;
      default:
        return;
    }
  }

  applyRevert(_arg_1: PackageIn): void {
    this.map.animateSet.addAnimation(new BaseSetCenterAnimation(this.x, this.y - 150, 1, false, AnimationLevel.HIGHT));
    this.map.act(new RevertAction(this.map.spellKill(this), this.player, _arg_1));
  }

  applyResolveHurt(_arg_1: PackageIn): void {
    this.map.animateSet.addAnimation(new BaseSetCenterAnimation(this.x, this.y - 150, 1, false, AnimationLevel.HIGHT));
    this.map.act(new ResolveHurtAction(this.map.spellKill(this), this.player, _arg_1));
  }

  __addState(_arg_1: LivingEvent): void {
  }

  __usingItem(_arg_1: LivingEvent): void {
    var _local_2: ItemTemplateInfo = null;
    if ($is(_arg_1.paras[0], ItemTemplateInfo)) {
      _local_2 = _arg_1.paras[0];
      this._propArray.push(_local_2.Pic);
      this.doUseItemAnimation(EquipType.hasPropAnimation(_arg_1.paras[0]) != null);
    }
    else if ($is(_arg_1.paras[0], DisplayObject)) {
      this._propArray.push(_arg_1.paras[0]);
      this.doUseItemAnimation();
    }
  }

  __usingSpecialKill(_arg_1: LivingEvent): void {
    this._propArray.push("-1");
    this.doUseItemAnimation();
  }

  doUseItemAnimation(_arg_1: boolean = false): void {
    var _local_2: MovieClipWrapper = null;
    _local_2 = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset") as MovieClip), true, true);
    _local_2.addFrameScriptAt(12, $m(this, "headPropEffect"));
    SoundManager.instance.play("039");
    _local_2.movie.x = 0;
    _local_2.movie.y = -10;
    if (!_arg_1) {
      this.addChild(_local_2.movie);
    }
    if (this._isLiving) {
      this.doAction(this._body.handClipAction);
      this.body.WingState = GameCharacter.GAME_WING_CLIP;
    }
  }

  __danderChanged(_arg_1: LivingEvent): void {
    if (this.player.dander >= Player.TOTAL_DANDER && this._isLiving) {
      if (this._danderFire == null) {
        this._danderFire = (ClassUtils.CreatInstance("asset.game.danderAsset") as MovieClip);
        this._danderFire.x = 3;
        this._danderFire.y = this._body.y + 5;
        this._danderFire.mouseEnabled = false;
        this._danderFire.mouseChildren = false;
      }
      this._danderFire.play();
      this._player.addChild(this._danderFire);
    }
    else if (this._danderFire && this._danderFire.parent) {
      this._danderFire.stop();
      this._player.removeChild(this._danderFire);
    }
  }

  __posChanged(_arg_1: LivingEvent): void {
    this.pos = this.player.pos;
    if (this._isLiving) {
      this._player.rotation = this.calcObjectAngle();
      this.player.playerAngle = this._player.rotation;
    }
    this.playerMove();
    if (this.map && this.map.smallMap) {
      this.map.smallMap.updatePos(this.smallView, this.pos);
    }
  }

  playerMove(): void {
  }

  __dirChanged(_arg_1: LivingEvent): void {
    super.__dirChanged(_arg_1);
    if (this._facecontainer) {
      this._facecontainer.scaleX = 1;
    }
    if (!this.player.isLiving) {
      this.setSoulPos();
    }
  }

  __attackingChanged(_arg_1: LivingEvent): void {
    super.__attackingChanged(_arg_1);
    this.attackingViewChanged();
  }

  attackingViewChanged(): void {
    if (this.player.isAttacking && this.player.isLiving) {
      this._attackPlayerCite.gotoAndStop(this._info.team);
      this.addChild(this._attackPlayerCite);
    }
    else if (this.contains(this._attackPlayerCite)) {
      this.removeChild(this._attackPlayerCite);
    }
  }

  __hiddenChanged(_arg_1: LivingEvent): void {
    super.__hiddenChanged(_arg_1);
    if (this._info.isHidden && this._info.team != GameManager.Instance.Current.selfGamePlayer.team) {
      this._nickName.visible = false;
      if (this._chatballview) {
        this._chatballview.visible = false;
      }
    }
    else {
      this._nickName.visible = true;
    }
  }

  __say(_arg_1: LivingEvent): void {
    var _local_2: string = null;
    var _local_3: number = 0;
    if (!this._info.isHidden) {
      _local_2 = _arg_1.paras[0];
      _local_3 = 0;
      if (_arg_1.paras[1]) {
        _local_3 = int(_arg_1.paras[1]);
      }
      if (_local_3 != 9) {
        _local_3 = this.player.playerInfo.paopaoType;
      }
      this.say(_local_2, _local_3);
    }
  }

  __bloodChanged(_arg_1: LivingEvent): void {
    super.__bloodChanged(_arg_1);
    if (_arg_1.paras[0] != 0) {
      if (this._isLiving) {
        this._body.doAction(this.getAction("cry"));
        this._body.WingState = GameCharacter.GAME_WING_CRY;
      }
    }
    this.updateBloodStrip();
  }

  __shoot(_arg_1: LivingEvent): void {
    var _local_2: any[] = _arg_1.paras[0];
    this.player.currentBomb = int(_local_2[0].Template.ID);
    if (RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM && !($is(this, GameLocalPlayer))) {
      this.act(new PrepareShootAction(this));
      this.act(new ShootBombAction(this, _local_2, _arg_1.paras[1], this._info.shootInterval));
    }
    else {
      this.map.act(new PrepareShootAction(this));
      this.map.act(new ShootBombAction(this, _local_2, _arg_1.paras[1], this._info.shootInterval));
    }
  }

  shootIntervalDegression(): void {
    if (this._info.shootInterval == 12) {
      this._info.shootInterval = 9;
      return;
    }
    if (this._info.shootInterval == 9) {
      this._info.shootInterval = 5;
      return;
    }
  }

  __beat(_arg_1: LivingEvent): void {
    this.act(new PlayerBeatAction(this));
  }

  __playerMoveTo(_arg_1: LivingEvent): void {
    var _local_2: number = int(_arg_1.paras[0]);
    switch (_local_2) {
      case 0:
        this.act(new PlayerWalkAction(this, _arg_1.paras[1], _arg_1.paras[2], this.getAction("walk")));
        return;
      case 1:
        this.act(new PlayerFallingAction(this, _arg_1.paras[1], _arg_1.paras[3], false));
        return;
      case 2:
        this.act(new GhostMoveAction(this, _arg_1.paras[1], _arg_1.paras[4]));
        return;
      case 3:
        this.act(new PlayerFallingAction(this, _arg_1.paras[1], _arg_1.paras[3], true));
        return;
      case 4:
        this.act(new PlayerWalkAction(this, _arg_1.paras[1], _arg_1.paras[2], this.getAction("stand")));
        return;
      default:
        return;
    }
  }

  __fall(_arg_1: LivingEvent): void {
    this.act(new PlayerFallingAction(this, _arg_1.paras[0], true, false));
  }

  __moveTo(_arg_1: LivingEvent): void {
  }

  __jump(_arg_1: LivingEvent): void {
  }

  setSoulPos(): void {
    if (this._player.scaleX == -1) {
      this._body.x = -6;
    }
    else {
      this._body.x = -13;
    }
  }

  get character(): ShowCharacter {
    return this._character;
  }

  get body(): GameCharacter {
    return this._body;
  }

  get player(): Player {
    return $as(this.info, Player);
  }

  addWing(): void {
    if (this._body.wing == null) {
      return;
    }
    this._body.setWingPos(this._body.weaponX * this._body.scaleX, this._body.weaponY * this._body.scaleY);
    this._body.setWingScale(this._body.scaleX, this._body.scaleY);
    if (this._body.leftWing && this._body.leftWing.parent != this._player) {
      this._player.addChild(this._body.rightWing);
      this._player.addChildAt(this._body.leftWing, 0);
    }
    this._body.switchWingVisible(this._info.isLiving);
    this._body.WingState = GameCharacter.GAME_WING_WAIT;
  }

  removeWing(): void {
    if (this._body.leftWing && this._body.leftWing.parent) {
      this._body.leftWing.parent.removeChild(this._body.leftWing);
    }
    if (this._body.rightWing && this._body.rightWing.parent) {
      this._body.rightWing.parent.removeChild(this._body.rightWing);
    }
  }

  get weaponMovie(): MovieClip {
    return this._weaponMovie;
  }

  set weaponMovie(_arg_1: MovieClip) {
    if (_arg_1 != this._weaponMovie) {
      if (this._weaponMovie && this._weaponMovie.parent) {
        this._weaponMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
        this._weaponMovie.parent.removeChild(this._weaponMovie);
      }
      this._weaponMovie = _arg_1;
      this._currentWeaponMovie = null;
      this._currentWeaponMovieAction = "";
      if (this._weaponMovie) {
        this._weaponMovie.stop();
        this._weaponMovie.addEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
        this._weaponMovie.x = this._body.weaponX * this._body.scaleX;
        this._weaponMovie.y = this._body.weaponY * this._body.scaleY;
        this._weaponMovie.scaleX = this._body.scaleX;
        this._weaponMovie.scaleY = this._body.scaleY;
        this._weaponMovie.visible = false;
        this._player.addChild(this._weaponMovie);
        if (this._body.wing && !this._info.playerInfo.wingHide) {
          this.addWing();
        }
        else {
          this.removeWing();
        }
      }
    }
  }

  checkCurrentMovie(_arg_1: Event): void {
    if (this._weaponMovie == null) {
      return;
    }
    this._currentWeaponMovie = $as(this._weaponMovie.getChildAt(0), MovieClip);
    if (this._currentWeaponMovie && this._currentWeaponMovieAction != "") {
      this._weaponMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
      this.setWeaponMoiveActionSyc(this._currentWeaponMovieAction);
    }
  }

  setWeaponMoiveActionSyc(_arg_1: string): void {
    if (this._currentWeaponMovie) {
      this._currentWeaponMovie.gotoAndPlay(_arg_1);
    }
    else {
      this._currentWeaponMovieAction = _arg_1;
    }
  }

  die(): void {
    super.die();
    this.player.isSpecialSkill = false;
    this.player.skill = -1;
    SoundManager.instance.play("042");
    this.weaponMovie = null;
    this._player.rotation = 0;
    this._player.y = 25;
    if (this.contains(this._attackPlayerCite)) {
      this.removeChild(this._attackPlayerCite);
    }
    if (this._newTitle) {
      if (this.contains(this._newTitle)) {
        this.removeChild(this._newTitle);
      }
    }
    this._HPStrip.visible = false;
    this._bloodStripBg.visible = false;
    var _local_1: TombView = new TombView();
    _local_1.pos = this.pos;
    this._map.addPhysical(_local_1);
    _local_1.startMoving();
    this._tomb = new TombView();
    this._tomb.pos = this.pos;
    if (this._map) {
      this._map.addPhysical(this._tomb);
    }
    this._tomb.startMoving();
    this.player.pos = new Point(this.x, this.y - 70);
    this.player.startMoving();
    if (RoomManager.Instance.current && RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) {
      this._tomb.addEventListener(GameEvent.UPDATE_NAMEPOS, $m(this, "__updateNamePos"));
      this._player.visible = false;
    }
    else {
      this.doAction(GameCharacter.SOUL);
    }
    this.setSoulPos();
    this._nickName.y += 10;
    if (this._consortiaName) {
      this._consortiaName.y += 10;
    }
    if (this._levelIcon) {
      this._levelIcon.y += 20;
    }
    if (this._leagueRank) {
      this._leagueRank.y += 20;
    }
    this._map.setTopPhysical(this);
    if (this._danderFire && this._danderFire.parent) {
      this._danderFire.parent.removeChild(this._danderFire);
    }
    this._danderFire = null;
  }

  __updateNamePos(_arg_1: Event): void {
    this.y = this._tomb.y - 30;
  }

  __beginNewTurn(_arg_1: LivingEvent): void {
    super.__beginNewTurn(_arg_1);
    if (this._isLiving) {
      this._body.doAction(this._body.standAction);
      this._body.randomCryType();
    }
    this.weaponMovie = null;
    this.player.skill = -1;
    this.isShootPrepared = false;
    this._info.shootInterval = Player.SHOOT_INTERVAL;
    if (this.contains(this._attackPlayerCite)) {
      this.removeChild(this._attackPlayerCite);
    }
  }

  __getChat(_arg_1: ChatEvent): void {
    if (this.player.isHidden && this.player.team != GameManager.Instance.Current.selfGamePlayer.team) {
      return;
    }
    var _local_2: ChatData = (_arg_1.data as ChatData).clone();
    _local_2.msg = Helpers.deCodeString(_local_2.msg);
    if (_local_2.channel == 2 || _local_2.channel == 3) {
      return;
    }
    if (_local_2.zoneID == -1) {
      if (_local_2.senderID == this.player.playerInfo.ID) {
        this.say(_local_2.msg, this.player.playerInfo.paopaoType);
      }
    }
    else if (_local_2.senderID == this.player.playerInfo.ID && _local_2.zoneID == this.player.playerInfo.ZoneID) {
      this.say(_local_2.msg, this.player.playerInfo.paopaoType);
    }
  }

  say(_arg_1: string, _arg_2: number): void {
    _arg_2 |= 0;
    this._chatballview.setText(_arg_1, _arg_2);
    this.addChild(this._chatballview);
    this.fitChatBallPos();
  }

  get popPos(): Point {
    if (!this._info.isLiving) {
      return new Point(18, -20);
    }
    return new Point(18, -40);
  }

  get popDir(): Point {
    return null;
  }

  __getFace(_arg_1: ChatEvent): void {
    var _local_3: number = 0;
    var _local_4: number = 0;
    if (this.player.isHidden && this.player.team != GameManager.Instance.Current.selfGamePlayer.team) {
      return;
    }
    var _local_2: any = _arg_1.data;
    if (_local_2["playerid"] == this.player.playerInfo.ID) {
      _local_3 = int(_local_2["faceid"]);
      _local_4 = int(_local_2["delay"]);
      if (_local_3 >= 49) {
        setTimeout($m(this, "showFace"), _local_4, _local_3);
      }
      else {
        this.showFace(_local_3);
      }
      if (_local_3 < 49 && _local_3 > 0) {
        ChatManager.Instance.dispatchEvent(new ChatEvent(ChatEvent.SET_FACECONTIANER_LOCTION));
      }
    }
  }

  showFace(_arg_1: number): void {
    _arg_1 |= 0;
    if (this._facecontainer == null) {
      return;
    }
    this._facecontainer.scaleX = 1;
    this._facecontainer.setFace(_arg_1);
  }

  shootPoint(): Point {
    var _local_1: Point = this._ballpos$GamePlayer;
    _local_1 = this._body.localToGlobal(_local_1);
    return this._map.globalToLocal(_local_1);
  }

  doAction(_arg_1: any): void {
    if ($is(_arg_1, PlayerAction)) {
      this._body.doAction(_arg_1);
    }
  }

  dispose(): void {
    this.removeListener();
    super.dispose();
    if (this._chatballview) {
      this._chatballview.dispose();
      this._chatballview = null;
    }
    if (this._facecontainer) {
      this._facecontainer.dispose();
      this._facecontainer = null;
    }
    if (this._consortiaName) {
      ObjectUtils.disposeObject(this._consortiaName);
    }
    this._consortiaName = null;
    if (this._attackPlayerCite) {
      if (this._attackPlayerCite.parent) {
        this._attackPlayerCite.parent.removeChild(this._attackPlayerCite);
      }
    }
    this._attackPlayerCite = null;
    this._character = null;
    this._body = null;
    if (this._weaponMovie) {
      this._weaponMovie.stop();
      this._weaponMovie = null;
    }
    ObjectUtils.disposeObject(this._tomb);
    this._tomb = null;
    if (this._danderFire && this._danderFire.parent) {
      this._danderFire.stop();
      this._player.removeChild(this._danderFire);
    }
    if (this._levelIcon) {
      if (this._levelIcon.parent) {
        this._levelIcon.parent.removeChild(this._levelIcon);
      }
      this._levelIcon.dispose();
    }
    this._levelIcon = null;
    if (this._leagueRank) {
      ObjectUtils.disposeObject(this._leagueRank);
    }
    this._leagueRank = null;
    ObjectUtils.disposeObject(this._expView);
    this._expView = null;
    ObjectUtils.disposeObject(this._newTitle);
    this._newTitle = null;
  }

  __bombed(_arg_1: LivingEvent): void {
    this.body.bombed();
  }

  setMap(_arg_1: Map): void {
    super.setMap(_arg_1);
    if (_arg_1) {
      this.__posChanged(null);
    }
  }

  setProperty(_arg_1: string, _arg_2: string): void {
    var _local_3: StringObject = null;
    var _local_4: number = NaN;
    _local_3 = new StringObject(_arg_2);
    switch (_arg_1) {
      case "GhostGPUp":
        _local_4 = _local_3.getInt();
        this._expView.exp = int(_local_4);
        this._expView.play();
        this._body.doAction(GameCharacter.SOUL_SMILE);
    }
    super.setProperty(_arg_1, _arg_2);
  }

  set gainEXP(_arg_1: number) {
    _arg_1 |= 0;
    this._nickName.text = String(_arg_1);
  }

  setActionMapping(_arg_1: string, _arg_2: string): void {
    if (_arg_1.length <= 0) {
      return;
    }
    this.labelMapping.set(_arg_1, _arg_2);
  }

  getAction(_arg_1: string): PlayerAction {
    if (this.labelMapping.get(_arg_1)) {
      _arg_1 = this.labelMapping.get(_arg_1);
    }
    switch (_arg_1) {
      case "stand":
        return this._body.standAction;
      case "walk":
        return this._body.walkAction;
      case "cry":
        return GameCharacter.CRY;
      case "soul":
        return GameCharacter.SOUL;
      default:
        return this._body.standAction;
    }
  }

}
$class(GamePlayer, "game.objects.GamePlayer", {
  fields(this: GamePlayer) {
    this._player ??= null;
    this._attackPlayerCite ??= null;
    this._levelIcon ??= null;
    this._leagueRank ??= null;
    this._consortiaName ??= null;
    this._facecontainer ??= null;
    this._ballpos$GamePlayer ??= null;
    this._expView ??= null;
    this._resolveHurtMovie ??= null;
    this._currentPetSkill ??= null;
    this._petMovie ??= null;
    this.UsedPetSkill ??= null;
    this._danderFire ??= null;
    this.isShootPrepared ??= false;
    this._character ??= null;
    this._body ??= null;
    this._weaponMovie ??= null;
    this._currentWeaponMovie ??= null;
    this._currentWeaponMovieAction = "";
    this._tomb ??= null;
    this.labelMapping ??= null;
    this._newTitle ??= null;
    this.UsedPetSkill = new DictionaryData();
    this.labelMapping = new Dictionary();
  },
  describe: "v:UsedPetSkill:road7th.data::DictionaryData;v:isShootPrepared:Boolean;a:facecontainer:ddt.view::FaceContainer:readwrite;a:movie:flash.display::Sprite:readonly;a:character:ddt.view.character::ShowCharacter:readonly;a:body:ddt.view.character::GameCharacter:readonly;a:player:game.model::Player:readonly;a:weaponMovie:flash.display::MovieClip:readwrite;a:gainEXP:int:writeonly",
});
