// Gerado de `petsBag/petsAdvanced/PetsFormView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PetItemEvent } from "../event/PetItemEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { PetsFormPetsItem } from "./PetsFormPetsItem";
import type { PetsFormData } from "../data/PetsFormData";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class PetsFormView extends Sprite {
  declare _bg: Bitmap;
  declare _shiner: Bitmap;
  declare _lifeGuard: FilterFrameText;
  declare _absorbHurt: FilterFrameText;
  declare _prePageBtn: SimpleBitmapButton;
  declare _nextPageBtn: SimpleBitmapButton;
  declare _currentPageInput: Scale9CornerImage;
  declare _currentPage: FilterFrameText;
  declare _page: number;
  declare _petsVec: PetsFormPetsItem[];

  constructor() {
    super();
    $init(this);
    this.initData();
    this.initView();
    this.initEvent();
    this.sendPkg();
  }

  sendPkg(): void {
    SocketManager.Instance.out.sendPetFormInfo();
  }

  initData(): void {
    this._petsVec = [];
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("petsBag.form.bg");
    this.addChild(this._bg);
    this._lifeGuard = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.lifeGuardText");
    this.addChild(this._lifeGuard);
    this._absorbHurt = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.lifeGuardText");
    PositionUtils.setPos(this._absorbHurt, "petsBag.form.absorbHurtPos");
    this.addChild(this._absorbHurt);
    this._prePageBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.prePageBtn");
    this.addChild(this._prePageBtn);
    this._nextPageBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.nextPageBtn");
    this.addChild(this._nextPageBtn);
    this._currentPageInput = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.currentPageInput");
    this.addChild(this._currentPageInput);
    this._currentPage = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.currentPage");
    this.addChild(this._currentPage);
  }

  creatPetsView(): void {
    var _loc2_: PetsFormPetsItem = null;
    _loc2_ = null;
    var _loc3_: PetsFormData = null;
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.PetsFormPetsItem");
      if (_loc1_ < 3) {
        _loc2_.x = 34 + 180 * _loc1_;
        _loc2_.y = 95;
      }
      else {
        _loc2_.x = 34 + 180 * (_loc1_ - 3);
        _loc2_.y = 243;
      }
      _loc3_ = null;
      if (_loc1_ < PetsAdvancedManager.Instance.formDataList.length) {
        _loc3_ = PetsAdvancedManager.Instance.formDataList[_loc1_];
        if (_loc3_.TemplateID == PlayerManager.Instance.Self.PetsID) {
          _loc3_.ShowBtn = 2;
        }
      }
      _loc2_.setInfo(_loc1_, _loc3_);
      _loc2_.addEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__onClickPetsItem"));
      this.addChild(_loc2_);
      this._petsVec.push(_loc2_);
      _loc1_++;
    }
    this._shiner = ComponentFactory.Instance.creat("petsBag.form.clickPets");
    this.setShinerPos(0);
    this.addChild(this._shiner);
    this.setItemInfo();
  }

  __onClickPetsItem(param1: PetItemEvent): void {
    var _loc2_: number = int(param1.data.id);
    this.setShinerPos(_loc2_);
  }

  setShinerPos(param1: number): void {
    param1 |= 0;
    this._shiner.x = this._petsVec[param1].x - 4;
    this._shiner.y = this._petsVec[param1].y - 4;
  }

  setItemInfo(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._petsVec.length) {
      if (this._petsVec[_loc3_].info && this._petsVec[_loc3_].info.State == 1) {
        _loc1_ += this._petsVec[_loc3_].info.HeathUp;
        _loc2_ += this._petsVec[_loc3_].info.DamageReduce;
      }
      _loc3_++;
    }
    this._lifeGuard.text = LanguageMgr.GetTranslation("petsBag.form.petsListGuardTxt", _loc1_);
    this._absorbHurt.text = LanguageMgr.GetTranslation("petsBag.form.petsabsorbHurtTxt", _loc2_);
  }

  initEvent(): void {
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPrePageClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onNextPageClick"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_FORMINFO, $m(this, "__onGetPetsFormInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_FOLLOW, $m(this, "__onPetsFollowOrCall"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_WAKE, $m(this, "__onPetsWake"));
  }

  __onPrePageClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (this._page > 1) {
      --this._page;
      this.setPageInfo();
    }
  }

  __onNextPageClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (6 * this._page < PetsAdvancedManager.Instance.formDataList.length) {
      ++this._page;
      this.setPageInfo();
    }
  }

  setPageInfo(): void {
    var _loc2_: number = 0;
    var _loc3_: PetsFormData = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._petsVec.length) {
      _loc2_ = 6 * (this._page - 1) + _loc1_;
      _loc3_ = null;
      if (_loc2_ < PetsAdvancedManager.Instance.formDataList.length) {
        _loc3_ = PetsAdvancedManager.Instance.formDataList[_loc2_];
      }
      this._petsVec[_loc1_].setInfo(_loc1_, _loc3_);
      _loc1_++;
    }
  }

  __onGetPetsFormInfo(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = _loc2_.readInt();
      _loc6_ = PetsAdvancedManager.Instance.getFormDataIndexByTempId(_loc5_);
      PetsAdvancedManager.Instance.formDataList[_loc6_].State = 1;
      PetsAdvancedManager.Instance.formDataList[_loc6_].ShowBtn = 1;
      _loc4_++;
    }
    this.creatPetsView();
  }

  __onPetsWake(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = PetsAdvancedManager.Instance.getFormDataIndexByTempId(_loc3_);
    PetsAdvancedManager.Instance.formDataList[_loc4_].State = 1;
    this.resetItemInfo(_loc3_, 1, _loc4_);
    var _loc5_: number = 0;
    while (_loc5_ < this._petsVec.length) {
      if (this._petsVec[_loc5_].info) {
        if (this._petsVec[_loc5_].info.TemplateID == _loc3_) {
          this._petsVec[_loc5_].addPetBitmap(PetsAdvancedManager.Instance.formDataList[_loc4_].Appearance);
          break;
        }
      }
      _loc5_++;
    }
  }

  __onPetsFollowOrCall(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    if (_loc4_ != -1) {
      _loc5_ = PetsAdvancedManager.Instance.getFormDataIndexByTempId(_loc4_);
      this.resetItemInfo(_loc4_, !!_loc3_ ? int(int(2)) : int(int(1)), _loc5_);
      PlayerManager.Instance.Self.PetsID = !!_loc3_ ? int(int(_loc4_)) : int(int(-1));
      if (_loc3_) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("petsBag.form.petsFollowStateTxt"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("petsBag.form.petsCallBackTxt"));
      }
    }
  }

  resetItemInfo(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    this.setItemInfo();
    PetsAdvancedManager.Instance.formDataList[param3].ShowBtn = param2;
    var _loc4_: number = 0;
    while (_loc4_ < this._petsVec.length) {
      if (this._petsVec[_loc4_].info) {
        if (this._petsVec[_loc4_].info.TemplateID == param1) {
          this._petsVec[_loc4_].setInfo(_loc4_, PetsAdvancedManager.Instance.formDataList[param3]);
        }
        else if (this._petsVec[_loc4_].showBtn == 2) {
          this._petsVec[_loc4_].showBtn = 1;
        }
      }
      _loc4_++;
    }
  }

  removeEvent(): void {
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPrePageClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onNextPageClick"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_FORMINFO, $m(this, "__onGetPetsFormInfo"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_FOLLOW, $m(this, "__onPetsFollowOrCall"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_WAKE, $m(this, "__onPetsWake"));
  }

  deletePets(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._petsVec.length) {
      if (this._petsVec[_loc1_]) {
        this._petsVec[_loc1_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__onClickPetsItem"));
        this._petsVec[_loc1_].dispose();
        this._petsVec[_loc1_] = null;
      }
      _loc1_++;
    }
    this._petsVec.length = 0;
    this._petsVec = null;
  }

  dispose(): void {
    this.removeEvent();
    this.deletePets();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    if (this._lifeGuard) {
      this._lifeGuard.dispose();
      this._lifeGuard = null;
    }
    if (this._absorbHurt) {
      this._absorbHurt.dispose();
      this._absorbHurt = null;
    }
    if (this._prePageBtn) {
      this._prePageBtn.dispose();
      this._prePageBtn = null;
    }
    if (this._nextPageBtn) {
      this._nextPageBtn.dispose();
      this._nextPageBtn = null;
    }
    if (this._currentPageInput) {
      this._currentPageInput.dispose();
      this._currentPageInput = null;
    }
    if (this._currentPage) {
      this._currentPage.dispose();
      this._currentPage = null;
    }
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.removeChildAllChildren(this);
  }

}
$class(PetsFormView, "petsBag.petsAdvanced.PetsFormView", {
  implements: [Disposeable],
  fields(this: PetsFormView) {
    this._bg ??= null;
    this._shiner ??= null;
    this._lifeGuard ??= null;
    this._absorbHurt ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._currentPageInput ??= null;
    this._currentPage ??= null;
    this._page = 1;
    this._petsVec ??= null;
  },
});
