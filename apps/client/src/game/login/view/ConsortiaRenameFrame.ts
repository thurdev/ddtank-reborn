// Gerado de `login/view/ConsortiaRenameFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m, int } from "@ddt/flash/as3";
import { RoleRenameFrame } from "./RoleRenameFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { CrytoUtils } from "../../ddt/utils/CrytoUtils";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { Version } from "../../ddt/Version";
import { PathManager } from "../../ddt/manager/PathManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { Event } from "@ddt/flash/events/Event";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { AccountInfo } from "../../ddt/data/AccountInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { RequestLoader } from "../../com/pickgliss/loader/RequestLoader";

export class ConsortiaRenameFrame extends RoleRenameFrame {
  constructor() {
    super();
    this._path = "RenameConsortiaName.ashx";
    this._checkPath = "ConsortiaNameCheck.ashx";
    this._resultString = LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert");
    this._resultField.text = this._resultString;
  }

  configUi(): void {
    super.configUi();
    this.titleText = LanguageMgr.GetTranslation("tank.loginstate.guildNameModify");
    this._nicknameLabel.text = LanguageMgr.GetTranslation("tank.loginstate.guildNameModify");
    if (this._nicknameField) {
      this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("login.Rename.ConsortianameInput");
      this.addToContent(this._nicknameField);
    }
  }

  __onModifyClick(param1: MouseEvent): void {
    super.__onModifyClick(param1);
  }

  doRename(): void {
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

  createModifyLoader(param1: string, param2: URLVariables, param3: string, param4: Function): RequestLoader {
    return super.createModifyLoader(param1, param2, param3, param4);
  }

  renameComplete(): void {
    this._roleInfo.ConsortiaNameChanged = true;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(ConsortiaRenameFrame, "login.view.ConsortiaRenameFrame");
