// Gerado de `petsBag/view/item/SkillItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { IDragable } from "../../../ddt/interfaces/IDragable";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { Point } from "@ddt/flash/geom/Point";
import { Shape } from "@ddt/flash/display/Shape";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PetSkill } from "../../../pet/date/PetSkill";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../../ddt/manager/PathManager";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PetItemEvent } from "../../event/PetItemEvent";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { PetBagController } from "../../controller/PetBagController";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import type { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";

export class SkillItem extends Component {
  declare _info: PetSkillTemplateInfo;
  declare _skillIcon: DisplayObject;
  declare _iconPos: Point;
  declare _isLock: boolean;
  declare _lockImg: DisplayObject;
  declare _lockLvImg: DisplayObject;
  declare _index: number;
  declare _canDrag: boolean;
  declare _isWatch: boolean;
  declare _tipInfo: ToolPropInfo;
  declare _mask: Shape;
  declare _bg: DisplayObject;
  declare _quickShortKey: Bitmap;
  declare DoubleClickEnabled: boolean;
  declare _skillID: number;

  static readonly ZOOMVALUE: number = 0.5;

  constructor(param1: PetSkillTemplateInfo, param2: number, param3: boolean = false, param4: boolean = false) {
    param2 |= 0;
    super();
    this._canDrag = param3;
    this._isWatch = param4;
    this._index = param2;
    this._info = param1;
    this._iconPos = new Point();
    this.initView();
    this.initEvent();
  }

  set skillID(param1: number) {
    param1 |= 0;
    this.info = null;
    this._skillID = param1;
    ShowTipManager.Instance.removeTip(this);
    if (param1 < 0) {
      this.isLock = true;
    }
    else if (param1 == 0) {
      this.isLock = false;
    }
    else {
      this.info = new PetSkill(param1);
      ShowTipManager.Instance.addTip(this);
    }
  }

  get tipStyle(): string {
    return "ddt.view.tips.PetSkillCellTip";
  }

  get tipData(): any {
    return this._info;
  }

  get skillID(): number {
    return this._skillID;
  }

  get iconPos(): Point {
    return this._iconPos;
  }

  set iconPos(param1: Point) {
    this._iconPos = param1;
    this.updateSize();
  }

  initView(): void {
    if (this._canDrag) {
      this._bg = ComponentFactory.Instance.creatCustomObject("petsBag.skillItemBG");
      this.addChild(this._bg);
    }
    this.tipDirctions = "5,2,7,1,6,4";
    this.tipGapH = 20;
    this.tipGapV = 20;
    this.graphics.beginFill(16711680, 0);
    this.graphics.drawCircle(17.5, 17.5, 17);
    this.graphics.endFill();
    this._mask = new Shape();
    this._mask.graphics.beginFill(16711680, 0);
    this._mask.graphics.drawCircle(17.5, 17.5, 17);
    this._mask.graphics.endFill();
    this._mask.visible = !this._canDrag;
    this.buttonMode = true;
    if (this._index == 4) {
      this._lockImg = ComponentFactory.Instance.creat("assets.petsBag.lock");
    }
    else {
      this._lockImg = ComponentFactory.Instance.creat("assets.petsBag.lockLv");
    }
    this.addChild(this._lockImg);
    this._lockImg.visible = !this._canDrag;
    if (this._info) {
      this._skillIcon = new BitmapLoaderProxy(PathManager.solveSkillPicUrl(this._info.Pic));
      this.addChild(this._skillIcon);
      this._lockImg.visible = false;
      this.updateSize();
    }
    this.addQuictShortKey();
  }

