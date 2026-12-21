// Gerado de `game/objects/SimpleBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { SimpleObject } from "./SimpleObject";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SmallBox } from "../view/smallMap/SmallBox";
import { PhysicsLayer } from "../../phy/object/PhysicsLayer";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { GhostBoxModel } from "./GhostBoxModel";
import { GameManager } from "../GameManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { SimpleBomb } from "./SimpleBomb";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SmallObject } from "../../phy/object/SmallObject";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { Living } from "../model/Living";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";

export class SimpleBox extends SimpleObject {
  declare _dieMC: MovieClipWrapper;
  declare _box: ScaleFrameImage;
  declare _ghostBox: MovieClip;
  declare _smallBox: SmallObject;
  declare _isGhostBox: boolean;
  declare _subType: number;
  declare _localVisible: boolean;
  declare _constainer: DisplayObjectContainer;
  declare _self: LocalPlayer;
  declare _visible: boolean;

  constructor(param1: number, param2: string, param3: number = 1) {
    param1 |= 0; param3 |= 0;
    super(param1, 1, param2, "");
    this._subType = param3;
    this.x = this.x;
    this.y = this.y;
    this._canCollided = true;
    if (this.isGhost) {
      this.setCollideRect(-8, -8, 16, 16);
    }
    else {
      this.setCollideRect(-15, -15, 30, 30);
    }
    this._smallBox = new SmallBox();
    this._isGhostBox = false;
    if (this.isGhost) {
      this._canCollided = this.visible = !this._self.isLiving;
      this.smallView.visible = false;
    }
    else {
      this.smallView.visible = this._canCollided = this.visible = this._self.isLiving;
    }
    this.addEvent();
  }

  get smallView(): SmallObject {
    return this._smallBox;
  }

  get layer(): number {
    if (this._isGhostBox) {
      return PhysicsLayer.GhostBox;
    }
    return super.layer;
  }

  addEvent(): void {
    if (this._self.isLiving) {
      this._self.addEventListener(LivingEvent.DIE, $m(this, "__onSelfPlayerDie"));
    }
  }

  __click(param1: MouseEvent): void {
    if (this.parent) {
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
    }
  }

