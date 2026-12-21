// Gerado de `littleGame/LittleGameManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Scenario } from "./model/Scenario";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { LittleGameEvent } from "./events/LittleGameEvent";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { PathManager } from "../ddt/manager/PathManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { LittleLiving } from "./model/LittleLiving";
import { LittleSelf } from "./model/LittleSelf";
import { PackageOut } from "../road7th/comm/PackageOut";
import { LittleGamePackageOutType } from "./data/LittleGamePackageOutType";
import { BoguGiveUp } from "./object/BoguGiveUp";
import { NormalBoguInhaled } from "./object/NormalBoguInhaled";
import { ObjectCreator } from "./ObjectCreator";
import { LittleLivingDieAction } from "./actions/LittleLivingDieAction";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LittlePlayer } from "./model/LittlePlayer";
import { LittleLivingMoveAction } from "./actions/LittleLivingMoveAction";
import { LittleSelfMoveAction } from "./actions/LittleSelfMoveAction";
import { LittleActionCreator } from "./LittleActionCreator";
import { ChatManager } from "../ddt/manager/ChatManager";
import { LittleGamePacketQueue } from "./LittleGamePacketQueue";
import { ePackageType } from "../ddt/data/socket/ePackageType";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { GameScene } from "./view/GameScene";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { Grid } from "./data/Grid";
import type { Node } from "./data/Node";
import type { ILittleObject } from "./interfaces/ILittleObject";
import type { LittleAction } from "./actions/LittleAction";

export class LittleGameManager extends EventDispatcher {
  declare _actived: boolean;
  declare soundEnabled: boolean;
  declare _current: Scenario;
  declare _mainStage: DisplayObjectContainer;
  declare _gamescene: GameScene;

