// Gerado de `ddt/manager/GradeExaltClewManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { RoomCharacter } from "../view/character/RoomCharacter";
import { PlayerManager } from "./PlayerManager";
import { PlayerPropertyEvent } from "../events/PlayerPropertyEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { Experience } from "../data/Experience";
import { CharactoryFactory } from "../view/character/CharactoryFactory";
import { SoundManager } from "./SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ChatData } from "../view/chat/ChatData";
import { LanguageMgr } from "./LanguageMgr";
import { ChatInputView } from "../view/chat/ChatInputView";
import { ChatManager } from "./ChatManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { PlayerInfo } from "../data/player/PlayerInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class GradeExaltClewManager {
  declare _asset: MovieClip;
  declare _grade: number;
  declare _isSteup: boolean;
  declare _character: RoomCharacter;
  declare _info: PlayerInfo;
  declare _increBlood: FilterFrameText;

  static readonly LIGHT: number = 1;
  static readonly BLACK: number = 2;
  static instance: GradeExaltClewManager = null;

  constructor() {
    $init(this);
  }

  static getInstance(): GradeExaltClewManager {
    if (GradeExaltClewManager.instance == null) {
      GradeExaltClewManager.instance = new GradeExaltClewManager();
    }
    return GradeExaltClewManager.instance;
  }

  setup(): void {
    if (this._isSteup) {
      return;
    }
    this.addEvent();
    this._isSteup = true;
  }

  addEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__GradeExalt"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__GradeExalt"));
  }

  __GradeExalt(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade") && PlayerManager.Instance.Self.IsUpGrade && PlayerManager.Instance.Self.Grade > 15) {
      if (param1.target.Grade == this._grade) {
        return;
      }
      this._grade = int(param1.target.Grade);
      if (StateManager.currentStateType != StateType.FIGHTING) {
        this.show(GradeExaltClewManager.BLACK);
      }
    }
  }

  show(param1: number): void {
    param1 |= 0;
    CacheSysManager.lock(CacheConsts.ALERT_IN_MOVIE);
    this.hide();
    this._asset = ComponentFactory.Instance.creat("asset.core.upgradeClewMcOne");
    this._asset.addEventListener(Event.ENTER_FRAME, $m(this, "__cartoonFrameHandler"));
    this._asset.gotoAndPlay(1);
    this._increBlood = ComponentFactory.Instance.creatComponentByStylename("core.upgradeMoive.text");
    this._asset.leftMC.wenzi.addChild(this._increBlood);
    var _loc2_: number = PlayerManager.Instance.Self.Grade;
    if (_loc2_ == 1) {
      this._increBlood.text = "100";
    }
    else {
      this._increBlood.text = (Experience.getBasicHP(_loc2_) - Experience.getBasicHP(_loc2_ - 1)).toString();
    }
    this._character = $as(CharactoryFactory.createCharacter(PlayerManager.Instance.Self, "room"), RoomCharacter);
    this._character.showGun = false;
    this._character.show(false, -1);
    this._character.width = 300;
    this._character.height = 400;
    this._asset.MC.addChild(this._character);
    this._character.x = 195;
    this._character.y = 140;
    SoundManager.instance.play("063");
    this._asset.x = 220;
    this._asset.y = 80;
    this._asset.buttonMode = this._asset.mouseChildren = this._asset.mouseEnabled = false;
    if (param1 == GradeExaltClewManager.LIGHT) {
      LayerManager.Instance.addToLayer(this._asset, LayerManager.STAGE_TOP_LAYER, false);
    }
    else {
      LayerManager.Instance.addToLayer(this._asset, LayerManager.STAGE_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    }
    var _loc3_: ChatData = new ChatData();
    _loc3_.msg = LanguageMgr.GetTranslation("tank.manager.GradeExaltClewManager");
    _loc3_.channel = ChatInputView.SYS_NOTICE;
    ChatManager.Instance.chat(_loc3_);
  }

  end(): void {
    this._asset.gotoAndStop(this._asset.totalFrames);
    this.hide();
  }

  __cartoonFrameHandler(param1: Event): void {
    if (this._asset == null) {
      return;
    }
    if (this._asset.currentFrame == this._asset.totalFrames) {
      this.end();
      CacheSysManager.unlock(CacheConsts.ALERT_IN_MOVIE);
      CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_MOVIE, 1000);
    }
  }

  hide(): void {
    if (this._asset) {
      this._asset.removeEventListener(Event.ENTER_FRAME, $m(this, "__cartoonFrameHandler"));
    }
    if (this._asset && this._asset.parent) {
      this._asset.parent.removeChild(this._asset);
    }
    this._asset = null;
    if (this._increBlood) {
      ObjectUtils.disposeObject(this._increBlood);
    }
    this._increBlood = null;
    if (this._character) {
      ObjectUtils.disposeObject(this._character);
    }
    this._character = null;
  }

}
$class(GradeExaltClewManager, "ddt.manager.GradeExaltClewManager", {
  fields(this: GradeExaltClewManager) {
    this._asset ??= null;
    this._grade ??= 0;
    this._isSteup = false;
    this._character ??= null;
    this._info ??= null;
    this._increBlood ??= null;
  },
});