  initEvent(): void {
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.DoubleClickEnabled) {
      return;
    }
    SoundManager.instance.play("008");
    if (this.info == null) {
      return;
    }
    this.dispatchEvent(new PetItemEvent(PetItemEvent.ITEM_CLICK, this));
  }

  __clickHandler(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    if (this._canDrag && this._info && !this._isWatch) {
      DragManager.startDrag(this, null, this.creatDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE);
    }
  }

  removeEvent(): void {
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
  }

  updateSize(): void {
    if (this._skillIcon) {
      this._skillIcon.x = this._iconPos.x;
      this._skillIcon.y = this._iconPos.y;
      if (this._canDrag) {
        this._skillIcon.scaleX = this._skillIcon.scaleY = SkillItem.ZOOMVALUE;
      }
    }
  }

  set isLock(param1: boolean) {
    this._isLock = param1;
    this.grayFilters = this._isLock;
    this._lockImg.visible = this._isLock;
    if (this._quickShortKey) {
      this._quickShortKey.visible = !this._isLock;
    }
  }

  get isLock(): boolean {
    return this._isLock;
  }

  get index(): number {
    return this._index;
  }

  set index(param1: number) {
    param1 |= 0;
    this._index = param1;
  }

  get info(): PetSkillTemplateInfo {
    return this._info;
  }

  set info(param1: PetSkillTemplateInfo) {
    this._info = param1;
    ObjectUtils.disposeObject(this._skillIcon);
    this._skillIcon = null;
    this._tipData = null;
    if (this._info) {
      this.isLock = false;
      this._skillIcon = new BitmapLoaderProxy(PathManager.solveSkillPicUrl(this._info.Pic), new Rectangle(0, 0, 35, 35));
      this._skillIcon.mask = this._mask;
      this.addChild(this._skillIcon);
      this.addChild(this._mask);
      this.addQuictShortKey();
      this.updateSize();
    }
  }

  addQuictShortKey(): void {
    if (!this._canDrag && !this._quickShortKey && !this._isLock) {
      this._quickShortKey = ComponentFactory.Instance.creatBitmap("assets.petsBag.Q" + this._index.toString());
      this.addChild(this._quickShortKey);
    }
  }

  set grayFilters(param1: boolean) {
    if (param1) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
  }

  getSource(): IDragable {
    return this;
  }

  dragStop(param1: DragEffect): void {
    SoundManager.instance.play("008");
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: SkillItem = $as(param1.source, SkillItem);
    if (_loc2_ && !this._canDrag) {
      SocketManager.Instance.out.sendEquipPetSkill(PetBagController.instance().petModel.currentPetInfo.Place, _loc2_.info.ID, this._index);
      if (PetBagController.instance().petModel.petGuildeOptionOnOff.get(ArrowType.CHOOSE_PET_SKILL) > 0) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_PET_SKILL);
        PetBagController.instance().petModel.petGuildeOptionOnOff.set(ArrowType.CHOOSE_PET_SKILL, 0);
      }
    }
  }

  creatDragImg(): DisplayObject {
    var _loc1_: Bitmap = null;
    _loc1_ = new Bitmap(new BitmapData(this._skillIcon.width / this._skillIcon.scaleX, this._skillIcon.height / this._skillIcon.scaleY, true, 4294967295));
    _loc1_.bitmapData.draw(this._skillIcon);
    _loc1_.scaleX = 0.75;
    _loc1_.scaleY = 0.75;
    return _loc1_;
  }

  get height(): number {
    return !!Boolean(this._bg) ? Number(Number(this._bg.height)) : Number(Number(0));
  }

  get width(): number {
    return !!Boolean(this._bg) ? Number(Number(this._bg.width)) : Number(Number(0));
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    ObjectUtils.disposeObject(this._skillIcon);
    this._skillIcon = null;
    ObjectUtils.disposeObject(this._lockImg);
    this._lockImg = null;
    ObjectUtils.disposeObject(this._lockLvImg);
    this._lockLvImg = null;
    this._info = null;
    this._index = 0;
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
  }

  set tipStyle(value: any) { super.tipStyle = value; }
  set tipData(value: any) { super.tipData = value; }
  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(SkillItem, "petsBag.view.item.SkillItem", {
  implements: [IDragable, IAcceptDrag],
  fields(this: SkillItem) {
    this._info ??= null;
    this._skillIcon ??= null;
    this._iconPos ??= null;
    this._isLock ??= false;
    this._lockImg ??= null;
    this._lockLvImg ??= null;
    this._index ??= 0;
    this._canDrag ??= false;
    this._isWatch ??= false;
    this._tipInfo ??= null;
    this._mask ??= null;
    this._bg ??= null;
    this._quickShortKey ??= null;
    this.DoubleClickEnabled = false;
    this._skillID = -1;
  },
  describe: "v:DoubleClickEnabled:Boolean;a:skillID:int:readwrite;a:tipStyle:String:readonly;a:tipData:Object:readonly;a:iconPos:flash.geom::Point:readwrite;a:isLock:Boolean:readwrite;a:index:int:readwrite;a:info:pet.date::PetSkillTemplateInfo:readwrite;a:grayFilters:Boolean:writeonly;a:height:Number:readonly;a:width:Number:readonly",
});
