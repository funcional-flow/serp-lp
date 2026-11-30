export type ModeloConfig = {
  img_modelo_frente: string;
  img_modelo_costas: string;
  width: number;
  height: number;
  larguraImagem: string;
  tamanhoImagem: string;
  classNameImage: string;
  titulo: string;
  texto: string;
  background: string;
  textColor: string;
  textSecondaryColor: string;
  logoColor: string;
  buttonBuyColor: string;
  buttonTabsColor: string;
  lineColor: string;
  linkCamisa: string;
  buttonPhotoClassName: string;
  buttonBuyTextColor: string;
  buttonBuyShadowColor: string;
};

export const ModeloSerpBoxy = {
  img_modelo_frente: "/modelos/boxy_serp_frente.jpg",
  img_modelo_costas: "/modelos/boxy_serp_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage:
    "object-[center_20%] object-cover rounded-2xl lg:object-[center_30%]",
  //   classNameImage: "object-top object-contain",
  titulo: "boxy",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  // background:"bg-linear-to-b from-zinc-800 to-zinc-950"
  textColor: "text-white",
  textSecondaryColor: "text-white/70",
  logoColor: "white",
  buttonPhotoClassName: "bg-transparent text-white outline outline-white",
  buttonBuyColor: "bg-white",
  buttonTabsColor: "bg-white",
  lineColor: "border-white/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-black",
  buttonBuyShadowColor: "hover:shadow-white/50",
  // tabsPosition:"bottom"
} satisfies ModeloConfig;

export const ModeloSerpClassica = {
  img_modelo_frente: "/modelos/classica_serp_frente.jpg",
  img_modelo_costas: "/modelos/classica_serp_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage: "object-cover rounded-2xl object-top",
  //   classNameImage: "object-top object-contain",
  titulo: "classica",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  textColor: "text-white",
  textSecondaryColor: "text-white/70",
  logoColor: "white",
  buttonPhotoClassName: "bg-transparent text-white outline outline-white",
  buttonBuyColor: "bg-white",
  buttonTabsColor: "bg-white",
  lineColor: "border-white/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-black",
  buttonBuyShadowColor: "hover:shadow-white/50",
} satisfies ModeloConfig;

export const ModeloSerpRegata = {
  img_modelo_frente: "/modelos/regata_serp_frente.jpg",
  img_modelo_costas: "/modelos/regata_serp_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage: "object-[center_20%] object-cover rounded-2xl lg:object-[center_30%]",
  titulo: "Regata",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  textColor: "text-white",
  textSecondaryColor: "text-white/70",
  logoColor: "white",
  buttonPhotoClassName: "bg-transparent text-white outline outline-white",
  buttonBuyColor: "bg-white",
  buttonTabsColor: "bg-white",
  lineColor: "border-white/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-black",
  buttonBuyShadowColor: "hover:shadow-white/50",
} satisfies ModeloConfig;

// --------------------------------------------------------------

export const ModeloMinimalBoxy = {
  img_modelo_frente: "/modelos/boxy_minimal_frente.jpg",
  img_modelo_costas: "/modelos/boxy_minimal_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage: "object-top object-cover rounded-2xl",
  titulo: "boxy",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  // background:"bg-linear-to-b from-zinc-800 to-zinc-950"
  textColor: "text-black",
  textSecondaryColor: "text-black/70",
  logoColor: "black",
  buttonPhotoClassName: "bg-transparent outline outline-black",
  buttonBuyColor: "bg-black",
  buttonTabsColor: "bg-black",
  lineColor: "border-black/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-white",
  buttonBuyShadowColor: "hover:shadow-black/50",
  // tabsPosition:"bottom"
} satisfies ModeloConfig;

export const ModeloMinimalClassica = {
  img_modelo_frente: "/modelos/classica_minimal_frente.jpg",
  img_modelo_costas: "/modelos/classica_minimal_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage: "object-top object-cover rounded-2xl",
  titulo: "Classica",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  // background:"bg-linear-to-b from-zinc-800 to-zinc-950"
  textColor: "text-black",
  textSecondaryColor: "text-black/70",
  logoColor: "black",
  buttonPhotoClassName: "bg-transparent outline outline-black",
  buttonBuyColor: "bg-black",
  buttonTabsColor: "bg-black",
  lineColor: "border-black/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-white",
  buttonBuyShadowColor: "hover:shadow-black/50",
  // tabsPosition:"bottom"
} satisfies ModeloConfig;

export const ModeloMinimalRegata = {
  img_modelo_frente: "/modelos/regata_minimal_frente.jpg",
  img_modelo_costas: "/modelos/regata_minimal_costas.jpg",
  width: 940,
  height: 1672,
  larguraImagem: "w-[35vh] lg:w-xs",
  tamanhoImagem: "h-[45vh] lg:h-[50vh]",
  classNameImage: "object-top object-cover rounded-2xl",
  titulo: "Regata",
  texto:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt tempora, at, dolorem officiis culpa iste obcaecati quas blanditiis ad eos fuga assumenda incidunt error, suscipit temporibus dolorum atque quisquam. Ipsam!",
  background: "bg-transparent",
  // background:"bg-linear-to-b from-zinc-800 to-zinc-950"
  textColor: "text-black",
  textSecondaryColor: "text-black/70",
  logoColor: "black",
  buttonPhotoClassName: "bg-transparent outline outline-black",
  buttonBuyColor: "bg-black",
  buttonTabsColor: "bg-black",
  lineColor: "border-black/25",
  linkCamisa: "/pecas/preta-boxy-serp",
  buttonBuyTextColor: "text-white",
  buttonBuyShadowColor: "hover:shadow-black/50",
  // tabsPosition:"bottom"
} satisfies ModeloConfig;
