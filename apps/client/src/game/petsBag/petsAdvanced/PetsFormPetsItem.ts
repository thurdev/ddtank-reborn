// Gerado de `petsBag/petsAdvanced/PetsFormPetsItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { PetItemEvent } from "../event/PetItemEvent";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { PetsFormData } from "../data/PetsFormData";

export class PetsFormPetsItem extends Component {
  declare _bg: ScaleFrameImage;
  declare _pet: Sprite;
  declare _petsName: FilterFrameText;
  declare _followBtn: TextButton;
  declare _wakeBtn: TextButton;
  declare _callBackBtn: TextButton;
  declare _showBtnFlag: number;
  declare _info: PetsFormData;
  declare _itemId: number;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsBg");
    this.addChild(this._bg);
    this.width = this._bg.width;
    this.height = this._bg.height;
    this._pet = new Sprite();
    PositionUtils.setPos(this._pet, "petsBag.form.petsPos");
    this.addChild(this._pet);
    this._petsName = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsNameTxt");
    this.addChild(this._petsName);
    this._followBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.followBtn");
    this._followBtn.text = LanguageMgr.GetTranslation("petsBag.form.petsFollowTxt");
    this._followBtn.visible = false;
    this.addChild(this._followBtn);
    this._wakeBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.followBtn");
    this._wakeBtn.text = LanguageMgr.GetTranslation("petsBag.form.petsWakeTxt");
    this._wakeBtn.visible = false;
    this.addChild(this._wakeBtn);
    this._callBackBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.callBackBtn");
    this._callBackBtn.text = LanguageMgr.GetTranslation("ddt.pets.unfight");
    this._callBackBtn.visible = false;
    this.addChild(this._callBackBtn);
  }

  initEvent(): void {
    this._followBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onFollowClick"));
    this._wakeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onWakeClick"));
    this._callBackBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onCallBackClick"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
  }

  setInfo(param1: number, param2: PetsFormData): void {
    param1 |= 0;
    var _loc3_: any = null;
    this._itemId = param1;
    this._info = param2;
    if (param2) {
      _loc3_ = new Object();
      _loc3_.title = param2.Name;
      _loc3_.isActive = param2.State == 1;
      _loc3_.state = param2.State == 1 ? LanguageMgr.GetTranslation("petsBag.form.petsWakeTxt") : LanguageMgr.GetTranslation("petsBag.form.petsUnWakeTxt");
      _loc3_.activeValue = param2.Name + LanguageMgr.GetTranslation("petsBag.form.petsWakeCard");
      _loc3_.propertyValue = LanguageMgr.GetTranslation("petsBag.form.petsListGuardTxt", param2.HeathUp) + "\n" + LanguageMgr.GetTranslation("petsBag.form.petsabsorbHurtTxt", param2.DamageReduce);
      _loc3_.getValue = LanguageMgr.GetTranslation("petsBag.form.petsCrypt").toString().split(",")[param1];
      this.tipData = _loc3_;
      this.tipDirctions = "2,1";
      this.showBtn = param2.ShowBtn;
      this._petsName.text = param2.Name;
      if (this._pet.numChildren == 0) {
        this.addPetBitmap(param2.Appearance);
      }
    }
    else {
      this.showBtn = 0;
    }
  }

  addPetBitmap(param1: string): void {
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.petsFormPath(param1, this.showBtn == 3 ? int(int(2)) : int(int(1))), BaseLoader.BITMAP_LOADER);
    _loc2_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    LoaderManager.Instance.startLoad(_loc2_, true);
  }

  __onComplete(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = param1.loader;
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    _loc2_.content.x = -_loc2_.content.width / 2;
    _loc2_.content.y = -_loc2_.content.height;
    ObjectUtils.disposeAllChildren(this._pet);
    this._pet.addChild(_loc2_.content);
  }

  __onFollowClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    SocketManager.Instance.out.sendPetFollowOrCall(true, this._info.TemplateID);
  }

  __onCallBackClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    SocketManager.Instance.out.sendPetFollowOrCall(false, this._info.TemplateID);
  }

  __onWakeClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    SocketManager.Instance.out.sendPetWake(this._info.TemplateID);
  }

  __onMouseClick(param1: MouseEvent): void {
    if (this._bg.getFrame < 2) {
      SoundManager.instance.playButtonSound();
      this.dispatchEvent(new PetItemEvent(PetItemEvent.ITEM_CLICK, { "id": this._itemId }));
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    this.setBtnVisible(false);
  }

  __onMouseOver(param1: MouseEvent): void {
    this.setBtnVisible(true);
  }

  setBtnVisible(param1: boolean): void {
    if (this._showBtnFlag == 1) {
      this._followBtn.visible = param1;
    }
    else if (this._showBtnFlag == 2) {
      this._callBackBtn.visible = param1;
    }
    else if (this._showBtnFlag == 3) {
      this._wakeBtn.visible = param1;
    }
  }

  set showBtn(param1: number) {
    param1 |= 0;
    this._showBtnFlag = param1;
    this.mouseChildren = this.mouseEnabled = true;
    this._bg.setFrame(1);
    if (param1 == 1) {
      this._callBackBtn.visible = false;
      this._wakeBtn.visible = false;
    }
    else if (param1 == 2) {
      this._followBtn.visible = false;
      this._wakeBtn.visible = false;
    }
    else if (param1 == 3) {
      this._followBtn.visible = false;
      this._callBackBtn.visible = false;
    }
    else {
      this._callBackBtn.visible = false;
      this._followBtn.visible = false;
      this._wakeBtn.visible = false;
      this._bg.setFrame(2);
      this.mouseChildren = this.mouseEnabled = false;
    }
  }

  get showBtn(): number {
    return this._showBtnFlag;
  }

  removeEvent(): void {
    this._followBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onFollowClick"));
    this._wakeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onWakeClick"));
    this._callBackBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onCallBackClick"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._petsName);
    this._petsName = null;
    ObjectUtils.disposeObject(this._followBtn);
    this._followBtn = null;
    ObjectUtils.disposeObject(this._wakeBtn);
    this._wakeBtn = null;
    ObjectUtils.disposeObject(this._callBackBtn);
    this._callBackBtn = null;
    if (this._pet) {
      ObjectUtils.disposeAllChildren(this._pet);
      ObjectUtils.disposeObject(this._pet);
      this._pet = null;
    }
    this._info = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

  get info(): PetsFormData {
    return this._info;
  }

}
$class(PetsFormPetsItem, "petsBag.petsAdvanced.PetsFormPetsItem", {
  implements: [Disposeable],
  fields(this: PetsFormPetsItem) {
    this._bg ??= null;
    this._pet ??= null;
    this._petsName ??= null;
    this._followBtn ??= null;
    this._wakeBtn ??= null;
    this._callBackBtn ??= null;
    this._showBtnFlag ??= 0;
    this._info ??= null;
    this._itemId ??= 0;
  },
  describe: "a:showBtn:int:readwrite;a:info:petsBag.data::PetsFormData:readonly",
});
