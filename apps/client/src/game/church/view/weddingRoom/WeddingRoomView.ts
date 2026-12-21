// Gerado de `church/view/weddingRoom/WeddingRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SceneScene } from "../../../ddt/view/scenePathSearcher/SceneScene";
import { SceneMapVO } from "../../vo/SceneMapVO";
import { WeddingRoomMenuView } from "./WeddingRoomMenuView";
import { WeddingRoomMask } from "./WeddingRoomMask";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PathMapHitTester } from "../../../ddt/view/scenePathSearcher/PathMapHitTester";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { MoonSceneMap } from "../churchScene/MoonSceneMap";
import { WeddingSceneMap } from "../churchScene/WeddingSceneMap";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { WeddingRoomSwitchMovie } from "./WeddingRoomSwitchMovie";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import type { ChurchRoomController } from "../../controller/ChurchRoomController";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { SceneMap } from "../churchScene/SceneMap";
import type { WeddingRoomToolView } from "./WeddingRoomToolView";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";

export class WeddingRoomView extends Sprite {
  declare _controller: ChurchRoomController;
  declare _model: ChurchRoomModel;
  declare _sceneScene: SceneScene;
  declare _sceneMapVO: SceneMapVO;
  declare _sceneMap: SceneMap;
  declare _chatFrame: Sprite;
  declare _weddingRoomMenuView: WeddingRoomMenuView;
  declare _weddingRoomToolView: WeddingRoomToolView;
  declare _weddingRoomMask: WeddingRoomMask;

  static readonly MAP_SIZE: any[] = [1208, 835];
  static readonly MAP_SIZEII: any[] = [2011, 1361];

  constructor(param1: ChurchRoomController, param2: ChurchRoomModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    this._sceneScene = new SceneScene();
    ChatManager.Instance.state = ChatManager.CHAT_WEDDINGROOM_STATE;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
    ChatManager.Instance.setFocus();
    this._weddingRoomMenuView = new WeddingRoomMenuView(this._model);
    this.addChild(this._weddingRoomMenuView);
    this._weddingRoomToolView = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.WeddingRoomToolView");
    this._weddingRoomToolView.controller = this._controller;
    this._weddingRoomToolView.churchRoomModel = this._model;
    this.addChild(this._weddingRoomToolView);
    this.setMap();
  }

  setMap(param1: Point = null): void {
    this.clearMap();
    var _loc2_: MovieClip = $as(new (($as(ClassUtils.uiSourceDomain.getDefinition(this.getMapRes()), "Class")))(), MovieClip);
    var _loc3_: Sprite = $as(_loc2_.getChildByName("entity"), Sprite);
    var _loc4_: Sprite = $as(_loc2_.getChildByName("sky"), Sprite);
    var _loc5_: Sprite = $as(_loc2_.getChildByName("mesh"), Sprite);
    var _loc6_: Sprite = $as(_loc2_.getChildByName("bg"), Sprite);
    this._sceneScene.setHitTester(new PathMapHitTester(_loc5_));
    if (!this._sceneMap) {
      this._sceneMap = !!ChurchManager.instance.currentScene ? new MoonSceneMap(this._model, this._sceneScene, this._model.getPlayers(), _loc6_, _loc5_, _loc3_, _loc4_) : new WeddingSceneMap(this._model, this._sceneScene, this._model.getPlayers(), _loc6_, _loc5_, _loc3_, _loc4_);
      this.addChildAt(this._sceneMap, 0);
    }
    this._weddingRoomMenuView.resetView();
    this._weddingRoomToolView.resetView();
    this._sceneMap.sceneMapVO = this.getSceneMapVO();
    if (param1) {
      this._sceneMap.sceneMapVO.defaultPos = param1;
    }
    this._sceneMap.addSelfPlayer();
    this._sceneMap.setCenter();
  }

  movePlayer(param1: number, param2: any[]): void {
    param1 |= 0;
    if (this._sceneMap) {
      this._sceneMap.movePlayer(param1, param2);
    }
  }

  getSceneMapVO(): SceneMapVO {
    var _loc1_: SceneMapVO = new SceneMapVO();
    if (ChurchManager.instance.currentScene) {
      _loc1_.mapName = LanguageMgr.GetTranslation("church.churchScene.MoonLightScene");
      _loc1_.mapW = Number(WeddingRoomView.MAP_SIZE[0]);
      _loc1_.mapH = Number(WeddingRoomView.MAP_SIZE[1]);
      _loc1_.defaultPos = ComponentFactory.Instance.creatCustomObject("church.WeddingRoomView.sceneMapVOPos");
    }
    else {
      _loc1_.mapName = LanguageMgr.GetTranslation("church.churchScene.WeddingMainScene");
      _loc1_.mapW = Number(WeddingRoomView.MAP_SIZEII[0]);
      _loc1_.mapH = Number(WeddingRoomView.MAP_SIZEII[1]);
      _loc1_.defaultPos = ComponentFactory.Instance.creatCustomObject("church.WeddingRoomView.sceneMapVOPosII");
    }
    return _loc1_;
  }

