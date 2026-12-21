// Gerado de `register/RegisterState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML } from "@ddt/flash/as3";
import { TrainLuncher } from "./TrainLuncher";
import { LoginUtils } from "./LoginUtils";
import { GameLuncher } from "./GameLuncher";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { MainFigureView } from "./view/MainFigureView";
import type { RSAKey } from "../com/hurlant/crypto/rsa/RSAKey";

export class RegisterState {
  static Nickname: string = null;
  static RequestPath: string = null;
  static LoginPath: string = null;
  static SelectedSex: boolean = false;
  static config: XML = null;
  static pass: string = null;
  static user: string = null;
  static RsaKey: RSAKey = null;
  static rid: string = null;
  static HAS_REGISTERED: boolean = false;
  static readonly Boy: boolean = true;
  static readonly DefaultSex: boolean = false;
  static readonly Girl: boolean = false;
  static TrainerStandalone: boolean = true;
  static readonly SmallLoadingDefinition: string = "SmallLoading";
  static baiduEnterCode: string = "";

  constructor() {
    $init(this);
  }

  static EnterRegisterState($config: XML, $user: string, $pass: string, $rid: string, $baiduEnterCode: string = "", hasRegistered: boolean = false, nickname: string = "", sex: boolean = true): void {
    var train: TrainLuncher = null;
    RegisterState.setupAlert();
    RegisterState.HAS_REGISTERED = hasRegistered;
    RegisterState.config = $config;
    RegisterState.user = $user;
    RegisterState.pass = $pass;
    RegisterState.rid = $rid;
    RegisterState.baiduEnterCode = $baiduEnterCode;
    RegisterState.RequestPath = String($config.child("REQUEST_PATH").attribute("value"));
    RegisterState.LoginPath = String($config.child("LOGIN_PATH").attribute("value"));
    RegisterState.TrainerStandalone = String($config.child("TRAINER_STANDALONE").attribute("value")) == "false" ? false : true;
    RegisterState.RsaKey = LoginUtils.generateRsaLoginKey();
    GameLuncher.baseURL = String(RegisterState.config[0].child("FLASHSITE").attribute("value"));
    if (!hasRegistered) {
      RegisterState.enterRegister();
    }
    else {
      train = new TrainLuncher();
      train.lunch(LayerManager.Instance.getLayerByType(LayerManager.GAME_BASE_LAYER), RegisterState.config, nickname, sex ? "male" : "female");
    }
  }

  static setupAlert(): void {
    var alertInfo: AlertInfo = new AlertInfo();
    alertInfo.mutiline = true;
    alertInfo.buttonGape = 15;
    alertInfo.autoDispose = true;
    AlertManager.Instance.setup(LayerManager.STAGE_DYANMIC_LAYER, alertInfo);
  }

  static enterRegister(): void {
    var view: MainFigureView = new MainFigureView(String(RegisterState.config[0].child("FLASHSITE").attribute("value")));
    LayerManager.Instance.addToLayer(view, LayerManager.GAME_BASE_LAYER);
  }

}
$class(RegisterState, "register.RegisterState");
