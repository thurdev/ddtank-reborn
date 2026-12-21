// Gerado de `littleGame/object/BoguGiveUp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ILittleObject } from "../interfaces/ILittleObject";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { InhaleNoteShape } from "../view/InhaleNoteShape";
import { LittleObjectType } from "../data/LittleObjectType";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { LittleGameManager } from "../LittleGameManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { LittleObjectInvoke } from "../data/LittleObjectInvoke";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scenario } from "../model/Scenario";
import type { LittleLiving } from "../model/LittleLiving";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class BoguGiveUp extends Sprite {
  declare _giveup: MovieClip;
  declare _scene: Scenario;
  declare _id: number;
  declare _target: LittleLiving;
  declare _maxInhaleCount: number;
  declare _inhaleCount: number;
  declare _noteShape: InhaleNoteShape;

  static MaxNoteCount: number = 3;
  static NoteCount: number = 0;

  constructor() {
    super();
    $init(this);
  }

  get type(): string {
    return LittleObjectType.BoguGiveup;
  }

  initialize(scene: Scenario, pkg: PackageIn): void {
    this._scene = scene;
    this._id = pkg.readInt();
    this._target = this._scene.findLiving(pkg.readInt());
    this._maxInhaleCount = pkg.readInt();
    this.execute();
  }

  drawNote(count: number, max: number): void {
    count |= 0; max |= 0;
    if (this._noteShape) {
      this._noteShape.setNote(count, max);
    }
    else {
      this._noteShape = new InhaleNoteShape(count, max);
      this.addChild(this._noteShape);
      this._noteShape.x = StageReferance.stageWidth - this._noteShape.width >> 1;
      this._noteShape.y = 20;
    }
  }

  get id(): number {
    return this._id;
  }

  execute(): void {
    var idx: number = 0;
    this._scene.selfInhaled = true;
    this.drawNote(this._inhaleCount, this._maxInhaleCount);
    StageReferance.stage.focus = null;
    var g: Graphics = this.graphics;
    g.beginFill(0, 0);
    g.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    g.endFill();
    if (LittleGameManager.Instance.mainStage.contains(ChatManager.Instance.view)) {
      idx = LittleGameManager.Instance.mainStage.getChildIndex(ChatManager.Instance.view);
      LittleGameManager.Instance.mainStage.addChildAt(this, idx);
    }
    else {
      LittleGameManager.Instance.mainStage.addChild(this);
    }
    this._giveup = ClassUtils.CreatInstance("asset.littlegame.bogu.giveup");
    this._giveup.x = 814;
    this._giveup.y = 566;
    this._giveup.gotoAndPlay("in");
    this._giveup.buttonMode = true;
    this._giveup.mouseChildren = false;
    this.addChild(this._giveup);
    this.addEvent();
  }

  invoke(pkg: PackageIn): void {
    var command: number = pkg.readInt();
    if (command == LittleObjectInvoke.UpdateInhaleCount && BoguGiveUp.NoteCount < BoguGiveUp.MaxNoteCount) {
      this._maxInhaleCount = pkg.readInt();
      this._inhaleCount = pkg.readInt();
      this.drawNote(this._inhaleCount, this._maxInhaleCount);
    }
  }

  addEvent(): void {
    this._giveup.addEventListener(MouseEvent.CLICK, $m(this, "__giveup"));
    this._giveup.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__giveupOver"));
    this._giveup.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__giveupOut"));
  }

  __giveupOut(event: MouseEvent): void {
    if (this._giveup) {
      this._giveup.gotoAndStop("up");
    }
  }

  __giveupOver(event: MouseEvent): void {
    if (this._giveup) {
      this._giveup.gotoAndStop("over");
    }
  }

  __giveup(event: MouseEvent): void {
    event.stopPropagation();
    this._giveup.removeEventListener(MouseEvent.CLICK, $m(this, "__giveup"));
    this._giveup.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__giveupOver"));
    this._giveup.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__giveupOut"));
    this._giveup.removeEventListener(Event.ENTER_FRAME, $m(this, "__giveupFrame"));
    this._giveup.mouseEnabled = false;
    this._giveup.addEventListener(Event.ENTER_FRAME, $m(this, "__giveupFrame"));
    this._giveup.gotoAndPlay("out");
    SoundManager.instance.play("160");
    this._scene.selfPlayer.doAction("stand");
  }

  __giveupFrame(event: Event): void {
    var movie: MovieClip = $as(event.currentTarget, MovieClip);
    if (movie.currentFrame >= movie.totalFrames) {
      movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__giveupFrame"));
      movie.stop();
      this.complete();
    }
  }

  complete(): void {
    LittleGameManager.Instance.cancelInhaled(this._target.id);
    this._scene.removeObject(this);
  }

  removeEvent(): void {
    this._giveup.removeEventListener(MouseEvent.CLICK, $m(this, "__giveup"));
    this._giveup.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__giveupOver"));
    this._giveup.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__giveupOut"));
    this._giveup.removeEventListener(Event.ENTER_FRAME, $m(this, "__giveupFrame"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._giveup);
    this._giveup = null;
    ObjectUtils.disposeObject(this._noteShape);
    this._noteShape = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BoguGiveUp, "littleGame.object.BoguGiveUp", {
  implements: [ILittleObject],
  fields(this: BoguGiveUp) {
    this._giveup ??= null;
    this._scene ??= null;
    this._id ??= 0;
    this._target ??= null;
    this._maxInhaleCount = 5;
    this._inhaleCount = 0;
    this._noteShape ??= null;
  },
  describe: "a:type:String:readonly;a:id:int:readonly",
});
