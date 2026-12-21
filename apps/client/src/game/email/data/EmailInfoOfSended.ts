// Gerado de `email/data/EmailInfoOfSended.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { EmailInfo } from "./EmailInfo";

export class EmailInfoOfSended extends EmailInfo {
  declare Receiver: string;
  declare AnnexRemark: string;
  declare Annex1Name: string;
  declare Annex2Name: string;
  declare Annex3Name: string;
  declare Annex4Name: string;
  declare Annex5Name: string;

  constructor() {
    super();
  }

}
$class(EmailInfoOfSended, "email.data.EmailInfoOfSended", {
  fields(this: EmailInfoOfSended) {
    this.Receiver ??= null;
    this.AnnexRemark ??= null;
    this.Annex1Name ??= null;
    this.Annex2Name ??= null;
    this.Annex3Name ??= null;
    this.Annex4Name ??= null;
    this.Annex5Name ??= null;
  },
  describe: "v:Receiver:String;v:AnnexRemark:String;v:Annex1Name:String;v:Annex2Name:String;v:Annex3Name:String;v:Annex4Name:String;v:Annex5Name:String",
});
