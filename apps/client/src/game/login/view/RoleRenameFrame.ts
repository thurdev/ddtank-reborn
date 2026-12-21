// Gerado de `login/view/RoleRenameFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m, XML, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { ReworkNameAnalyzer } from "../../ddt/data/analyze/ReworkNameAnalyzer";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { LoginRenameAnalyzer } from "../../ddt/data/analyze/LoginRenameAnalyzer";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { CrytoUtils } from "../../ddt/utils/CrytoUtils";
import { Version } from "../../ddt/Version";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { Role } from "../../ddt/data/Role";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { RequestLoader } from "../../com/pickgliss/loader/RequestLoader";
import type { AccountInfo } from "../../ddt/data/AccountInfo";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class RoleRenameFrame extends Frame {
  declare _nicknameBack: Bitmap;
  declare _nicknameField: FilterFrameText;
  declare _nicknameLabel: FilterFrameText;
  declare _modifyButton: BaseButton;
  declare _resultString: string;
  declare _resultField: FilterFrameText;
  declare _disenabelFilter: ColorMatrixFilter;
  declare _tempPass: string;
  declare _roleInfo: Role;
  declare _path: string;
  declare _checkPath: string;
  declare _complete: boolean;
  declare _isCanRework: boolean;
  declare _state: string;
  declare _newName: string;

  static w: string = "abcdefghijklmnopqrstuvwxyz";
  static readonly Aviable: string = "aviable";
  static readonly UnAviable: string = "unaviable";
  static readonly Input: string = "input";

  constructor() {
    super();
    this.configUi();
    this.addEvent();
  }

  configUi(): void {
    this._disenabelFilter = ComponentFactory.Instance.model.getSet("login.ChooseRole.DisenableGF");
    this.titleStyle = "login.Title";
    this.titleText = LanguageMgr.GetTranslation("tank.loginstate.characterModify");
    this._nicknameBack = ComponentFactory.Instance.creatBitmap("login.Rename.NicknameBackground");
    this.addToContent(this._nicknameBack);
    this._nicknameLabel = ComponentFactory.Instance.creatComponentByStylename("login.Rename.NicknameLabel");
    this._nicknameLabel.text = LanguageMgr.GetTranslation("tank.loginstate.characterModify");
    this.addToContent(this._nicknameLabel);
    this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("login.Rename.NicknameInput");
    this.addToContent(this._nicknameField);
    this._resultField = ComponentFactory.Instance.creatComponentByStylename("login.Rename.RenameResult");
    this.addToContent(this._resultField);
    this._modifyButton = ComponentFactory.Instance.creatComponentByStylename("login.Rename.ModifyButton");
    this.addToContent(this._modifyButton);
    this._modifyButton.enable = false;
    this._modifyButton.filters = [this._disenabelFilter];
    this.state = RoleRenameFrame.Input;
  }

  addEvent(): void {
    this._modifyButton.addEventListener(MouseEvent.CLICK, $m(this, "__onModifyClick"));
    this._nicknameField.addEventListener(Event.CHANGE, $m(this, "__onTextChange"));
  }

  removeEvent(): void {
    if (this._modifyButton) {
      this._modifyButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onModifyClick"));
    }
    if (this._nicknameField) {
      this._nicknameField.removeEventListener(Event.CHANGE, $m(this, "__onTextChange"));
    }
  }

  __onTextChange(param1: Event): void {
    this.state = RoleRenameFrame.Input;
    if (this._nicknameField.text == "" || !this._nicknameField.text) {
      if (this._modifyButton.enable) {
        this._modifyButton.enable = false;
        this._modifyButton.filters = [this._disenabelFilter];
      }
    }
    else if (!this._modifyButton.enable) {
      this._modifyButton.enable = true;
      this._modifyButton.filters = null;
    }
  }

  __onModifyClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._modifyButton.enable) {
      this._modifyButton.enable = false;
      this._modifyButton.filters = [this._disenabelFilter];
    }
    this._newName = this._nicknameField.text;
    var _loc2_: BaseLoader = this.createCheckLoader(this._checkPath, $m(this, "checkCallBack"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  createCheckLoader(param1: string, param2: Function): BaseLoader {
    var _loc3_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc3_, "id", PlayerManager.Instance.Self.ID);
    $dset(_loc3_, "NickName", this._newName);
    var _loc4_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(param1), BaseLoader.REQUEST_LOADER, _loc3_);
    _loc4_.analyzer = new ReworkNameAnalyzer(param2);
    _loc4_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc4_);
    return _loc4_;
  }

  createModifyLoader(param1: string, param2: URLVariables, param3: string, param4: Function): RequestLoader {
    var _loc5_: RequestLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(param1), BaseLoader.REQUEST_LOADER, param2);
    _loc5_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadLoginError"));
    var _loc6_: LoginRenameAnalyzer = new LoginRenameAnalyzer(param4);
    _loc6_.tempPassword = param3;
    _loc5_.analyzer = _loc6_;
    return _loc5_;
  }

  __onLoadLoginError(param1: LoaderEvent): void {
  }

  checkCallBack(param1: ReworkNameAnalyzer): void {
    var _loc2_: XML = param1.result;
    if (_loc2_.attribute("value").toString() == "true") {
      this.state = RoleRenameFrame.Aviable;
      this._resultField.text = String(_loc2_.attribute("message"));
      this.doRename();
    }
    else {
      this._resultField.text = String(_loc2_.attribute("message"));
      this.state = RoleRenameFrame.UnAviable;
    }
  }

  renameCallBack(param1: LoginRenameAnalyzer): void {
    var _loc2_: XML = param1.result;
    if (_loc2_.attribute("value").toString() == "true") {
      this.state = RoleRenameFrame.Aviable;
      this.renameComplete();
    }
    else {
      this._resultField.text = String(_loc2_.attribute("message"));
      this.state = RoleRenameFrame.UnAviable;
    }
  }

  doRename(): void {
    if (this._modifyButton.enable) {
      this._modifyButton.enable = false;
      this._modifyButton.filters = [this._disenabelFilter];
    }
    var _loc1_: AccountInfo = PlayerManager.Instance.Account;
    var _loc2_: Date = new Date();
    var _loc3_: ByteArray = new ByteArray();
    _loc3_.writeShort(_loc2_.fullYearUTC);
    _loc3_.writeByte(_loc2_.monthUTC + 1);
    _loc3_.writeByte(_loc2_.dateUTC);
    _loc3_.writeByte(_loc2_.hoursUTC);
    _loc3_.writeByte(_loc2_.minutesUTC);
    _loc3_.writeByte(_loc2_.secondsUTC);
    var _loc4_: string = "";
    var _loc5_: number = 0;
    while (_loc5_ < 6) {
      _loc4_ += RoleRenameFrame.w.charAt(int(Math.random() * 26));
      _loc5_++;
    }
    _loc3_.writeUTFBytes(_loc1_.Account + "," + _loc1_.Password + "," + _loc4_ + "," + this._roleInfo.NickName + "," + this._newName);
    var _loc6_: string = CrytoUtils.rsaEncry4(_loc1_.Key, _loc3_);
    var _loc7_: URLVariables = RequestVairableCreater.creatWidthKey(false);
    $dset(_loc7_, "p", _loc6_);
    $dset(_loc7_, "v", Version.Build);
    $dset(_loc7_, "site", PathManager.solveConfigSite());
    var _loc8_: RequestLoader = this.createModifyLoader(this._path, _loc7_, _loc4_, $m(this, "renameCallBack"));
    LoaderManager.Instance.startLoad(_loc8_);
  }

  renameComplete(): void {
    if (!this._modifyButton.enable) {
      this._modifyButton.enable = true;
      this._modifyButton.filters = null;
    }
    this._roleInfo.NameChanged = true;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  __onLoadError(param1: LoaderEvent): void {
  }

  get roleInfo(): Role {
    return this._roleInfo;
  }

  set roleInfo(param1: Role) {
    this._roleInfo = param1;
  }

  get state(): string {
    return this._state;
  }

  set state(param1: string) {
    var _loc2_: TextFormat = null;
    if (this._state != param1) {
      this._state = param1;
      if (this._state == RoleRenameFrame.Aviable) {
        _loc2_ = ComponentFactory.Instance.model.getSet("login.Rename.ResultAvailableTF");
        this._resultField.defaultTextFormat = _loc2_;
        if (this._resultField.length > 0) {
          this._resultField.setTextFormat(_loc2_, 0, this._resultField.length);
        }
      }
      else if (this._state == RoleRenameFrame.UnAviable) {
        if (this._modifyButton.enable) {
          this._modifyButton.enable = false;
          this._modifyButton.filters = [this._disenabelFilter];
        }
        _loc2_ = ComponentFactory.Instance.model.getSet("login.Rename.ResultUnAvailableTF");
        this._resultField.defaultTextFormat = _loc2_;
        if (this._resultField.length > 0) {
          this._resultField.setTextFormat(_loc2_, 0, this._resultField.length);
        }
      }
      else {
        this._resultField.text = this._resultString;
        _loc2_ = ComponentFactory.Instance.model.getSet("login.Rename.ResultDefaultTF");
        this._resultField.defaultTextFormat = _loc2_;
        if (this._resultField.length > 0) {
          this._resultField.setTextFormat(_loc2_, 0, this._resultField.length);
        }
      }
    }
  }

  dispose(): void {
    if (this._nicknameBack) {
      ObjectUtils.disposeObject(this._nicknameBack);
      this._nicknameBack = null;
    }
    if (this._nicknameLabel) {
      ObjectUtils.disposeObject(this._nicknameLabel);
      this._nicknameLabel = null;
    }
    if (this._nicknameField) {
      ObjectUtils.disposeObject(this._nicknameField);
      this._nicknameField = null;
    }
    if (this._modifyButton) {
      ObjectUtils.disposeObject(this._modifyButton);
      this._modifyButton = null;
    }
    this._roleInfo = null;
    super.dispose();
  }

}
$class(RoleRenameFrame, "login.view.RoleRenameFrame", {
  fields(this: RoleRenameFrame) {
    this._nicknameBack ??= null;
    this._nicknameField ??= null;
    this._nicknameLabel ??= null;
    this._modifyButton ??= null;
    this._resultString ??= null;
    this._resultField ??= null;
    this._disenabelFilter ??= null;
    this._tempPass ??= null;
    this._roleInfo ??= null;
    this._path = "RenameNick.ashx";
    this._checkPath = "NickNameCheck.ashx";
    this._complete = false;
    this._isCanRework = false;
    this._state ??= null;
    this._newName ??= null;
    this._resultString = LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.check_txt");
  },
  describe: "a:roleInfo:ddt.data::Role:readwrite;a:state:String:readwrite",
});