  static readonly Player: number = 1;
  static readonly Living: number = 2;
  static readonly GameBackLayer: number = 0;
  static readonly GameForeLayer: number = 1;
  static _ins: LittleGameManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): LittleGameManager {
    return LittleGameManager._ins = LittleGameManager._ins || new LittleGameManager();
  }

  initialize(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LITTLEGAME_ACTIVED, $m(this, "__actived"));
  }

  __actived(event: CrazyTankSocketEvent): void {
    this._actived = event.pkg.readBoolean();
    this.dispatchEvent(new LittleGameEvent(LittleGameEvent.ActivedChanged));
  }

  hasActive(): boolean {
    return this._actived;
  }

  hasCanStart(player: PlayerInfo): boolean {
    return player.Grade >= PathManager.LittleGameMinLv;
  }

  kickPlayer(pkg: PackageIn): void {
    StateManager.setState(StateType.MAIN);
  }

  fillPath(living: LittleLiving, grid: Grid, startX: number, startY: number, endX: number, endY: number): any[] {
    startX |= 0; startY |= 0; endX |= 0; endY |= 0;
    if (living.isSelf && living.MotionState <= 1) {
      return null;
    }
    var end: Node = grid.getNode(endX, endY);
    if (end && end.walkable) {
      grid.setStartNode(startX, startY);
      grid.setEndNode(endX, endY);
      if (grid.fillPath()) {
        return grid.path;
      }
      return null;
    }
    return null;
  }

  collide(self: LittleSelf, target: LittleLiving): boolean {
    return true;
  }

  enterWorld(): void {
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.ENTER_WORLD);
    this.sendPackage(pkg);
  }

  enterGame(scene: Scenario, pkg: PackageIn): void {
    BoguGiveUp.NoteCount = 0;
    NormalBoguInhaled.NoteCount = 0;
    this._current = scene;
    this._current.drawNum();
    var count: number = pkg.readInt();
    for (var i: number = 0; i < count; i++) {
      scene.addLiving(this.readLivingFromPacket(pkg, scene));
    }
  }

  addObject(scene: Scenario, type: string, pkg: PackageIn = null): ILittleObject {
    var object: ILittleObject = ObjectCreator.CreatObject(type);
    if (object) {
      object.initialize(scene, pkg);
      scene.addObject(object);
    }
    return object;
  }

  removeObject(scene: Scenario, pkg: PackageIn): ILittleObject {
    var id: number = pkg.readInt();
    return scene.removeObject(scene.findObject(id));
  }

  invokeObject(scene: Scenario, pkg: PackageIn): ILittleObject {
    var id: number = pkg.readInt();
    var obj: ILittleObject = scene.findObject(id);
    obj.invoke(pkg);
    return obj;
  }

  addLiving(scene: Scenario, pkg: PackageIn): LittleLiving {
    return scene.addLiving(this.readLivingFromPacket(pkg, scene));
  }

  removeLiving(scene: Scenario, pkg: PackageIn): LittleLiving {
    var livingID: number = pkg.readInt();
    var living: LittleLiving = scene.livings.get(livingID);
    if (living && !living.dieing) {
      scene.removeLiving(living);
    }
    return living;
  }

  livingDie(scene: Scenario, living: LittleLiving, lifetime: number = 6): void {
    lifetime |= 0;
    var act: LittleAction = new LittleLivingDieAction(scene, living, lifetime);
    living.act(act);
  }

  readLivingFromPacket(pkg: PackageIn, scene: Scenario = null): LittleLiving {
    var living: LittleLiving = null;
    var playerInfo: PlayerInfo = null;
    var name: string = null;
    var modelID: string = null;
    var dx: number = 0;
    var dy: number = 0;
    var action: LittleAction = null;
    var id: number = pkg.readInt();
    var x: number = pkg.readInt();
    var y: number = pkg.readInt();
    var type: number = pkg.readInt();
    if (type == LittleGameManager.Player) {
      playerInfo = new PlayerInfo();
      playerInfo.ID = pkg.readInt();
      playerInfo.Grade = pkg.readInt();
      playerInfo.Repute = pkg.readInt();
      playerInfo.NickName = pkg.readUTF();
      playerInfo.typeVIP = pkg.readByte();
      playerInfo.VIPLevel = pkg.readInt();
      playerInfo.Sex = pkg.readBoolean();
      playerInfo.Style = pkg.readUTF();
      playerInfo.Colors = pkg.readUTF();
      playerInfo.Skin = pkg.readUTF();
      playerInfo.Hide = pkg.readInt();
      playerInfo.FightPower = pkg.readInt();
      playerInfo.WinCount = pkg.readInt();
      playerInfo.TotalCount = pkg.readInt();
      if (playerInfo.ID == PlayerManager.Instance.Self.ID) {
        living = new LittleSelf(PlayerManager.Instance.Self, id, x, y, type);
      }
      else {
        living = new LittlePlayer(playerInfo, id, x, y, type);
      }
    }
    else {
      name = pkg.readUTF();
      modelID = pkg.readUTF();
      living = new LittleLiving(id, x, y, type, modelID);
      living.name = name;
    }
    var isMove: boolean = pkg.readBoolean();
    if (isMove) {
      dx = pkg.readInt();
      dy = pkg.readInt();
      if (scene) {
        this.fillPath(living, scene.grid, x, y, dx, dy);
      }
    }
    var actCount: number = pkg.readInt();
    for (var i: number = 0; i < actCount; i++) {
      action = this.doAction(scene, pkg);
      action.initializeLiving(living);
      living.act(action);
    }
    return living;
  }

  setLivingSize(living: LittleLiving, modelID: string): void {
    if (modelID == "bogu4" || modelID == "bogu5" || modelID == "bogu8") {
      living.size = 1;
    }
    else if (modelID == "bogu6") {
      living.size = 2;
    }
    else if (modelID == "bogu7") {
      living.size = 3;
    }
  }

  updatePos(scene: Scenario, pkg: PackageIn): void {
    var id: number = 0;
    var x: number = 0;
    var y: number = 0;
    var living: LittleLiving = null;
    pkg.readDouble();
    var count: number = pkg.readInt();
    for (var i: number = 0; i < count; i++) {
      id = pkg.readInt();
      x = pkg.readInt();
      y = pkg.readInt();
      living = scene.findLiving(id);
    }
  }

  livingMove(scene: Scenario, pkg: PackageIn): LittleLiving {
    var path: any[] = null;
    var id: number = pkg.readInt();
    var dx: number = pkg.readInt();
    var dy: number = pkg.readInt();
    var living: LittleLiving = scene.findLiving(id);
    if (living && !living.lock && !living.dieing && !living.borning && living.MotionState > 1) {
      path = LittleGameManager.Instance.fillPath(living, scene.grid, living.pos.x, living.pos.y, dx, dy);
      if (path) {
        if (!living.isSelf) {
          living.act(new LittleLivingMoveAction(living, path, scene));
        }
      }
      return living;
    }
    return null;
  }

  selfMoveTo(scene: Scenario, self: LittleSelf, x: number, y: number, dx: number, dy: number, clock: number, path: any[]): void {
    x |= 0; y |= 0; dx |= 0; dy |= 0; clock |= 0;
    self.act(new LittleSelfMoveAction(self, path, this._current, clock, clock + path.length * 40, true));
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.MOVE);
    pkg.writeInt(x);
    pkg.writeInt(y);
    pkg.writeInt(dx);
    pkg.writeInt(dy);
    pkg.writeInt(clock);
    this.sendPackage(pkg);
  }

  inhaled(self: LittleSelf): void {
    self.inhaled = false;
  }

  updateLivingProperty(scene: Scenario, pkg: PackageIn): void {
    var name: string = null;
    var type: number = 0;
    var val: any = undefined;
    var i: number = 0;
    var id: number = pkg.readInt();
    var count: number = pkg.readInt();
    var living: LittleLiving = scene.findLiving(id);
    if (living) {
      for (i = 0; i < count; i++) {
        name = pkg.readUTF();
        type = pkg.readInt();
        switch (type) {
          case 1:
            val = pkg.readInt();
            break;
          case 2:
            val = pkg.readBoolean();
            break;
          case 3:
            val = pkg.readUTF();
            break;
          default:
            continue;
        }
        if (living.hasOwnProperty(name)) {
          $dset(living, name, val);
        }
      }
    }
  }

  doAction(scene: Scenario, pkg: PackageIn): LittleAction {
    var type: string = pkg.readUTF();
    var action: LittleAction = LittleActionCreator.CreatAction(type);
    if (action) {
      action.parsePackege(scene, pkg);
    }
    return action;
  }

  doMovie(scene: Scenario, pkg: PackageIn): void {
    var id: number = pkg.readInt();
    var living: LittleLiving = scene.findLiving(id);
    var act: string = pkg.readUTF();
    if (living) {}
  }

  setClock(scene: Scenario, pkg: PackageIn): void {
    var clock: number = pkg.readInt();
  }

  pong(scene: Scenario, pkg: PackageIn): void {
    var timestamp: number = pkg.readInt();
    var pkgOut: PackageOut = this.createPackageOut();
    pkgOut.writeByte(LittleGamePackageOutType.PING);
    pkgOut.writeInt(timestamp);
    this.sendPackage(pkgOut);
  }

  ping(timestamp: number): void {
    timestamp |= 0;
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.PING);
    pkg.writeInt(timestamp);
    this.sendPackage(pkg);
  }

  setNetDelay(scene: Scenario, pkg: PackageIn): void {
    var delay: number = pkg.readInt();
    scene.delay = delay;
    ChatManager.Instance.sysChatYellow("delay:" + delay);
  }

  getScore(scene: Scenario, pkg: PackageIn): void {
    var score: number = pkg.readInt();
    scene.selfPlayer.getScore(score);
  }

  livingClick(scene: Scenario, living: LittleLiving, x: number, y: number): void {
    x |= 0; y |= 0;
    var dx: number = 0;
    var dy: number = 0;
    var self: LittleSelf = null;
    var path: any[] = null;
    var pkg: PackageOut = null;
    if (!living.isPlayer && !living.dieing) {
      dx = int(x / this._current.grid.cellSize);
      dy = int(y / this._current.grid.cellSize);
      self = this._current.selfPlayer;
      path = this.fillPath(self, this._current.grid, self.pos.x, self.pos.y, dx, dy);
      if (path) {}
      if (!living.borning && self.MotionState > 1) {
        pkg = this.createPackageOut();
        pkg.writeByte(LittleGamePackageOutType.CLICK);
        pkg.writeInt(living.id);
        pkg.writeInt(living.pos.x);
        pkg.writeInt(living.pos.y);
        pkg.writeInt(self.pos.x);
        pkg.writeInt(self.pos.y);
        this.sendPackage(pkg);
      }
    }
  }

  cancelInhaled(id: number): void {
    id |= 0;
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.CANCEL_CLICK);
    pkg.writeInt(id);
    this.sendPackage(pkg);
  }

  synchronousLivingPos(x: number, y: number): void {
    x |= 0; y |= 0;
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.POS_SYNC);
    pkg.writeInt(x);
    pkg.writeInt(y);
    this.sendPackage(pkg);
  }

  loadComplete(): void {
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.LOAD_COMPLETED);
    this.sendPackage(pkg);
  }

  createGame(pkg: PackageIn): Scenario {
    var scene: Scenario = new Scenario();
    scene.worldID = pkg.readInt();
    scene.id = pkg.readInt();
    scene.monsters = pkg.readUTF();
    scene.music = pkg.readUTF();
    return scene;
  }

  leave(): void {
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.LEAVE_WORLD);
    this.sendPackage(pkg);
    StateManager.setState(StateType.LITTLEHALL);
    LittleGamePacketQueue.Instance.shutdown();
  }

  get Current(): Scenario {
    return this._current;
  }

  sendScore(score: number, id: number): void {
    score |= 0; id |= 0;
    var pkg: PackageOut = this.createPackageOut();
    pkg.writeByte(LittleGamePackageOutType.REPORT_SCORE);
    pkg.writeInt(score);
    pkg.writeInt(id);
    this.sendPackage(pkg);
  }

  createPackageOut(): PackageOut {
    return new PackageOut(ePackageType.LITTLEGAME_COMMAND);
  }

  sendPackage(pkg: PackageOut): void {
    SocketManager.Instance.out.sendPackage(pkg);
  }

  setMainStage(val: DisplayObjectContainer): void {
    this._mainStage = val;
  }

  setGameScene(val: GameScene): void {
    this._gamescene = val;
  }

  get gameScene(): GameScene {
    return this._gamescene;
  }

  get mainStage(): DisplayObjectContainer {
    return this._mainStage;
  }

}
$class(LittleGameManager, "littleGame.LittleGameManager", {
  fields(this: LittleGameManager) {
    this._actived = false;
    this.soundEnabled = true;
    this._current ??= null;
    this._mainStage ??= null;
    this._gamescene ??= null;
  },
  describe: "v:soundEnabled:Boolean;a:Current:littleGame.model::Scenario:readonly;a:gameScene:littleGame.view::GameScene:readonly;a:mainStage:flash.display::DisplayObjectContainer:readonly",
});