  useFire(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._sceneMap.useFire(param1, param2);
  }

  clearMap(): void {
    if (this._sceneMap) {
      if (this._sceneMap.parent) {
        this._sceneMap.parent.removeChild(this._sceneMap);
      }
      this._sceneMap.dispose();
    }
    this._sceneMap = null;
  }

  getMapRes(): string {
    return !!ChurchManager.instance.currentScene ? "tank.church.Map02" : "tank.church.Map01";
  }

  playerWeddingMovie(): void {
    this._weddingRoomToolView._toolSendCashBtn.enable = true;
    this.swapChildren(this._weddingRoomMask, this._weddingRoomMenuView);
    this.addChild(this._chatFrame);
    ($as(this._sceneMap, WeddingSceneMap)).playWeddingMovie();
  }

  switchWeddingView(): void {
    if (ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_ING) {
      SoundManager.instance.stopMusic();
      this.readyStartWedding();
    }
    else {
      this._weddingRoomMenuView.revertConfig();
      this._weddingRoomMask.showMaskMovie();
      this._weddingRoomMask.addEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__stopWeddingMovie"));
    }
    this._weddingRoomMenuView.resetView();
  }

  __stopWeddingMovie(param1: Event): void {
    SoundManager.instance.playMusic("3002");
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneView.stopWeddingMovie"));
    this._weddingRoomToolView._toolSendCashBtn.enable = false;
    ChurchManager.instance.closeRefundView();
    if ($is(this._sceneMap, WeddingSceneMap)) {
      ($as(this._sceneMap, WeddingSceneMap)).stopWeddingMovie();
    }
    this._weddingRoomMask.removeEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__stopWeddingMovie"));
    this._weddingRoomMask.dispose();
  }

  readyStartWedding(): void {
    this._weddingRoomToolView._toolSendCashBtn.enable = true;
    this._weddingRoomMask = new WeddingRoomMask(this._controller);
    this._weddingRoomMask.addEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__playWeddingMovie"));
    this.addChild(this._weddingRoomMask);
    if (this._weddingRoomToolView && this._weddingRoomToolView.parent) {
      this._weddingRoomToolView.parent.removeChild(this._weddingRoomToolView);
      this.addChild(this._weddingRoomToolView);
    }
  }

  __playWeddingMovie(param1: Event): void {
    this.playerWeddingMovie();
    this._weddingRoomMenuView.backupConfig();
    this._weddingRoomMask.removeEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__playWeddingMovie"));
  }

  setSaulte(param1: number): void {
    param1 |= 0;
    this._sceneMap.setSalute(param1);
  }

  show(): void {
    this._controller.addChild(this);
  }

  dispose(): void {
    if (this._sceneScene) {
      this._sceneScene.dispose();
    }
    this._sceneScene = null;
    this._sceneMapVO = null;
    if (this._sceneMap) {
      if (this._sceneMap.parent) {
        this._sceneMap.parent.removeChild(this._sceneMap);
      }
      this._sceneMap.dispose();
    }
    this._sceneMap = null;
    if (this._chatFrame.parent) {
      this._chatFrame.parent.removeChild(this._chatFrame);
    }
    this._chatFrame = null;
    if (this._weddingRoomMenuView) {
      if (this._weddingRoomMenuView.parent) {
        this._weddingRoomMenuView.parent.removeChild(this._weddingRoomMenuView);
      }
      this._weddingRoomMenuView.dispose();
    }
    this._weddingRoomMenuView = null;
    if (this._weddingRoomToolView) {
      if (this._weddingRoomToolView.parent) {
        this._weddingRoomToolView.parent.removeChild(this._weddingRoomToolView);
      }
      this._weddingRoomToolView.dispose();
    }
    this._weddingRoomToolView = null;
    if (this._weddingRoomMask) {
      this._weddingRoomMask.removeEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__stopWeddingMovie"));
      if (this._weddingRoomMask.parent) {
        this._weddingRoomMask.parent.removeChild(this._weddingRoomMask);
      }
      this._weddingRoomMask.dispose();
    }
    this._weddingRoomMask = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeddingRoomView, "church.view.weddingRoom.WeddingRoomView", {
  implements: [Disposeable],
  fields(this: WeddingRoomView) {
    this._controller ??= null;
    this._model ??= null;
    this._sceneScene ??= null;
    this._sceneMapVO ??= null;
    this._sceneMap ??= null;
    this._chatFrame ??= null;
    this._weddingRoomMenuView ??= null;
    this._weddingRoomToolView ??= null;
    this._weddingRoomMask ??= null;
  },
});