  removeEvent(): void {
    this._self.removeEventListener(LivingEvent.DIE, $m(this, "__onSelfPlayerDie"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    if (this._dieMC) {
      this._dieMC.removeEventListener(Event.COMPLETE, $m(this, "__boxDieComplete"));
    }
  }

  get isGhost(): boolean {
    return this._subType > 1;
  }

  get subType(): number {
    return this._subType;
  }

  get psychic(): number {
    return GhostBoxModel.getInstance().getPsychicByType(this._subType);
  }

  setIsGhost(param1: boolean): void {
    if (param1 == this._isGhostBox) {
      return;
    }
    this._isGhostBox = param1;
    if (!this._isGhostBox == GameManager.Instance.Current.selfGamePlayer.isLiving) {
      this.visible = true;
    }
    else {
      this.visible = false;
    }
  }

  pickByLiving(param1: Living): void {
    param1.pick(this);
    if (!this._self.isLiving) {
      SoundManager.instance.play("018");
    }
    this.die();
  }

  creatMovie(param1: string): void {
    if (this.isGhost) {
      this._ghostBox = $as(ClassUtils.CreatInstance("asset.game.GhostBox" + (this._subType - 1)), MovieClip);
      this._ghostBox.mouseChildren = this._ghostBox.mouseEnabled = false;
      this._ghostBox.visible = this.isGhost;
      this._ghostBox.x = this._ghostBox.y = 4;
      this._ghostBox.gotoAndPlay("stand");
      this.addChild(this._ghostBox);
    }
    else {
      this._box = ComponentFactory.Instance.creatComponentByStylename("asset.game.simpleBoxPicAsset");
      this._box.x = -this._box.width >> 1;
      this._box.y = -this._box.height >> 1;
      this._box.setFrame(int(param1));
      this.addChild(this._box);
    }
  }

  setContainer(param1: DisplayObjectContainer): void {
    this._constainer = param1;
    if (super.visible) {
      if (this.isGhost) {
        if (!this._self.isLiving && !this.parent) {
          this._constainer.addChild(this);
        }
      }
      else {
        this._constainer.addChild(this);
      }
    }
  }

  set visible(param1: boolean) {
    if (!this._self.isLiving) {
      if (this.isGhost && RoomManager.Instance.current && RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) {
        super.visible = param1 && this.isGhost;
      }
      else {
        super.visible = param1 && this.isGhost;
      }
    }
    else {
      super.visible = param1 && !this.isGhost;
    }
  }

  collidedByObject(param1: PhysicalObj): void {
    if ($is(param1, SimpleBomb)) {
      (param1 as SimpleBomb).owner.pick(this);
      if (!this.isGhost && this._self.isLiving) {
        SoundManager.instance.play("018");
      }
      this.die();
    }
  }

  die(): void {
    var _loc1_: MovieClip = null;
    if (!this._isLiving) {
      return;
    }
    this._canCollided = false;
    if (this.visible) {
      if (this.isGhost) {
        _loc1_ = $as(ClassUtils.CreatInstance("asset.game.GhostBoxDie"), MovieClip);
        if (this._ghostBox && this._ghostBox.parent) {
          this._ghostBox.stop();
          this._ghostBox.parent.removeChild(this._ghostBox);
        }
      }
      else {
        _loc1_ = $as(ClassUtils.CreatInstance("asset.game.pickBoxAsset"), MovieClip);
        if (this._box && this._box.parent) {
          this._box.parent.removeChild(this._box);
        }
      }
      this._dieMC = new MovieClipWrapper(_loc1_, true, true);
      this._dieMC.addEventListener(Event.COMPLETE, $m(this, "__boxDieComplete"));
      this.addChild(this._dieMC.movie);
      this.smallView.visible = false;
    }
    super.die();
  }

  __boxDieComplete(param1: Event): void {
    if (this._dieMC) {
      this._dieMC.removeEventListener(Event.COMPLETE, $m(this, "__boxDieComplete"));
      this.dispose();
    }
  }

  isBox(): boolean {
    return true;
  }

  get canCollided(): boolean {
    if (this.isGhost) {
      return !this._self.isLiving;
    }
    return this._canCollided;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._dieMC);
    this._dieMC = null;
    ObjectUtils.disposeObject(this._smallBox);
    this._smallBox = null;
    ObjectUtils.disposeObject(this._ghostBox);
    this._ghostBox = null;
    ObjectUtils.disposeObject(this._box);
    this._box = null;
    this._self = null;
    super.dispose();
  }

  playAction(param1: string): void {
    switch (param1) {
      case "BoxNormal":
        this._box.visible = true;
        this.setIsGhost(false);
        break;
      case "BoxColorChanged":
        if (this._box) {
          this._box.visible = false;
        }
        this.setIsGhost(true);
        break;
      case "BoxColorRestored":
        if (this._box) {
          this._box.visible = false;
        }
        this.setIsGhost(true);
    }
  }

  __onSelfPlayerDie(param1: Event): void {
    if (!this._self.isLast) {
      this.visible = this.isGhost;
    }
  }

  get visible(): any { return super.visible; }
  set canCollided(value: any) { super.canCollided = value; }
}
$class(SimpleBox, "game.objects.SimpleBox", {
  fields(this: SimpleBox) {
    this._dieMC ??= null;
    this._box ??= null;
    this._ghostBox ??= null;
    this._smallBox ??= null;
    this._isGhostBox ??= false;
    this._subType = 0;
    this._localVisible = true;
    this._constainer ??= null;
    this._self ??= null;
    this._visible = true;
    this._self = GameManager.Instance.Current.selfGamePlayer;
  },
  describe: "a:smallView:phy.object::SmallObject:readonly;a:layer:int:readonly;a:isGhost:Boolean:readonly;a:subType:int:readonly;a:psychic:int:readonly;a:visible:Boolean:writeonly;a:canCollided:Boolean:readonly",
});
